import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { emit_rk86_binary } from "../src/lib/core/rk86_file_emit.ts";
import { GAMES } from "../tools/apogey/games.ts";
import { port } from "../tools/apogey/port.ts";
import { ShimCanvas } from "../tools/screens/canvas_shim.ts";
import { buildMachine } from "../tools/screens/machine.ts";

const ROOT = join(import.meta.dir, "..");
const original = (name: string) => readFileSync(join(ROOT, name === "shturm" ? "tools/apogey/originals" : "static/files", `${name}.rka`));

// An Apogey file: start and end addresses, big-endian, then the bytes.
const file = (...bytes: number[]) => Uint8Array.from([0, 0, 0, bytes.length - 1, ...bytes]);

test.each(GAMES.map((game) => [game.name, game] as const))("%s.rk is what the port builds", (name, game) => {
    const { start, end, data } = port(original(name), game);
    const built = emit_rk86_binary("rk", start, end, data);
    expect(Buffer.compare(readFileSync(join(ROOT, `static/files/${name}.rk`)), Buffer.from(built))).toBe(0);
});

test("a wrong manual patch fails the build", () => {
    const manual = [{ address: 0x042d, was: "00", now: "7E", note: "" }];
    expect(() => port(original("marafon"), { name: "marafon", manual })).toThrow("expected 00");
});

test("a word that is not a screen address fails the build", () => {
    expect(() => port(file(0xc9, 0x34, 0x12), { name: "x", words: [1] })).toThrow("not a screen address");
});

test("addresses move in code and stay in data", () => {
    // LXI H, E1D0 / STA EF01 / RET, then the same LXI H as data
    const code = [0x21, 0xd0, 0xe1, 0x32, 0x01, 0xef, 0xc9, 0x21, 0xd0, 0xe1];
    const { data } = port(file(...code), { name: "x" });
    // (the shim follows)
    expect([...data.slice(0, code.length)]).toEqual([0x21, 0xd0, 0x76, 0x32, 0x01, 0xc0, 0xc9, 0x21, 0xd0, 0xe1]);
});

test("a tone lasts as long as the delay it replaces", () => {
    // LXI D, 2000 / CALL tonede / NOP: 2000 counts of a 24-tick loop
    const manual = [{ address: 3, was: "CD 00 00", now: "CD tonede", note: "" }];
    const { data } = port(file(0x11, 0xd0, 0x07, 0xcd, 0, 0, 0), { name: "x", manual });
    const { cpu, memory } = buildMachine(new ShimCanvas(0, 0));
    data.forEach((byte, i) => memory.write_raw(i, byte));
    cpu.sp = 0x7600;
    cpu.pc = 0;
    let ticks = 0;
    while (cpu.pc !== 6 && ticks < 1_000_000) ticks += cpu.instruction();
    expect(Math.abs(ticks / (2000 * 24) - 1)).toBeLessThan(0.15);
});
