// Runs a program in this emulator and in the one of 86rk.ru, and compares the
// screens, as tools/emu80_compare.ts does with Emu80.
//
//   bun tools/86rk_compare.ts FILE [SECONDS...]    (default: 3)
//   just emu86rk-compare hwscroll.rk 3 6
//
// The site's own code runs here without a browser (tools/86rk/machine.ts), with
// our monitor ROM and no key input.
//
// The site stops the CPU for the DMA, about a quarter of the time, and this
// emulator doesn't. So the screens are compared after the same time, which suits
// programs that wait for the frame, and if they differ, after the same number of
// CPU ticks, which suits programs that only compute.
//
// Results go to tests/86rk.out/<name>/. The site has one colour mapping, that
// of the Apogey, so this emulator is switched to it.

import { readFileSync } from "node:fs";
import { rk86char } from "../src/lib/core/rk86_charmap.js";
import { SiteRk86 } from "./86rk/machine.js";
import { compareWith, LAUNCH_AT_S, MONITOR, trimScreen, type Capture, type Program } from "./emu80_compare.js";

const CLOCK_HZ = 1_777_777;

async function runIn86rk(program: Program, seconds: number[]): Promise<Capture[]> {
    const machine = await SiteRk86.create(new Uint8Array(readFileSync(MONITOR)));
    machine.runFor(LAUNCH_AT_S * 1000);
    program.image.forEach((byte, i) => machine.write(program.start + i, byte));
    machine.jump(program.entry);

    const start = machine.ticks;
    let now = 0;
    return seconds.map((second) => {
        const target = Math.round(second * 1000);
        machine.runFor(target - now);
        now = target;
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
