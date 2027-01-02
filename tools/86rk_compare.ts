// Runs a program in this emulator and in the one of 86rk.ru, and compares the
// screens, as tools/emu80_compare.ts does with Emu80.
//
//   bun tools/86rk_compare.ts FILE [SECONDS...]    (default: 3)
//   just emu86rk-compare hwscroll.rk 3 6
//
// It takes the options of tools/emu80_compare.ts: --machine mikrosha and --keys.
// The site's own code runs here without a browser (tools/86rk/machine.ts), with
// our monitor ROM.
//
// The site stops the CPU for the DMA, about a quarter of the time, and this
// emulator doesn't. So the screens are compared after the same time, which suits
// programs that wait for the frame, and if they differ, after the same number of
// CPU ticks, which suits programs that only compute.
//
// Results go to tests/86rk.out/<name>/. The site has one colour mapping, that
// of the Apogey, so this emulator is switched to it.

import { readFileSync } from "node:fs";
import { APOGEY, RK86 } from "../src/lib/core/rk86_computers.js";
import { rk86char } from "../src/lib/core/rk86_charmap.js";
import { SiteRk86 } from "./86rk/machine.js";
import { compareWith, KEY_MS, LAUNCH_AT_S, MONITOR, trimScreen, type Capture, type Program } from "./emu80_compare.js";
import { computerRom } from "./computer_rom.js";

const CLOCK_HZ = 1_777_777;

const KEY_CODES: Record<string, number> = {
    Enter: 13, Space: 32, Tab: 9, Backspace: 8, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40,
    F1: 112, F2: 113, F3: 114, F4: 115,
};

function keyCode(code: string): number {
    const known = KEY_CODES[code] ?? /^(?:Key|Digit)(.)$/.exec(code)?.[1].charCodeAt(0);
    if (known === undefined) throw new Error(`no such key at 86rk.ru: ${code}`);
    return known;
}

async function create(program: Program): Promise<SiteRk86> {
    const { computer } = program;
    if (computer === RK86) return SiteRk86.create(new Uint8Array(readFileSync(MONITOR)));
    const { monitor, font } = computerRom(computer.id);
    return SiteRk86.create(monitor, computer === APOGEY ? "apogey" : "mikrosha", font);
}

export async function runIn86rk(program: Program, seconds: number[]): Promise<Capture[]> {
    const machine = await create(program);
    machine.runFor(LAUNCH_AT_S * 1000);
    program.image.forEach((byte, i) => machine.write(program.start + i, byte));
    machine.jump(program.entry);

    const start = machine.ticks;
    let now = 0;
    const runTo = (ms: number) => {
        machine.runFor(ms - now);
        now = ms;
    };
    const keys = program.keys.flatMap(({ ms, code }) => [
        { ms, code, down: true },
        { ms: ms + KEY_MS, code, down: false },
    ]);
    return seconds.map((second) => {
        const target = Math.round(second * 1000);
        while (keys.length && keys[0].ms < target) {
            const { ms, code, down } = keys.shift()!;
            runTo(ms);
            machine.key(keyCode(code), down);
        }
        runTo(target);
        return {
            ticks: Math.round((target * CLOCK_HZ) / 1000),
            cpuTicks: machine.ticks - start,
            frames: 0,
            rows: trimScreen(machine.glyphs().map((row) => row.map(rk86char).join(""))),
            image: machine.image(),
        };
    });
}

if (import.meta.main) {
    await compareWith({
        name: "86rk.ru",
        command: "tools/86rk_compare.ts",
        id: "86rk",
        run: runIn86rk,
        colorMode: "color3",
    });
}
