// Runs a program in this emulator and in Emu80, and compares the screens.
//
//   bun tools/emu80_compare.ts FILE [SECONDS...]    (default: 3)
//   just emu80-compare hwscroll.rk 3 6
//   just emu80-compare gold.rkm 5 9 --machine mikrosha --keys 4:Space,6:ArrowLeft
//
// --machine mikrosha (or apogey) runs the program on that computer in both
// emulators, with its own monitor; FILE may be a name in
// tools/<machine>/originals/. --keys presses keys: seconds, a colon and a
// KeyboardEvent.code.
//
// FILE is a name in static/files/, or a path to any file the emulator loads
// (.asm is assembled first). SECONDS count from the program's first
// instruction, in emulated time.
//
// Emu80 runs on another computer over ssh and is driven through its MCP
// server: EMU80_HOST (default "hpz") needs the `emu80-mcp` command, which
// starts Emu80 on a virtual display and takes --mcp-port. Each run starts its
// own Emu80 on a free port and stops it at the end.
//
// Both sides get the same one-block .rk, the same monitor ROM and the same
// number of CPU ticks. Programs that read more blocks from the tape won't
// find them.
//
// Results: the text screens side by side in the console; PNGs, a pixel
// difference and index.html in tests/emu80.out/<name>/. The exit code is 1
// when the text differs at any of the times (a picture one frame away counts
// as the same), 2 on an error. Emu80 trims its
// text screen, so the text check ignores where the text sits on the screen;
// the pixels show that.

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer, type AddressInfo } from "node:net";
import { basename, join } from "node:path";
import { parseArgs } from "node:util";
import { rk86char, second_set_char } from "../src/lib/core/rk86_charmap.js";
import { APOGEY, computerById, RK86, type Computer } from "../src/lib/core/rk86_computers.js";
import { DEFAULT_COLOR_MODE, programColorMode, type ColorMode } from "../src/lib/core/rk86_colors.js";
import { emit_rk86_binary } from "../src/lib/core/rk86_file_emit.js";
import * as FileParser from "../src/lib/core/rk86_file_parser.js";
import type { Machine } from "../src/lib/core/rk86_machine.js";
import { cell_glyph, decode_screen } from "../src/lib/core/rk86_screen_cells.js";
import { asm_error_text, asm_file_options } from "../src/lib/terminal/asm_files.js";
import { asm_to_rk, type AssembledRk } from "../src/lib/terminal/asm_rk.js";
import { CanvasRenderer } from "../src/lib/web/renderer.js";
import { installCanvasShim, ShimCanvas } from "./screens/canvas_shim.js";
import { buildMachine, FILES } from "./screens/machine.js";
import { decodePng, diffImage, encodePng, type RGBAImage } from "./screens/png.js";

const HOST = process.env.EMU80_HOST ?? "hpz";
export const MONITOR = join(FILES, "mon32.bin");

// The monitor waits at its prompt by then.
export const LAUNCH_AT_S = 1;
const START_TIMEOUT_MS = 20_000;
// The longest single emu_run_for.
const RUN_FOR_MAX_MS = 60_000;
// Nominal frame rate, for the captures a frame apart.
const FRAME_HZ = 50;

// How long --keys holds a key.
export const KEY_MS = 100;


export interface Program {
    name: string;
    computer: Computer;
    // In order; `ms` from the program's first instruction.
    keys: { ms: number; code: string }[];
    start: number;
    entry: number;
    image: number[];
}

export interface Capture {
    // CPU clock ticks since the program's first instruction.
    ticks: number;
    // The ticks the CPU ran for, where the emulator stops it during the DMA.
    // Ours doesn't, so a program that only computes is further on here.
    cpuTicks?: number;
    // Frames away from the requested time.
    frames: number;
    rows: string[];
    image: RGBAImage;
}

