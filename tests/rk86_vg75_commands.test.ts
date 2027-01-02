import { expect, test } from "bun:test";

import { Memory } from "../src/lib/core/rk86_memory.js";
import { Screen } from "../src/lib/core/rk86_screen.js";
import { decode_screen } from "../src/lib/core/rk86_screen_cells.js";
import type { Machine } from "../src/lib/core/rk86_machine.js";

function build() {
    const machine = { log: () => {} } as unknown as Machine;
    machine.memory = new Memory(machine);
    machine.screen = new Screen(machine);
    return { machine, memory: machine.memory, screen: machine.screen };
}

test("reset and stop display turn the picture off, start display turns it on", () => {
    const { memory, screen } = build();
    // Only the three high bits select the command.
    for (const off of [0x00, 0x02, 0x03, 0x1f, 0x40, 0x49, 0x5f]) {
        memory.write(0xc001, 0x27);
        expect(screen.display_off).toBe(false);
        memory.write(0xc001, off);
        expect(screen.display_off).toBe(true);
    }
    memory.write(0xc001, 0x2b);
    expect(screen.display_off).toBe(false);
});

test("other commands and parameters leave the display as it is", () => {
    const { memory, screen } = build();
    for (const command of [0x60, 0x80, 0xa6, 0xb6, 0xc0, 0xe0]) memory.write(0xc001, command);
    memory.write(0xc000, 0x00);
    expect(screen.display_off).toBe(false);
});

test("every mirror of the command register works: Партнёр sound port D903", () => {
    const { memory, screen } = build();
    memory.write(0xd903, 0x02);
    expect(screen.display_off).toBe(true);
});

test("a new command drops the parameters of the previous one", () => {
    const { memory, screen } = build();
    memory.write(0xc001, 0x00);
    memory.write(0xc000, 0x4d);
    memory.write(0xc001, 0x80);
    memory.write(0xc000, 5);
    memory.write(0xc000, 6);
    expect([screen.cursor_x, screen.cursor_y]).toEqual([5, 6]);
    expect(memory.vg75_c001_00_cmd).toBe(0);
});

test("a screen with the display off decodes to blank cells", () => {
    const { machine, screen } = build();
    screen.width = 3;
    screen.height = 2;
    screen.display_off = true;
    const rows = decode_screen(machine);
    expect(rows.map((cells) => cells.map((cell) => cell.ch))).toEqual([
        [0, 0, 0],
        [0, 0, 0],
    ]);
});

test("snapshots keep the display off; without the field it is on", () => {
    const { screen } = build();
    expect("display_off" in screen.export()).toBe(false);
    screen.display_off = true;
    const saved = screen.export();
    const { screen: restored } = build();
    restored.import(saved);
    expect(restored.display_off).toBe(true);
    delete saved.display_off;
    restored.import(saved);
    expect(restored.display_off).toBe(false);
});

test("IR is set only while the interrupts are enabled, and snapshots keep that", () => {
    const { memory, screen } = build();
    for (const [command, enabled] of [[0x00, false], [0x27, true], [0xc0, false], [0x80, false], [0xa0, true], [0x40, true]] as const) {
        memory.write(0xc001, command);
        expect(screen.interrupts_enabled).toBe(enabled);
    }
    expect("interrupts_off" in screen.export()).toBe(false);
    screen.interrupts_enabled = false;
    const restored = build().screen;
    restored.import(screen.export());
    expect(restored.interrupts_enabled).toBe(false);
});
