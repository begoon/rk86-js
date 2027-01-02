import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import * as FileParser from "../src/lib/core/rk86_file_parser.js";
import { installCanvasShim, ShimCanvas } from "../tools/screens/canvas_shim.js";
import { buildMachine, FILES } from "../tools/screens/machine.js";

installCanvasShim();

// The monitor at its prompt, then a program of JMP 0 (10 clocks each) with the
// bytes of `setup` before it.
function start(setup: number[] = []) {
    const machine = buildMachine(new ShimCanvas(0, 0));
    machine.memory.load_file(
        FileParser.parse_rk86_binary("mon32.bin", [...readFileSync(join(FILES, "mon32.bin"))]),
    );
    const { runner, memory, cpu } = machine;
    runner.run_until(runner.FREQ);
    const loop = setup.length;
    [...setup, 0xc3, loop, 0].forEach((byte, i) => memory.write_raw(i, byte));
    cpu.jump(0);
    runner.run_until(runner.total_ticks + runner.FREQ / 10);
    return machine;
}

// MVI A,value; STA address
const poke = (address: number, value: number) => [0x3e, value, 0x32, address & 0xff, address >> 8];

// DMA clocks of whole frames, per frame.
function dmaPerFrame(machine: ReturnType<typeof start>, frames = 50): number {
    const { runner, screen } = machine;
    const before = runner.dma_ticks;
    runner.run_until(runner.total_ticks + frames * screen.frame_period_ms() * runner.TICKS_PER_WALL_MS);
    return (runner.dma_ticks - before) / frames;
}

test("the DMA takes 4 clocks for every character of the screen", () => {
    const perFrame = dmaPerFrame(start());
    expect(Math.abs(perFrame - 78 * 30 * 4)).toBeLessThan(78 * 4);
});

test("total_ticks is the time, cpu_ticks is what the CPU ran for", () => {
    const { runner } = start();
    const [time, ran, instructions] = [runner.total_ticks, runner.cpu_ticks, runner.total_instructions];
    runner.run_until(time + runner.FREQ);
    expect(runner.cpu_ticks - ran).toBe((runner.total_instructions - instructions) * 10);
    const share = 1 - (runner.cpu_ticks - ran) / (runner.total_ticks - time);
    expect(share).toBeCloseTo(0.263, 2);
});

test("no stops while channel 2 is off, as in the monitor's tape routines", () => {
    expect(dmaPerFrame(start(poke(0xe008, 0x80)))).toBe(0);
    expect(dmaPerFrame(start([...poke(0xe008, 0x80), ...poke(0xe008, 0xa4)]))).toBeGreaterThan(9000);
});

test("no stops after the VG75 reset until the display starts", () => {
    expect(dmaPerFrame(start(poke(0xc001, 0x00)))).toBe(0);
});

test("a code that stops the DMA saves the rest of the row", () => {
    // F1 in the first column of every row: one byte a row.
    const machine = start();
    const { memory, screen } = machine;
    for (let i = 0; i < 78 * 30; i++) memory.write_raw(screen.video_memory_base + i, 0xf1);
    dmaPerFrame(machine, 2);
    expect(Math.abs(dmaPerFrame(machine) - 30 * 4)).toBeLessThan(5);
});

test("start display sets the bursts, kept in snapshots when not the monitor's", () => {
    const standard = start();
    expect([standard.screen.burst_count, standard.screen.burst_space]).toEqual([8, 7]);
    expect(standard.screen.export().burst).toBeUndefined();
    const { screen } = start(poke(0xc001, 0x2a));
    expect([screen.burst_count, screen.burst_space]).toEqual([4, 15]);
    standard.screen.import(screen.export());
    expect([standard.screen.burst_count, standard.screen.burst_space]).toEqual([4, 15]);
});