export function loadProgram(file: string, computer: Computer = RK86, keys: Program["keys"] = []): Program {
    const inCatalog = join(computer === RK86 ? FILES : join(import.meta.dir, computer.id, "originals"), file);
    const path = existsSync(inCatalog) ? inCatalog : file;
    if (!existsSync(path)) throw new Error(`${file}: not in static/files/ and not a path`);
    const name = basename(path);
    if (name.toLowerCase().endsWith(".asm")) {
        let program: AssembledRk;
        try {
            program = asm_to_rk(readFileSync(path, "utf-8"), asm_file_options(path));
        } catch (error) {
            throw new Error(asm_error_text(path, error));
        }
        const { image } = FileParser.parse_rk86_binary("program.rk", [...program.rk]);
        return { name, computer, keys, start: program.start, entry: program.entry, image };
    }
    const content = [...readFileSync(path)];
    if (FileParser.parse(content).ok) throw new Error(`${name}: snapshots can't be loaded into Emu80`);
    const parsed = FileParser.parse_rk86_binary(name, content);
    return { name, computer, keys, start: parsed.start, entry: parsed.entry, image: parsed.image };
}

// The emulator to compare with.
export interface Reference {
    name: string;
    // The command, for the usage text.
    command: string;
    // Names its PNGs and tests/<id>.out/.
    id: string;
    run(program: Program, seconds: number[]): Promise<Capture[]>;
    // The colour mapping it has; the program's own by default.
    colorMode?: ColorMode;
}

// --- Text ---

// Emu80's symbols for codes 00-1F, 24 and 7F, where they differ from ours.
const EMU80_SYMBOLS: Record<string, string> = Object.fromEntries(
    Object.entries({ "★": 0x09, "↣": 0x0e, "↓": 0x0f, "┃": 0x1b, "━": 0x1c, "↢": 0x1d, "✿": 0x1e, "¤": 0x24, "▇": 0x7f }).map(
        ([symbol, code]) => [symbol, rk86char(code)],
    ),
);

// Cuts the blank rows and columns around the text, as Emu80 does.
export function trimScreen(rows: string[]): string[] {
    const lines = rows.map((row) => row.trimEnd());
    const first = lines.findIndex((line) => line !== "");
    if (first < 0) return [];
    const last = lines.findLastIndex((line) => line !== "");
    const used = lines.slice(first, last + 1);
    const indent = Math.min(...used.filter((line) => line !== "").map((line) => line.search(/[^ ]/)));
    return used.map((line) => line.slice(indent));
}

export function emu80Rows(text: string): string[] {
    return trimScreen(text.split("\n").map((row) => [...row].map((c) => EMU80_SYMBOLS[c] ?? c).join("")));
}

// --- This emulator ---

// Our text in the symbols of emu80Rows().
function screenRows(machine: Machine): string[] {
    const second = (code: number): string => {
        // The second set of the Apogey is for pictures: Emu80 doesn't tell them apart.
        if (machine.memory.computer === APOGEY) return code ? "·" : " ";
        const symbol = second_set_char(code);
        return EMU80_SYMBOLS[symbol] ?? symbol;
    };
    const char = machine.screen.charset ? second : rk86char;
    return trimScreen(decode_screen(machine).map((cells) => cells.map((cell) => char(cell_glyph(cell))).join("")));
}

// Captures after each number of ticks since the program's first instruction,
// and a frame before and after it: the two emulators are at different points
// of a frame, so moving pictures can be a frame apart.
export function runHere(program: Program, ticks: number[], colorMode?: ColorMode): Capture[][] {
    installCanvasShim();
    const canvas = new ShimCanvas(0, 0);
    const machine = buildMachine(canvas, program.computer);
    machine.screen.color_mode = colorMode ?? programColorMode(program.name) ?? program.computer.color_mode;
    const { runner, memory, cpu } = machine;
    if (program.computer === RK86) {
        memory.load_file(FileParser.parse_rk86_binary("mon32.bin", [...readFileSync(MONITOR)]));
    }
    const renderer = new CanvasRenderer();
    renderer.connect(machine);

    runner.run_until(LAUNCH_AT_S * runner.FREQ);
    program.image.forEach((byte, i) => memory.write_raw(program.start + i, byte));
    // Emu80's loader jumps to the program from the monitor's prompt as well.
    cpu.jump(program.entry);

    const start = runner.total_ticks;
    const capture = (frames: number): Capture => {
        renderer.update();
        return {
            ticks: runner.total_ticks - start,
            frames,
            rows: screenRows(machine),
            image: { width: canvas.width, height: canvas.height, data: canvas.data.slice() },
        };
    };
    const keys = program.keys.flatMap(({ ms, code }) => [
        { ms, press: () => machine.keyboard.onkeydown(code) },
        { ms: ms + KEY_MS, press: () => machine.keyboard.onkeyup(code) },
    ]);
    const runTo = (tick: number) => {
        while (keys.length && start + keys[0].ms * (runner.FREQ / 1000) < tick) {
            const { ms, press } = keys.shift()!;
            runner.run_until(start + ms * (runner.FREQ / 1000));
            press();
        }
        runner.run_until(tick);
    };
    return ticks.map((count) =>
        [-1, 0, 1].map((frames) => {
            runTo(start + count + frames * (runner.FREQ / FRAME_HZ));
            return capture(frames);
        }),
    );
}

