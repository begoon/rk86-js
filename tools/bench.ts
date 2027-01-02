// Speed of the emulator core without a browser: how many times faster than
// the real computer each program runs.
//
//   bun tools/bench.ts [FILE...]        (default: donut.rk tseh86.rk)
//   just bench tseh86.rk
//
// Compare two versions by running it in both checkouts on an idle computer: the
// numbers depend on the computer. The checksum covers memory and PC after the
// run, so versions that should behave the same must print the same one.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import * as FileParser from "../src/lib/core/rk86_file_parser.js";
import { installCanvasShim, ShimCanvas } from "./screens/canvas_shim.js";
import { buildMachine, FILES, loadProgram } from "./screens/machine.js";

const WARM_UP_S = 20;
const RUN_S = 60;
const RUNS = 7;

function bench(name: string): void {
    const machine = buildMachine(new ShimCanvas(0, 0));
    const { runner, memory, cpu } = machine;
    memory.load_file(FileParser.parse_rk86_binary("mon32.bin", [...readFileSync(join(FILES, "mon32.bin"))]));
    const run = (seconds: number) => runner.run_until(runner.total_ticks + seconds * runner.FREQ);
    run(1);
    const entry = loadProgram(machine, name);
    if (entry !== undefined) cpu.jump(entry);
    run(WARM_UP_S);

    const speeds = Array.from({ length: RUNS }, () => {
        const started = performance.now();
        run(RUN_S);
        return (RUN_S * 1000) / (performance.now() - started);
    }).sort((a, b) => a - b);

    const checksum = Bun.hash.crc32(new Uint8Array([...memory.buf, cpu.pc & 0xff, cpu.pc >> 8])).toString(16);
    const [slowest, median, fastest] = [speeds[0], speeds[RUNS >> 1], speeds[RUNS - 1]].map(Math.round);
    console.log(`${name}: ×${median} (${slowest}-${fastest}), checksum ${checksum}`);
}

installCanvasShim();
const names = process.argv.slice(2);
for (const name of names.length ? names : ["donut.rk", "tseh86.rk"]) bench(name);
