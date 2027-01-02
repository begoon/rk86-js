import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { emit_rk86_binary } from "../src/lib/core/rk86_file_emit.ts";
import { GAMES, PORTED } from "../tools/partner/games.ts";
import { port, quarters, second_set, tile_table } from "../tools/partner/port.ts";
import { ShimCanvas } from "../tools/screens/canvas_shim.ts";
import { buildMachine } from "../tools/screens/machine.ts";

const ROOT = join(import.meta.dir, "..");
const original = (name: string, format: string) =>
    readFileSync(join(ROOT, `tools/partner/originals/${name}.${format}`));
const game = (name: string) => GAMES.find((game) => game.name === name)!;

test.each(GAMES.map((game) => [game.name, game] as const))("%s.rk is what the port builds", (name, game) => {
    const { start, end, data } = port(original(name, game.format), game);
    const built = emit_rk86_binary("rk", start, end, data);
    expect(Buffer.compare(readFileSync(join(ROOT, `static/files/${name}.rk`)), Buffer.from(built))).toBe(0);
});

test("a wrong manual patch fails the build", () => {
    const lifepro = game("lifepro");
    const manual = [{ address: 0x0029, was: "00", now: "7E", note: "" }];
    expect(() => port(original("lifepro", "rkp"), { ...lifepro, manual })).toThrow("expected 00");
});

test("a draw that is not MOV M, A or MVI M fails the build", () => {
    const leter = game("leter");
    const card = { ...leter.card!, draws: [0x1900] };
    expect(() => port(original("leter", "bip"), { ...leter, card })).toThrow("does not draw");
});

// A font of blank tiles (7 is the background) with one tile given as lines of 4 pixels.
function font(code: number, lines: string[]): Uint8Array {
    const planes = new Uint8Array(0x1000).fill(0x3f);
    lines.forEach((line, y) => {
        const pixel = (x: number): number => (line[x] === "#" ? 0 : 7);
        planes[code * 8 + y + 0x800] = (pixel(0) << 3) | pixel(1);
        planes[code * 8 + y] = (pixel(2) << 3) | pixel(3);
    });
    return planes;
}

test("a tile becomes the symbol with its lit quarters", () => {
    const left = ["##..", "##..", "##..", "##.."];
    const right = ["..##", "..##", "..##", "..##"];
    expect(quarters(font(5, [...left, ...right]), 0, 5)).toBe(0x01 | 0x04);
    expect(quarters(font(5, [...right, ...left]), 0, 5)).toBe(0x02 | 0x10);
    expect(quarters(font(5, []), 0, 5)).toBe(0);
});

test("drawn tiles replace the computed ones", () => {
    const table = tile_table(font(5, []), 0, { "05": "2a 2b" });
    expect([...table.slice(4, 8)]).toEqual([0, 0x2a, 0x2b, 0]);
});

// Runs a ported game without the keyboard and compares its own screen with the one shown.
// Only the line about the port on the title screen isn't in the game's own screen.
const CARD_GAMES = GAMES.filter((game) => game.card).map((game) => game.name);
test.each(CARD_GAMES)("%s shows what it draws", (name) => {
    const { start, data, tables } = port(original(name, game(name).format), game(name));
    const machine = buildMachine(new ShimCanvas(0, 0));
    const { cpu, memory, runner } = machine;
    memory.load_file({
        name: "mon32.bin",
        image: [...readFileSync(join(ROOT, "static/files/mon32.bin"))],
        size: 2048,
        start: 0xf800,
        end: 0xffff,
        entry: 0xf800,
    });
    cpu.jump(0xf800);
    runner.run_until(runner.FREQ, () => {});
    data.forEach((byte, i) => memory.write_raw(start + i, byte));
    cpu.sp = 0x76cf;
    cpu.pc = start;
    runner.run_until(runner.FREQ * 6, () => {});
    let table = 0;
    const wrong: number[] = [];
    for (let i = 0; i < 78 * 30; i++) {
        const tile = memory.buf[0x76d0 + i];
        if (tile >= 0x80 && tile < 0xc0) table = (tile & 0x1c) === 0 ? 0 : (tile & 0x1c) === 0x0c ? 0x200 : 0x100;
        if (tables![table + tile] !== memory.buf[0x6bdc + i]) wrong.push(i);
    }
    const credited = /(jmp|call) credit\n/.test(game(name).card!.extra);
    const line = credited ? PORTED : [];
    expect(wrong).toEqual(line.map((_, i) => wrong[0] + i));
    expect(wrong.map((i) => memory.buf[0x6bdc + i])).toEqual(line);
});

test("text of the second alphabet becomes the letters of the RK", () => {
    const text = [0x3f, 0x60, 0x5e, 0x53, 0x60, 0x50, 0x5c, 0x5c, 0x50, 0x7f];
    expect(String.fromCharCode(...text.map(second_set))).toBe("programma ");
});