// --- Emu80 ---

function freePort(): Promise<number> {
    return new Promise((resolve, reject) => {
        const server = createServer();
        server.on("error", reject);
        server.listen(0, "127.0.0.1", () => {
            const { port } = server.address() as AddressInfo;
            server.close(() => resolve(port));
        });
    });
}

// Runs on the Emu80 computer. Takes the program from stdin, prints its path
// and keeps Emu80 running until stdin closes, so it also stops when the
// connection is lost. Emu80 gets a session of its own: stopping it there lets
// xvfb-run remove the virtual display.
function remoteScript(size: number, port: number): string {
    return `
command -v emu80-mcp >/dev/null || { echo "emu80-mcp is not installed" >&2; exit 1; }
dir=$(mktemp -d) || exit 1
head -c ${size} > "$dir/program.rk"
setsid emu80-mcp --mcp-port ${port} > "$dir/log" 2>&1 < /dev/null &
session=$!
echo "$dir/program.rk"
cat > /dev/null
pkill -TERM -s $session -x Emu80qt || kill $session 2>/dev/null
wait $session
rm -r "$dir"
`;
}

interface Content {
    type: string;
    text?: string;
    data?: string;
}

async function callTool(port: number, name: string, args: Record<string, unknown> = {}): Promise<Content> {
    const response = await fetch(`http://127.0.0.1:${port}/mcp`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }),
        signal: AbortSignal.timeout(RUN_FOR_MAX_MS + 30_000),
    });
    const { result, error } = (await response.json()) as {
        result?: { content: Content[]; isError?: boolean };
        error?: { message: string };
    };
    if (!result || result.isError) throw new Error(`Emu80 ${name}: ${error?.message ?? result?.content[0]?.text}`);
    return result.content.find((c) => c.type === "image") ?? result.content[0];
}

async function callJson<T>(port: number, name: string, args?: Record<string, unknown>): Promise<T> {
    return JSON.parse((await callTool(port, name, args)).text!) as T;
}

const emu80Key = (code: string): string =>
    code.replace(/^(Key|Digit|Arrow)/, "").toLowerCase();

