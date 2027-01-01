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
