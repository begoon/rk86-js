// Tape playback: a file goes through the tape input bit and the tape
// routines of the real Monitor ROM.

import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { rk86char } from "../src/lib/core/rk86_charmap.js";
import * as FileParser from "../src/lib/core/rk86_file_parser.js";
import type { Machine } from "../src/lib/core/rk86_machine.js";
import { decode_screen } from "../src/lib/core/rk86_screen_cells.js";
import { HALF_BIT_TICKS, tape_image, TapePlayer } from "../src/lib/core/rk86_tape_player.js";
import { Tape } from "../src/lib/web/tape.js";
import { ShimCanvas } from "../tools/screens/canvas_shim.js";
import { InputDriver, splitInput } from "../tools/screens/input.js";
import { buildMachine, FILES, loadProgram } from "../tools/screens/machine.js";

const read = (name: string) => [...readFileSync(join(FILES, name))];

class Rig {
    readonly machine: Machine = buildMachine(new ShimCanvas(0, 0));
    readonly tape = new Tape(this.machine);
    private driver: InputDriver | undefined;

    constructor(program?: string) {
        const { machine, tape } = this;
        tape.flush = () => {}; // no download
        machine.tape = tape;
        machine.memory.load_file(FileParser.parse_rk86_binary("mon32.bin", read("mon32.bin")));
        const memory_read = machine.memory.read.bind(machine.memory);
        machine.memory.read = (address: number) => {
            const value = memory_read(address);
            this.driver?.observe(address, value);
            return value;
        };
        this.wait(1);
        if (program) {
            machine.cpu.jump(loadProgram(machine, program)!);
            this.wait(1.5);
        }
    }

    wait(seconds: number): void {
        const { runner } = this.machine;
        runner.run_until(runner.total_ticks + seconds * runner.FREQ, () =>
            this.driver?.step(runner.total_ticks, runner.FREQ / 1000),
        );
    }

    keys(input: string): void {
        this.driver = new InputDriver(this.machine, splitInput(input), () => {});
        while (!this.driver.done) this.wait(0.01);
        this.driver = undefined;
    }

    screen(): string {
        const rows = decode_screen(this.machine);
        return rows.map((cells) => cells.map((cell) => rk86char(cell.ch)).join("").trimEnd()).join("\n");
    }

    wait_for(text: string, seconds: number): void {
        for (let left = seconds; left > 0; left -= 0.25) {
            this.wait(0.25);
            if (this.screen().includes(text)) return;
        }
        throw new Error(`no "${text}" in ${seconds} s:\n${this.screen()}`);
    }
}

test("a leader and a sync byte are added when the file has none", () => {
    const leader = new Array(256).fill(0);
    expect(tape_image([1, 2])).toEqual([...leader, 0xe6, 1, 2, 0, 0]);
    expect(tape_image([0xe6, 1, 2])).toEqual([...leader, 0xe6, 1, 2, 0, 0]);
    expect(tape_image([0, 0, 0xe6, 1, 2])).toEqual([...leader, 0xe6, 1, 2, 0, 0]);
    // Zeros that belong to the data (a program at 0000) stay.
    expect(tape_image([0, 0, 1, 2])).toEqual([...leader, 0xe6, 0, 0, 1, 2, 0, 0]);
});

test("each bit is the inverted level and then the bit itself", () => {
    const player = new TapePlayer([0xe6, 0xa0], 1000);
    const at = (half: number) => player.level(1000 + half * HALF_BIT_TICKS);
    const halves = Array.from({ length: 16 }, (_, k) => at(257 * 16 + k));
    expect(halves).toEqual([0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0]);
    const end = 1000 + 260 * 16 * HALF_BIT_TICKS;
    expect([player.length, player.played(1000), player.played(end)]).toEqual([2, 0, 2]);
    expect([player.ended(end - 1), player.level(end - 1) === undefined]).toEqual([false, false]);
    expect([player.ended(end), player.level(end)]).toEqual([true, undefined]);
});

test("port C is the keyboard's again after the tape", () => {
    const { machine, tape } = new Rig();
    tape.play([0xe6]);
    expect(machine.memory.read(0x8002)).toBe(0xff); // a zero bit starts high
    machine.runner.total_ticks += HALF_BIT_TICKS;
    expect(machine.memory.read(0x8002)).toBe(0xef);
    tape.stop();
    expect(machine.memory.read(0x8002)).toBe(0xff);
});

test("an inserted tape waits until a program starts to read it", () => {
    const { machine, tape } = new Rig();
    tape.insert([0xe6]);
    machine.memory.read(0x8002); // the keyboard's modifiers
    expect(tape.player).toBeNull();
    machine.memory.write(0xe008, 0x80); // DMA off, as the Monitor's F806 does
    machine.memory.read(0x8002);
    expect(tape.player?.played(machine.runner.total_ticks)).toBe(0);
    expect(tape.inserted).toBeNull();
});

test("the Monitor's I command loads a .rk file from the tape", () => {
    const name = "lantern.rk";
    const file = FileParser.parse_rk86_binary(name, read(name));
    const rig = new Rig();
    rig.keys("KeyI,Enter,*300");
    rig.tape.play(read(name));
    // The Monitor prints the start, the end and the checksum.
    rig.wait_for(file.end.toString(16).toUpperCase().padStart(4, "0"), 130);
    rig.wait(1);
    expect(rig.machine.memory.snapshot(file.start, file.size)).toEqual(file.image);
});

test("Tally loads the sheet it saved", () => {
    const saved = new Rig("tally.rk");
    saved.keys("Tab,*300,KeyX,*3000,Tab,*300,KeyS,*300,Space");
    saved.wait_for("SAVED.", 30);
    const bytes = saved.tape.written_bytes;

    const loaded = new Rig("tally.rk");
    loaded.keys("Tab,*300,KeyL,*1000");
    loaded.tape.play(bytes.slice(bytes.indexOf(0xe6)));
    loaded.wait_for("LOADED.", 30);
    loaded.wait(3);
    expect(loaded.screen()).toContain("ICE CREAM");
    // The next to last line shows its hints in turn.
    const sheet = (rig: Rig) => rig.screen().split("\n").slice(0, 27).join("\n");
    expect(sheet(loaded)).toBe(sheet(saved).replace("SAVED.", "LOADED."));
});

test("Folio loads the text it saved", () => {
    const saved = new Rig("folio.rk");
    // the example, and more of it, so that the file has several records
    saved.keys("Tab,*300,KeyE,*1000,Tab,*300,KeyM,*300,Tab,*300,KeyG,Digit9,Digit9,Enter,*500,Tab,*300,KeyC,*500,Tab,*300,KeyP,*500,Tab,*300,KeyP,*500");
    saved.keys("Tab,*300,KeyS,*300,F9,KeyB,KeyO,KeyO,KeyK,Enter,*300,Space");
    saved.wait_for("SAVED.", 60);
    const bytes = saved.tape.written_bytes;
    const text = saved.screen().split("\n").slice(5, 27);
    const loaded = new Rig("folio.rk");
    loaded.keys("Tab,*300,KeyL,*500");
    loaded.tape.play(bytes.slice(bytes.indexOf(0xe6)));
    loaded.wait_for("LOADED.", 60);
    loaded.wait(1);
    loaded.keys("Tab,*300,KeyG,Digit9,Digit9,Enter,*500");
    expect(loaded.screen()).toContain("BOOK");
    expect(loaded.screen().split("\n").slice(5, 27)).toEqual(text);
});