export async function runInEmu80(program: Program, seconds: number[]): Promise<Capture[]> {
    const end = program.start + program.image.length - 1;
    const file = emit_rk86_binary("rk", program.start, end, program.image);
    const port = await freePort();
    const ssh = spawn(
        "ssh",
        // prettier-ignore
        ["-T", "-o", "BatchMode=yes", "-o", "ConnectTimeout=10", "-o", "ExitOnForwardFailure=yes",
         "-L", `127.0.0.1:${port}:127.0.0.1:${port}`, HOST, remoteScript(file.length, port)],
        { stdio: ["pipe", "pipe", "pipe"] },
    );
    let errors = "";
    ssh.stderr.on("data", (chunk) => (errors += chunk));
    ssh.stdin.on("error", () => {});
    const closed = new Promise<void>((resolve) => ssh.on("close", () => resolve()));
    try {
        ssh.stdin.write(Uint8Array.from(file));
        const path = await new Promise<string>((resolve, reject) => {
            let output = "";
            ssh.stdout.on("data", (chunk) => {
                output += chunk;
                if (output.includes("\n")) resolve(output.split("\n")[0]);
            });
            ssh.on("error", reject);
            ssh.on("close", () => reject(new Error(`ssh ${HOST}: ${errors.trim() || "closed"}`)));
        });

        const deadline = performance.now() + START_TIMEOUT_MS;
        for (;;) {
            try {
                await callTool(port, "sys_info");
                break;
            } catch (error) {
                if (ssh.exitCode !== null || performance.now() > deadline) {
                    throw new Error(`Emu80 didn't start on ${HOST}: ${errors.trim() || error}`);
                }
                await Bun.sleep(100);
            }
        }

        // Loading resets the machine, which starts our monitor. The Mikrosha has its
        // own, the same one.
        if (program.computer === RK86) {
            await callTool(port, "mem_write", { device: "rk86.rom", addr: "0", data: readFileSync(MONITOR).toString("hex") });
        } else await callTool(port, "switch_platform", { platform: program.computer.id });
        type State = { registers: { pc: { dec: number } }; cpu_ticks: number };
        const loaded = await callJson<State>(port, "emu_load", { file: path, autorun: true, break_after_load: true });
        if (loaded.registers.pc.dec !== program.start) throw new Error("Emu80 didn't stop at the program's start");
        if (program.entry !== program.start) await callTool(port, "regs_set", { pc: program.entry });
        const start = (await callJson<State>(port, "cpu_state")).cpu_ticks;

        const captures: Capture[] = [];
        let now = 0;
        const runTo = async (target: number) => {
            while (now < target) {
                const ms = Math.min(target - now, RUN_FOR_MAX_MS);
                await callTool(port, "emu_run_for", { ms });
                now += ms;
            }
        };
        const keys = program.keys.flatMap(({ ms, code }) => [
            { ms, code, action: "press" },
            { ms: ms + KEY_MS, code, action: "release" },
        ]);
        for (const second of seconds) {
            const target = Math.round(second * 1000);
            while (keys.length && keys[0].ms < target) {
                const { ms, code, action } = keys.shift()!;
                await runTo(ms);
                await callTool(port, "kbd_send", { keys: [emu80Key(code)], action });
            }
            await runTo(target);
            const { cpu_ticks } = await callJson<State>(port, "cpu_state");
            const { text } = await callJson<{ text: string }>(port, "text_screen");
            const png = Buffer.from((await callTool(port, "screen")).data!, "base64");
            captures.push({ ticks: cpu_ticks - start, frames: 0, rows: emu80Rows(text), image: decodePng(new Uint8Array(png)) });
        }
        return captures;
    } finally {
        ssh.stdin.end();
        const killer = setTimeout(() => ssh.kill(), 10_000);
        await closed;
        clearTimeout(killer);
    }
}

// --- Report ---

function sideBySide(here: string[], there: string[], name: string): string {
    const width = Math.max(10, ...here.map((row) => row.length));
    const lines = [`   ${"rk86-js".padEnd(width)} │ ${name}`];
    for (let i = 0; i < Math.max(here.length, there.length); i++) {
        const [a, b] = [here[i] ?? "", there[i] ?? ""];
        lines.push(`${a === b ? " " : "≠"}  ${a.padEnd(width)} │ ${b}`);
    }
    return lines.join("\n");
}

