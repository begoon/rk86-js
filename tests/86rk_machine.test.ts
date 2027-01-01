import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { rk86char } from "../src/lib/core/rk86_charmap.js";
import { SiteRk86 } from "../tools/86rk/machine.js";
import { trimScreen } from "../tools/emu80_compare.js";

const monitor = new Uint8Array(readFileSync(join(import.meta.dir, "../static/files/mon32.bin")));

const text = (machine: SiteRk86) => trimScreen(machine.glyphs().map((row) => row.map(rk86char).join("")));

describe("headless 86rk.ru", () => {
    test("starts the monitor", async () => {
        const machine = await SiteRk86.create(monitor);
        machine.runFor(1000);
        expect(text(machine)).toEqual(["РАДИО-86РК", "-->"]);
        const { width, height } = machine.image();
        expect([width, height]).toEqual([468, 300]);
    });

    test("runs the same way every time", async () => {
        const runs = await Promise.all([SiteRk86.create(monitor), SiteRk86.create(monitor)]);
        for (const machine of runs) machine.runFor(500);
        expect(runs[0].ticks).toBe(runs[1].ticks);
        expect(runs[0].image()).toEqual(runs[1].image());
    });

    test("runs a program from memory and leaves our prototypes alone", async () => {
        const machine = await SiteRk86.create(monitor);
        machine.runFor(1000);
        // MVI A,42h; STA 1000h; JMP 0005h
        [0x3e, 0x42, 0x32, 0x00, 0x10, 0xc3, 0x05, 0x00].forEach((byte, i) => machine.write(i, byte));
        machine.jump(0);
        // More than a frame: the site takes the ticks of a frame's DMA at once.
        machine.runFor(40);
        expect(machine.read(0x1000)).toBe(0x42);
        expect(machine.pc).toBe(5);
        expect("extend" in {}).toBe(false);
    });
});
