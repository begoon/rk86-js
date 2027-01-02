import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { I8080 } from "../src/lib/core/i8080.js";
import { second_set_char } from "../src/lib/core/rk86_charmap.js";
import { computerOfFile, MIKROSHA, RK86 } from "../src/lib/core/rk86_computers.js";
import { Keyboard } from "../src/lib/core/rk86_keyboard.js";
import type { Machine } from "../src/lib/core/rk86_machine.js";
import { Memory } from "../src/lib/core/rk86_memory.js";
import { Runner } from "../src/lib/core/rk86_runner.js";
import { Screen } from "../src/lib/core/rk86_screen.js";
import { rk86_snapshot, rk86_snapshot_restore } from "../src/lib/core/rk86_snapshot.js";
import { loadProgram, runHere } from "../tools/emu80_compare.js";
import { runIn86rk } from "../tools/86rk_compare.js";

function build(computer = MIKROSHA): Machine {
    const io = { input: () => 0, output: () => {}, interrupt: () => {} };
    const machine = { io, keyboard: new Keyboard(), log: () => {}, ui: {} } as unknown as Machine;
    Object.assign(machine.ui, { update_video_memory_address() {}, update_screen_geometry() {}, resize_canvas() {} });
    machine.memory = new Memory(machine);
    machine.cpu = new I8080(machine);
    machine.screen = new Screen(machine);
    machine.runner = new Runner(machine);
    if (computer !== RK86) machine.memory.set_computer(computer);
    return machine;
}

test("the keyboard is selected through port B and read from port A", () => {
    const { memory, keyboard } = build();
    keyboard.onkeydown("KeyA"); // line 1, bit 4
    memory.write(0xc001, 0xff);
    expect(memory.read(0xc000)).toBe(0xff);
    memory.write(0xc001, 0xfd);
    expect(memory.read(0xc000)).toBe(0xef);
    memory.write(0xc001, 0xfe);
    expect(memory.read(0xc000)).toBe(0xff);
    keyboard.onkeyup("KeyA");
    memory.write(0xc001, 0x00);
    expect(memory.read(0xc000)).toBe(0xff);
});

test("every key of the RK is somewhere in the matrix of the Mikrosha", () => {
    const places = Object.values(MIKROSHA.keyboard.keys).map(String);
    expect(new Set(places).size).toBe(64);
    for (const code of Object.keys(RK86.keyboard.keys)) expect(MIKROSHA.keyboard.keys[code]).toBeDefined();
});

test("port C has the modifiers in its high half and the last output in its low one", () => {
    const { memory, keyboard } = build();
    memory.write(0xc003, 0x98);
    expect(memory.read(0xc002)).toBe(0xf0);
    memory.write(0xc002, 0x06);
    expect(memory.read(0xc002)).toBe(0xf6);
    memory.write(0xc003, 0x02); // bit 1 off
    expect(memory.read(0xc002)).toBe(0xf4);
    keyboard.onkeydown("ShiftLeft");
    expect(memory.read(0xc002)).toBe(0x74);
});

test("bit 7 of port B of the second PPI chooses the character set", () => {
    const { memory, screen } = build();
    memory.write(0xc801, 0x80);
    expect(screen.charset).toBe(1);
    memory.write(0xc801, 0x7f);
    expect(screen.charset).toBe(0);
});

test("empty addresses read as FF, and on the RK as what was written", () => {
    const mikrosha = build().memory;
    mikrosha.write(0x8003, 0x12);
    expect(mikrosha.read(0x8003)).toBe(0xff);
    const rk = build(RK86).memory;
    rk.write(0xa003, 0x12);
    expect(rk.read(0xa003)).toBe(0x12);
});

test("EI and DI make no sound, the timer does, at the right ticks", () => {
    const { memory, runner } = build();
    const edges: [number, number][] = [];
    runner.sound = { out: (level: number, time: number) => edges.push([time, level]) } as Runner["sound"];
    runner.interrupt(1);
    runner.interrupt(0);
    expect(edges).toEqual([]);

    runner.run_until(runner.BATCH_TICKS);
    memory.write(0xd803, 0xb6);
    memory.write(0xd802, 0xe8);
    memory.write(0xd802, 0x03);
    const start = runner.total_ticks;
    memory.write(0xc002, 0x06);
    runner.run_until(start + runner.FREQ / 10);
    memory.write(0xc002, 0x00);
    const periods = edges.slice(1).map(([time], i) => time - edges[i][0]);
    expect(periods.length).toBeGreaterThan(300);
    for (const ticks of periods.slice(0, -1)) expect(ticks).toBeWithin(500, 502);
    expect(edges.at(-1)![1]).toBe(0);
});

test("a snapshot says which computer it is, and the RK's hasn't changed", () => {
    const from = build();
    from.memory.write(0xd803, 0xb6);
    from.memory.write(0xd802, 0xe8);
    from.memory.write(0xd802, 0x03);
    from.memory.write(0xc801, 0x80);
    from.memory.write(0xc002, 0x06);
    const json = JSON.parse(rk86_snapshot(from, "test"));
    expect([json.format, json.computer]).toEqual(["3", "mikrosha"]);

    const to = build(RK86);
    expect(rk86_snapshot_restore(json, to)).toBe(true);
    expect(to.memory.computer).toBe(MIKROSHA);
    expect(to.screen.charset).toBe(1);
    expect(to.memory.read(0xc002)).toBe(0xf6);
    expect(to.memory.timer!.state(2, 0).count).toBe(1000);

    const rk = JSON.parse(rk86_snapshot(build(RK86), "test"));
    expect(rk.format).toBe("2");
    expect("computer" in rk || "timer" in rk.memory).toBe(false);
    expect(rk86_snapshot_restore(rk, to)).toBe(true);
    expect(to.memory.computer).toBe(RK86);
    expect(rk86_snapshot_restore({ ...rk, computer: "unknown" }, to)).toBe(false);
});

test("an original game looks as in the 86rk.ru emulator", async () => {
    const program = loadProgram("almaz.rkm", MIKROSHA);
    const [there] = await runIn86rk(program, [3]);
    const same = runHere(program, [there.ticks]).flat().some(({ rows }) => rows.join("\n") === there.rows.join("\n"));
    expect(there.rows.join("").length).toBeGreaterThan(50);
    expect(same).toBe(true);
});

test("the name of a file tells its computer only when it is .rkm", () => {
    expect(computerOfFile("GOLD.RKM")).toBe(MIKROSHA);
    for (const name of ["gold.rk", "rkm", "a.rkm.rk"]) expect(computerOfFile(name)).toBeUndefined();
});

test("the names of the second character set's figures fit its glyphs", () => {
    // Rows of 6 dots, lit = 0 in the ROM.
    const glyph = (code: number) =>
        [...readFileSync("static/computers/mikrosha/font.rom").subarray(1024 + code * 8, 1032 + code * 8)]
            .map((row) => (~row & 0x3f).toString(2).padStart(6, "0"))
            .join(" ");
    expect(second_set_char(0x10)).toBe("→");
    expect(glyph(0x10)).toBe("000000 000100 000110 111111 111111 000110 000100 000000");
    expect(second_set_char(0x12)).toBe("♥");
    expect(glyph(0x12)).toBe("000000 010100 111110 111110 011100 001000 000000 000000");
    expect(second_set_char(0x20)).toBe(" ");
    expect(glyph(0x20)).toBe("000000 000000 000000 000000 000000 000000 000000 000000");
});