function differentPixels(a: RGBAImage, b: RGBAImage): number | undefined {
    if (a.width !== b.width || a.height !== b.height) return undefined;
    let count = 0;
    for (let i = 0; i < a.data.length; i += 4) {
        if (a.data[i] !== b.data[i] || a.data[i + 1] !== b.data[i + 1] || a.data[i + 2] !== b.data[i + 2]) count++;
    }
    return count;
}

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function main(reference: Reference): Promise<number> {
    const { id } = reference;
    const { values, positionals } = parseArgs({
        args: process.argv.slice(2),
        options: { machine: { type: "string", default: RK86.id }, keys: { type: "string", default: "" } },
        allowPositionals: true,
    });
    const [file, ...times] = positionals;
    const computer = computerById(values.machine);
    if (!computer) throw new Error(`unknown machine: ${values.machine}`);
    const keys = values.keys.split(",").filter(Boolean).map((key) => {
        const [at, code] = key.split(":");
        if (!(Number(at) >= 0) || !computer.keyboard.keys[code]) throw new Error(`bad key: ${key}`);
        return { ms: Math.round(Number(at) * 1000), code };
    });
    if (keys.some(({ ms }, i) => i > 0 && ms < keys[i - 1].ms + KEY_MS)) throw new Error("keys overlap");
    const seconds = [...new Set(times.length > 0 ? times.map(Number) : [3])].sort((a, b) => a - b);
    if (!file || seconds.some((s) => !(s > 0 && s <= 600))) {
        console.error(`usage: bun ${reference.command} FILE [SECONDS...] [--machine mikrosha|apogey] [--keys 4:Space,6:Enter]   (0 < SECONDS <= 600)`);
        return 2;
    }
    const program = loadProgram(file, computer, keys);
    const there = await reference.run(program, seconds);
    const here = runHere(program, there.map((capture) => capture.ticks), reference.colorMode);
    const hereByCpu = there.every((capture) => capture.cpuTicks !== undefined)
        ? runHere(program, there.map((capture) => capture.cpuTicks!), reference.colorMode)
        : [];

    const dir = join(import.meta.dir, `../tests/${id}.out`, program.name);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    const sections: string[] = [];
    let textDiffers = false;
    seconds.forEach((second, i) => {
        const b = there[i];
        const text = b.rows.join("\n");
        // The requested time, unless only a neighbouring frame has the text.
        const exact = here[i].find((capture) => capture.frames === 0)!;
        const matches = here[i].filter((capture) => capture.rows.join("\n") === text);
        // Else the same work of the CPU instead of the same time.
        const byCpu = matches.length > 0 ? undefined : hereByCpu[i]?.find((capture) => capture.rows.join("\n") === text);
        const a = byCpu ?? (matches.includes(exact) ? exact : (matches[0] ?? exact));
        const sameText = matches.length > 0 || byCpu !== undefined;
        if (!sameText) textDiffers = true;
        const pixels = differentPixels(a.image, b.image);
        const pixelText =
            pixels === undefined
                ? `sizes differ: ${a.image.width}x${a.image.height} and ${b.image.width}x${b.image.height}`
                : pixels === 0
                  ? "pixels same"
                  : `${pixels} pixels differ (${((100 * pixels) / (a.image.width * a.image.height)).toFixed(1)}%)`;
        const shift = a.frames === 0 ? "" : ` (rk86-js a frame ${a.frames < 0 ? "earlier" : "later"})`;
        const clock = byCpu ? " after the same CPU ticks" : "";
        const summary = `${program.name} ${second}s: text ${sameText ? "same" : "differs"}${clock}${shift}, ${pixelText}`;
        const columns = sideBySide(a.rows, b.rows, reference.name);
        console.log(`${summary}\n${columns}\n`);

        const base = `${second}s`;
        writeFileSync(join(dir, `${base}.rk86-js.png`), encodePng(a.image));
        writeFileSync(join(dir, `${base}.${id}.png`), encodePng(b.image));
        const diff = diffImage(a.image, b.image);
        if (diff) writeFileSync(join(dir, `${base}.diff.png`), encodePng(diff));
        const figures = ["rk86-js", id, ...(diff ? ["diff"] : [])]
            .map((kind) => `<figure><img src="${base}.${kind}.png"><figcaption>${kind}</figcaption></figure>`)
            .join("\n");
        sections.push(`<h2>${escapeHtml(summary)}</h2>\n<div class="row">\n${figures}\n</div>\n<pre>${escapeHtml(columns)}</pre>`);
    });
    const report = join(dir, "index.html");
    writeFileSync(
        report,
        `<!doctype html>
<meta charset="utf-8">
<title>${escapeHtml(program.name)}: rk86-js and ${reference.name}</title>
<style>
body { background: #111; color: #ddd; font: 14px system-ui, sans-serif; margin: 16px; }
.row { display: flex; gap: 12px; flex-wrap: wrap; }
figure { margin: 0; }
img { image-rendering: pixelated; width: 468px; max-width: 100%; border: 1px solid #333; }
pre { background: #000; padding: 8px; overflow-x: auto; }
</style>
${sections.join("\n")}
`,
    );
    console.log(`report: ${report}`);
    return textDiffers ? 1 : 0;
}

// Runs the command line and exits.
export async function compareWith(reference: Reference): Promise<never> {
    const code = await main(reference).catch((error) => {
        console.error(error instanceof Error ? error.message : error);
        return 2;
    });
    // Nothing the emulator core may have scheduled is needed after this.
    process.exit(code);
}

if (import.meta.main) {
    await compareWith({ name: "Emu80", command: "tools/emu80_compare.ts", id: "emu80", run: runInEmu80 });
}