test("a burst of 8 characters and its pause of 7 take 33 character clocks", () => {
    const { runner, screen } = start();
    screen.read_ir();
    while (!screen.read_ir()) runner.run_until(runner.total_ticks + 1);
    const starts: number[] = [];
    let last = runner.dma_ticks;
    while (starts.length < 6) {
        runner.run_until(runner.total_ticks + 1);
        if (runner.dma_ticks !== last) starts.push(runner.total_ticks);
        last = runner.dma_ticks;
    }
    const char_ticks = (1000 * runner.TICKS_PER_WALL_MS) / 1_333_333;
    expect(Math.abs((starts[5] - starts[0]) / 5 - 33 * char_ticks)).toBeLessThan(3);
});

test("IR stays clear while the interrupts are disabled", () => {
    const seen = (setup: number[]) => {
        const { runner, screen } = start(setup);
        screen.read_ir();
        runner.run_until(runner.total_ticks + runner.FREQ / 10);
        return screen.read_ir();
    };
    expect(seen(poke(0xc001, 0xc0))).toBe(false);
    expect(seen([...poke(0xc001, 0xc0), ...poke(0xc001, 0xa0)])).toBe(true);
});

test("no stops in the vertical retrace", () => {
    const { runner, screen } = start();
    // IR is set when the retrace starts; the monitor's lasts one row.
    screen.read_ir();
    while (!screen.read_ir()) runner.run_until(runner.total_ticks + 1);
    const before = runner.dma_ticks;
    runner.run_until(runner.total_ticks + 1100);
    expect(runner.dma_ticks).toBe(before);
    runner.run_until(runner.total_ticks + 200);
    expect(runner.dma_ticks).toBeGreaterThan(before);
});

// EI, DI and 27 NOPs between them: a square wave with equal halves for the CPU.
function edges(machine: ReturnType<typeof start>, seconds: number): number[] {
    const { runner } = machine;
    const ticks: number[] = [];
    runner.sound = { out: (_, tick) => ticks.push(tick) };
    runner.run_until(runner.total_ticks + seconds * runner.FREQ);
    return ticks;
}
const tone = [0xfb, ...Array(27).fill(0), 0xf3, ...Array(25).fill(0)];

test("the sound clock spreads the stops evenly: a tone stays clean", () => {
    const machine = start(tone);
    machine.memory.write_raw(tone.length, 0xc3);
    machine.memory.write_raw(tone.length + 1, 0);
    edges(machine, 0.2);
    const { runner } = machine;
    const [time, ran] = [runner.total_ticks, runner.cpu_ticks];
    const ticks = edges(machine, 1);
    const slower = (runner.total_ticks - time) / (runner.cpu_ticks - ran);
    expect(slower).toBeGreaterThan(1.3);
    const period = (ticks.at(-1)! - ticks[0]) / ((ticks.length - 1) / 2);
    for (let i = 2; i < ticks.length; i++) {
        expect(Math.abs(ticks[i] - ticks[i - 2] - period) / period).toBeLessThan(0.006);
    }
    // the pitch is the hardware's average, and the clock keeps up with the time
    expect(period / slower / (4 * 54 + 10)).toBeCloseTo(1, 2);
    expect(Math.abs(ticks.at(-1)! - runner.total_ticks)).toBeLessThan(runner.FREQ / 200);
});

test("the sound clock never runs back and catches up when the screen changes", () => {
    const machine = start(tone);
    machine.memory.write_raw(tone.length, 0xc3);
    machine.memory.write_raw(tone.length + 1, 0);
    const all: number[] = [];
    for (const mode of [0x80, 0xa4, 0x80, 0xa4]) {
        machine.memory.write(0xe008, mode);
        all.push(...edges(machine, 1));
        expect(Math.abs(all.at(-1)! - machine.runner.total_ticks)).toBeLessThan(machine.runner.FREQ / 200);
    }
    for (let i = 1; i < all.length; i++) expect(all[i]).toBeGreaterThan(all[i - 1]);
});
