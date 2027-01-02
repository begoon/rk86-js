import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { emit_rk86_binary } from "../src/lib/core/rk86_file_emit.ts";
import { GAMES } from "../tools/mikrosha/games.ts";
import { port } from "../tools/mikrosha/port.ts";
import { ShimCanvas } from "../tools/screens/canvas_shim.ts";
import { buildMachine } from "../tools/screens/machine.ts";

const ROOT = join(import.meta.dir, "..");
const original = (name: string, type = "rkm") => readFileSync(join(ROOT, type === "rkm" ? "static/files" : "tools/mikrosha/originals", `${name}.${type}`));

test.each(GAMES.map((game) => [game.name, game] as const))("%s.rk is what the port builds", (name, game) => {
    const { start, end, data } = port(original(name, game.partner ? "rkp" : "rkm"), game);
    const built = emit_rk86_binary("rk", start, end, data);
    expect(Buffer.compare(readFileSync(join(ROOT, `static/files/${name}.rk`)), Buffer.from(built))).toBe(0);
});

test("a wrong manual patch fails the build", () => {
    const manual = [{ address: 0x04f3, was: "00 00", now: "00 00", note: "" }];
    expect(() => port(original("boks"), { name: "boks", manual })).toThrow("expected 00 00");
});

// Key, the selected line written to C001, the byte read from C000.
const MATRIX: [string, number, number][] = [
    ["ArrowLeft", 0xbf, 0xfe],
    ["ArrowRight", 0x7f, 0xfe],
    ["ArrowUp", 0xfe, 0xfd],
    ["ArrowDown", 0xfd, 0xfd],
    ["Space", 0xfe, 0xfe],
    ["Enter", 0xef, 0xfe],
    ["Tab", 0xfb, 0xfe],
    ["Digit0", 0xfe, 0xfb],
    ["Digit8", 0xfe, 0xf7],
    ["KeyA", 0xfd, 0xef],
    ["KeyI", 0xfd, 0xdf],
    ["KeyR", 0xfb, 0xbf],
    ["KeyZ", 0xfb, 0x7f],
];

test("the keyboard routine returns the Mikrosha matrix", () => {
    const { start, data, patches } = port(original("samolet"), {
        name: "samolet",
    });
    const target = (note: string): number => {
        const { now } = patches.find((patch) => patch.note === note)!;
        return now[1] | (now[2] << 8);
    };
    const kbin = target("клавиатура: чтение");
    const kbout = target("клавиатура: выбор линий");

    const machine = buildMachine(new ShimCanvas(0, 0));
    const { cpu, keyboard, memory } = machine;
    data.forEach((byte, i) => memory.write_raw(start + i, byte));
    memory.write(0x8003, 0x8a);
    [0xcd, kbin & 0xff, kbin >> 8].forEach((byte, i) => memory.write_raw(0x7000 + i, byte));

    const read = (lines: number): number => {
        memory.write_raw(kbout, lines);
        cpu.sp = 0x7600;
        cpu.pc = 0x7000;
        for (let i = 0; i < 5000; i++) {
            cpu.instruction();
            if (cpu.pc === 0x7003) return cpu.a();
        }
        throw new Error("the keyboard routine did not return");
    };

    for (const [code, selected, expected] of MATRIX) {
        expect(read(selected)).toBe(0xff);
        keyboard.onkeydown(code);
        for (let line = 0; line < 8; line++) {
            const lines = 0xff & ~(1 << line);
            expect([code, lines, read(lines)]).toEqual([code, lines, lines === selected ? expected : 0xff]);
        }
        keyboard.onkeyup(code);
    }
});
