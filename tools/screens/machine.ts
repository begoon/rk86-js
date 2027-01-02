// The headless machine shared by tools/screens.ts and tools/record.ts.

import { asm } from "asm8080";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { I8080 } from "../../src/lib/core/i8080.js";
import * as FileParser from "../../src/lib/core/rk86_file_parser.js";
import { RK86, type Computer } from "../../src/lib/core/rk86_computers.js";
import { font_image_from_rom, rk86_font_image } from "../../src/lib/core/rk86_font.js";
import { Keyboard } from "../../src/lib/core/rk86_keyboard.js";
import type { Machine, MachineBuilder } from "../../src/lib/core/rk86_machine.js";
import { Memory } from "../../src/lib/core/rk86_memory.js";
import { Runner } from "../../src/lib/core/rk86_runner.js";
import { Screen } from "../../src/lib/core/rk86_screen.js";
import { rk86_snapshot_restore } from "../../src/lib/core/rk86_snapshot.js";
import { computerRom } from "../computer_rom.js";
import type { ShimCanvas } from "./canvas_shim.js";

export const FILES = join(import.meta.dir, "../../static/files");
export const CARDS = join(import.meta.dir, "cards");

// Other computers come with their monitor; for the RK the caller loads one.
export function buildMachine(canvas: ShimCanvas, computer: Computer = RK86): Machine {
    const keyboard = new Keyboard();
    const io = {
        input: (_port: number) => 0,
        output: (_port: number, _w8: number) => {},
        interrupt: (_iff: number) => {},
    };
    const builder: MachineBuilder = { font: rk86_font_image(), keyboard, io: io as Machine["io"], log: () => {} };
    const machine = builder as Machine;
    const ui = {
        canvas,
        visualizer_visible: false,
        resize_canvas(width: number, height: number) {
            canvas.width = width;
            canvas.height = height;
        },
    };
    // Every other UI callback the core makes is a no-op here.
    machine.ui = new Proxy(ui, {
        get: (target, key) => (key in target ? target[key as keyof typeof target] : () => {}),
    }) as unknown as Machine["ui"];
    machine.memory = new Memory(machine);
    io.input = (port) => machine.memory.read(port | (port << 8));
    io.output = (port, w8) => machine.memory.write(port | (port << 8), w8);
    machine.cpu = new I8080(machine);
    machine.screen = new Screen(machine);
    // Tape output is ignored: the web Tape would schedule a download.
    machine.tape = { write_bit: () => {} };
    machine.runner = new Runner(machine);
    machine.memory.update_ruslat = () => {};
    if (computer !== RK86) {
        const { monitor, font } = computerRom(computer.id);
        machine.memory.set_computer(computer);
        monitor.forEach((byte, i) => machine.memory.write_raw(0x10000 - monitor.length + i, byte));
        machine.font = font_image_from_rom(font);
        machine.runner.reset();
    }
    return machine;
}

// Places the program in memory. Returns the entry point to start through
// the monitor, or undefined for a restored snapshot.
export function loadProgram(machine: Machine, name: string): number | undefined {
    if (name.endsWith(".asm")) {
        const sections = asm(readFileSync(join(CARDS, name), "utf-8"));
        if (sections.length === 0) throw new Error(`${name}: the assembler returned no sections`);
        for (const section of sections) {
            const data = section.data as number[];
            for (let i = 0; i < data.length; i++) machine.memory.write_raw(section.start + i, data[i]);
        }
        return sections[0].start;
    }
    const content = [...readFileSync(join(FILES, name))];
    const { ok, json } = FileParser.parse(content);
    if (ok) {
        rk86_snapshot_restore(json, machine);
        return undefined;
    }
    const file = FileParser.parse_rk86_binary(name, content);
    machine.memory.load_file(file);
    return file.entry;
}
