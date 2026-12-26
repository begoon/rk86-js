// Screenshot regression tests for the program catalog and the test cards
// in tools/screens/cards/. See SCREENSHOT-TESTING.md.
//
//   bun tools/screens.ts                 check every program against goldens
//   bun tools/screens.ts --update        rewrite goldens
//   bun tools/screens.ts NAME [NAME...]  only these programs
//   bun tools/screens.ts --jobs 4        number of parallel processes
//
// Each program boots the monitor, is loaded and started through the
// monitor's G command (as the web emulator does), gets the scenario's key
// input and is captured at the scenario's emulated times. A capture is a
// text dump of the decoded screen (tests/screens/<name>/<t>s.txt) and a
// PNG painted by the real CanvasRenderer through a canvas shim
// (tests/screens/<name>/<t>s.png). Emulation is synchronous and driven by
// CPU ticks only, so every run gives the same bytes.

import { asm } from "asm8080";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { join } from "node:path";
import { hex16 } from "../src/lib/core/hex.js";
import { I8080 } from "../src/lib/core/i8080.js";
import { rk86char } from "../src/lib/core/rk86_charmap.js";
import { DEFAULT_COLOR_MODE, isColorMode, programColorMode, type ColorMode } from "../src/lib/core/rk86_colors.js";
import * as FileParser from "../src/lib/core/rk86_file_parser.js";
import { rk86_font_image } from "../src/lib/core/rk86_font.js";
import { Keyboard } from "../src/lib/core/rk86_keyboard.js";
import { monitor_go_sequence } from "../src/lib/core/rk86_keyboard_injector.js";
import type { Machine, MachineBuilder } from "../src/lib/core/rk86_machine.js";
import { Memory } from "../src/lib/core/rk86_memory.js";
import { Runner } from "../src/lib/core/rk86_runner.js";
import { Screen } from "../src/lib/core/rk86_screen.js";
import { decode_screen } from "../src/lib/core/rk86_screen_cells.js";
import { rk86_snapshot_restore } from "../src/lib/core/rk86_snapshot.js";
import { CanvasRenderer } from "../src/lib/web/renderer.js";
import { installCanvasShim, ShimCanvas } from "./screens/canvas_shim.js";
import { decodePng, encodePng, type RGBAImage } from "./screens/png.js";

const ROOT = join(import.meta.dir, "..");
const FILES = join(ROOT, "static/files");
const CARDS = join(import.meta.dir, "screens/cards");
const GOLDEN = join(ROOT, "tests/screens");
const OUT = join(ROOT, "tests/screens.out");
const SCENARIOS = join(import.meta.dir, "screens/scenarios.json");

// Emulated time (s) at which the monitor has initialised and the G command
// is typed; scenario input starts after the G command's Enter.
const LAUNCH_AT_S = 1;
const KEY_DOWN_MS = 50;
const KEY_GAP_MS = 50;

interface Scenario {
    shots: number[];
    input?: string;
    monitor?: string;
    color?: ColorMode;
    tv_crop?: boolean;
    skip?: string;
}

interface ScenarioFile {
    defaults: Scenario;
    programs: Record<string, Partial<Scenario>>;
}

interface Shot {
    seconds: number;
    text: string;
    png: Uint8Array;
    image: RGBAImage;
}

type Status = "ok" | "changed" | "new" | "updated" | "skipped" | "error";

interface ProgramResult {
    name: string;
    status: Status;
    detail?: string;
    shots: { seconds: number; status: Status; text: boolean; pixels: boolean }[];
}

function loadScenarios(): ScenarioFile {
    return JSON.parse(readFileSync(SCENARIOS, "utf-8"));
}

function scenarioFor(file: ScenarioFile, name: string): Scenario {
    const own = file.programs[name] ?? {};
    const scenario = { ...file.defaults, ...own };
    // Shot markers in the input replace the default shot times; times
    // listed in the program's own "shots" are taken as well.
    if (own.shots === undefined && splitInput(own.input).includes(SHOT_MARK)) scenario.shots = [];
    if (scenario.color !== undefined && !isColorMode(scenario.color)) {
        throw new Error(`${name}: unknown color mode ${scenario.color}`);
    }
    return scenario;
}

// Catalog programs plus the test cards (tools/screens/cards/*.asm,
// assembled at run time).
function programNames(): string[] {
    const files = readdirSync(FILES).filter((name) => !name.startsWith("mon32"));
    const cards = readdirSync(CARDS).filter((name) => name.endsWith(".asm"));
    return [...files, ...cards].sort();
}

// Places the program in memory. Returns the entry point to start through
// the monitor, or undefined for a restored snapshot.
function loadProgram(machine: Machine, name: string): number | undefined {
    if (name.endsWith(".asm")) {
        const sections = asm(readFileSync(join(CARDS, name), "utf-8"));
        if (sections.length === 0) throw new Error(`${name}: the assembler returned no sections`);
        for (const section of sections) {
            const data = section.data as number[];
            for (let i = 0; i < data.length; i++) machine.memory.write_raw(section.start + i, data[i]);
        }
        return sections[0].start;
    }
    const content = [...readFileSync(join(FILES, name))];
    const { ok, json } = FileParser.parse(content);
    if (ok) {
        rk86_snapshot_restore(json, machine);
        return undefined;
    }
    const file = FileParser.parse_rk86_binary(name, content);
    machine.memory.load_file(file);
    return file.entry;
}

// --- Machine ---

function buildMachine(canvas: ShimCanvas): Machine {
    const keyboard = new Keyboard();
    const io = {
        input: (_port: number) => 0,
        output: (_port: number, _w8: number) => {},
        interrupt: (_iff: number) => {},
    };
    const builder: MachineBuilder = { font: rk86_font_image(), keyboard, io: io as Machine["io"], log: () => {} };
    const machine = builder as Machine;
    const ui = {
        canvas,
        visualizer_visible: false,
        resize_canvas(width: number, height: number) {
            canvas.width = width;
            canvas.height = height;
        },
    };
    // Every other UI callback the core makes is a no-op here.
    machine.ui = new Proxy(ui, {
        get: (target, key) => (key in target ? target[key as keyof typeof target] : () => {}),
    }) as unknown as Machine["ui"];
    machine.memory = new Memory(machine);
    io.input = (port) => machine.memory.read(port | (port << 8));
    io.output = (port, w8) => machine.memory.write(port | (port << 8), w8);
    machine.cpu = new I8080(machine);
    machine.screen = new Screen(machine);
    // Tape output is ignored: the web Tape would schedule a download.
    machine.tape = { write_bit: () => {} };
    machine.runner = new Runner(machine);
    machine.memory.update_ruslat = () => {};
    return machine;
}

// --- Input ---

// The scenario input, run so that every key lands. A key stays pressed
// until a keyboard read by the program returns it pressed, then KEY_HOLD_MS
// more (for programs that debounce), and is released; the next token waits
// until a read returns it released (at most RELEASE_WAIT_MS), so two
// presses can't merge. "*N" waits N ms, "!" takes a shot. A key nobody
// reads within KEY_TIMEOUT_MS fails the scenario.
const SHOT_MARK = "!";
const KEY_HOLD_MS = 50;
const KEY_TIMEOUT_MS = 5000;
const RELEASE_WAIT_MS = 1000;
const MAX_RUN_S = 120;
// Port C bits of the modifier keys (rk86_keyboard.ts).
const MODIFIER_BITS: Record<string, number> = { ShiftLeft: 0x20, ShiftRight: 0x20, ControlLeft: 0x40, F10: 0x80 };

class InputDriver {
    private index = 0;
    private phase: "next" | "wait" | "press" | "release" = "next";
    private until = 0;
    private since = 0;
    private seen = false;
    private code = "";
    done: boolean;

    constructor(
        private readonly machine: Machine,
        private readonly tokens: string[],
        private readonly shoot: () => void,
    ) {
        for (const token of tokens) {
            if (token === SHOT_MARK || token.startsWith("*")) continue;
            if (!Keyboard.key_table[token] && MODIFIER_BITS[token] === undefined) {
                throw new Error(`unknown key in input: ${token}`);
            }
        }
        this.done = tokens.length === 0;
    }

    // Called from Memory.read for every CPU read.
    observe(address: number, value: number): void {
        if (this.phase !== "press" && this.phase !== "release") return;
        const { memory } = this.machine;
        const port = address & memory.ppi_mask;
        const pressed = this.phase === "press";
        const modifier = MODIFIER_BITS[this.code];
        if (modifier !== undefined) {
            if (port === memory.ppi_port_c && ((value & modifier) === 0) === pressed) this.seen = true;
            return;
        }
        if (port !== memory.ppi_port_b) return;
        const [column, bit] = Keyboard.key_table[this.code];
        if ((~memory.buf[memory.ppi_port_a] & (1 << column)) === 0) return;
        if (((value & bit) === 0) === pressed) this.seen = true;
    }

    // Called on every batch boundary (10 ms of emulated time).
    step(now: number, ticksPerMs: number): void {
        while (!this.done) {
            if (this.phase === "wait") {
                if (now < this.until) return;
            } else if (this.phase === "press") {
                if (!this.seen) return this.checkTimeout(now, ticksPerMs, "key");
                if (this.until === 0) this.until = now + KEY_HOLD_MS * ticksPerMs;
                if (now < this.until) return;
                this.machine.keyboard.onkeyup(this.code);
                this.phase = "release";
                this.seen = false;
                this.since = now;
                return;
            } else if (this.phase === "release") {
                // Programs often stop scanning a key's column once they have
                // taken it, so the wait for the release is capped.
                if (!this.seen && now - this.since <= RELEASE_WAIT_MS * ticksPerMs) return;
            }
            this.phase = "next";
            if (this.index >= this.tokens.length) {
                this.done = true;
                return;
            }
            const token = this.tokens[this.index++];
            if (token === SHOT_MARK) {
                this.shoot();
            } else if (token.startsWith("*")) {
                const ms = parseInt(token.slice(1), 10);
                if (!Number.isFinite(ms) || ms < 0) throw new Error(`bad delay in input: ${token}`);
                this.phase = "wait";
                this.until = now + ms * ticksPerMs;
            } else {
                this.code = token;
                this.machine.keyboard.onkeydown(token);
                this.phase = "press";
                this.seen = false;
                this.since = now;
                this.until = 0;
                return;
            }
        }
    }

    private checkTimeout(now: number, ticksPerMs: number, what: string): void {
        if (now - this.since <= KEY_TIMEOUT_MS * ticksPerMs) return;
        throw new Error(`${what} ${this.code} (input token ${this.index}) not read by the program in ${KEY_TIMEOUT_MS} ms`);
    }
}

// The monitor's G command keeps a fixed timing, as the terminal's --input
// types it: the monitor reads every key.
interface KeyEvent {
    at: number;
    down: boolean;
    code: string;
}

function keyEvents(tokens: string[], startTicks: number, ticksPerMs: number): { events: KeyEvent[]; end: number } {
    const events: KeyEvent[] = [];
    let t = startTicks;
    for (const token of tokens) {
        events.push({ at: t, down: true, code: token });
        t += KEY_DOWN_MS * ticksPerMs;
        events.push({ at: t, down: false, code: token });
        t += KEY_GAP_MS * ticksPerMs;
    }
    return { events, end: t };
}

function splitInput(input: string | undefined): string[] {
    return (input ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
}

// --- Capture ---

const ATTR_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz@#";

function screenText(machine: Machine, color: ColorMode): string {
    const { screen } = machine;
    const rows = decode_screen(machine);
    const header =
        `screen ${screen.width}x${screen.height} char_height ${screen.char_height}` +
        ` underline ${screen.underline_scanline} transparent ${screen.transparent_attr ? 1 : 0}` +
        ` base ${hex16(screen.video_memory_base)} cursor ${screen.cursor_x},${screen.cursor_y}` +
        ` color ${color} ready ${screen.ready ? 1 : 0}`;
    const chars = rows.map((cells) => cells.map((cell) => rk86char(cell.ch)).join("").trimEnd());
    const lines = [header, ...chars];
    // Attribute layer, only when the frame has field attributes: one
    // character per cell, "." = no FA latched yet, "|" = the FA cell
    // itself, otherwise ATTR_CHARS[attrs & 0x3F] (D0 HGLT, D1 blink,
    // D2 GPA0, D3 GPA1, D4 reverse, D5 underline).
    if (rows.some((cells) => cells.some((cell) => cell.isFA || cell.attrs !== 0))) {
        lines.push("attributes");
        for (const cells of rows) {
            lines.push(
                cells
                    .map((cell) => (cell.isFA ? "|" : cell.attrs === 0 ? "." : ATTR_CHARS[cell.attrs & 0x3f]))
                    .join(""),
            );
        }
    }
    return lines.join("\n") + "\n";
}

function runProgram(name: string, scenario: Scenario): Shot[] {
    const canvas = new ShimCanvas(0, 0);
    const machine = buildMachine(canvas);
    machine.screen.color_mode = scenario.color ?? programColorMode(name) ?? DEFAULT_COLOR_MODE;
    machine.screen.tv_crop = scenario.tv_crop ?? false;

    const monitorName = scenario.monitor ?? "mon32.bin";
    const monitor = [...readFileSync(join(FILES, monitorName))];
    machine.memory.load_file(FileParser.parse_rk86_binary(monitorName, monitor));

    const { runner } = machine;
    const ticksPerMs = runner.FREQ / 1000;
    const launch = LAUNCH_AT_S * runner.FREQ;
    const entry = loadProgram(machine, name);
    // A snapshot is restored as is and its input starts at the launch time.
    let events: KeyEvent[] = [];
    let inputStart = launch;
    if (entry !== undefined) {
        const go = keyEvents(monitor_go_sequence(entry).map((action) => action.keys as string), launch, ticksPerMs);
        events = go.events;
        inputStart = go.end;
    }

    const renderer = new CanvasRenderer();
    renderer.connect(machine);

    const shots: Shot[] = [];
    const shoot = (seconds: number) => {
        if (shots.some((shot) => shot.seconds === seconds)) return;
        renderer.update();
        const image = { width: canvas.width, height: canvas.height, data: canvas.data.slice() };
        shots.push({ seconds, text: screenText(machine, machine.screen.color_mode), png: encodePng(image), image });
    };
    // Marker shots fall on batch boundaries, a 10 ms grid: names stay at 0.01 s.
    const driver = new InputDriver(machine, splitInput(scenario.input), () =>
        shoot(Math.round((runner.total_ticks / runner.FREQ) * 100) / 100),
    );
    const { memory } = machine;
    const read = memory.read.bind(memory);
    memory.read = (address: number) => {
        const value = read(address);
        driver.observe(address, value);
        return value;
    };

    const onBatch = () => {
        while (events.length > 0 && events[0].at <= runner.total_ticks) {
            const event = events.shift()!;
            if (event.down) machine.keyboard.onkeydown(event.code);
            else machine.keyboard.onkeyup(event.code);
        }
        if (events.length === 0 && runner.total_ticks >= inputStart) driver.step(runner.total_ticks, ticksPerMs);
    };

    const fixed = [...scenario.shots].sort((a, b) => a - b);
    let next = 0;
    while (next < fixed.length || !driver.done) {
        if (runner.total_ticks > MAX_RUN_S * runner.FREQ) throw new Error(`${name}: input not finished in ${MAX_RUN_S} s`);
        const target = next < fixed.length ? fixed[next] * runner.FREQ : runner.total_ticks + runner.BATCH_TICKS;
        runner.run_until(target, onBatch);
        if (next < fixed.length && runner.total_ticks >= fixed[next] * runner.FREQ) shoot(fixed[next++]);
    }
    if (shots.length === 0) throw new Error(`${name}: no shots (neither "shots" nor "!" in the input)`);
    return shots.sort((a, b) => a.seconds - b.seconds);
}

// --- Compare / update ---

function sameBytes(a: Uint8Array, b: Uint8Array): boolean {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
}

// Pixel safeguard: PNG bytes also depend on the zlib build inside bun,
// which may compress the same pixels differently after an upgrade. Equal
// bytes are the fast path; otherwise the golden is decoded and its pixels
// compared, so only a real pixel change counts.
function samePixels(goldenPng: Uint8Array, shot: Shot): boolean {
    if (sameBytes(goldenPng, shot.png)) return true;
    let golden: RGBAImage;
    try {
        golden = decodePng(goldenPng);
    } catch {
        return false;
    }
    const actual = shot.image;
    if (golden.width !== actual.width || golden.height !== actual.height) return false;
    for (let i = 0; i < actual.data.length; i += 4) {
        if (
            golden.data[i] !== actual.data[i] ||
            golden.data[i + 1] !== actual.data[i + 1] ||
            golden.data[i + 2] !== actual.data[i + 2]
        ) {
            return false;
        }
    }
    return true;
}

// Expected pixels dimmed, differing pixels red.
function diffImage(expected: RGBAImage, actual: RGBAImage): RGBAImage | null {
    if (expected.width !== actual.width || expected.height !== actual.height) return null;
    const data = new Uint8ClampedArray(actual.data.length);
    for (let i = 0; i < data.length; i += 4) {
        const same =
            expected.data[i] === actual.data[i] &&
            expected.data[i + 1] === actual.data[i + 1] &&
            expected.data[i + 2] === actual.data[i + 2];
        if (same) {
            data[i] = expected.data[i] >> 2;
            data[i + 1] = expected.data[i + 1] >> 2;
            data[i + 2] = expected.data[i + 2] >> 2;
        } else {
            data[i] = 255;
            data[i + 1] = 0;
            data[i + 2] = 0;
        }
        data[i + 3] = 255;
    }
    return { width: actual.width, height: actual.height, data };
}

function shotName(seconds: number): string {
    return `${seconds}s`;
}

function processProgram(name: string, scenarios: ScenarioFile, update: boolean): ProgramResult {
    const scenario = scenarioFor(scenarios, name);
    if (scenario.skip) return { name, status: "skipped", detail: scenario.skip, shots: [] };
    let shots: Shot[];
    try {
        shots = runProgram(name, scenario);
    } catch (error) {
        return { name, status: "error", detail: String(error), shots: [] };
    }
    const dir = join(GOLDEN, name);
    const result: ProgramResult = { name, status: "ok", shots: [] };
    if (update) mkdirSync(dir, { recursive: true });
    const written = new Set<string>();
    for (const shot of shots) {
        const base = shotName(shot.seconds);
        const textPath = join(dir, `${base}.txt`);
        const pngPath = join(dir, `${base}.png`);
        if (update) {
            const isNew = !existsSync(textPath) || !existsSync(pngPath);
            writeFileSync(textPath, shot.text);
            // Keep the golden PNG when only its compression differs, so a
            // zlib change does not rewrite every file.
            if (isNew || !samePixels(new Uint8Array(readFileSync(pngPath)), shot)) writeFileSync(pngPath, shot.png);
            written.add(`${base}.txt`).add(`${base}.png`);
            result.shots.push({ seconds: shot.seconds, status: isNew ? "new" : "updated", text: true, pixels: true });
            continue;
        }
        if (!existsSync(textPath) || !existsSync(pngPath)) {
            result.shots.push({ seconds: shot.seconds, status: "new", text: false, pixels: false });
            writeActual(name, base, shot, null);
            continue;
        }
        const textSame = readFileSync(textPath, "utf-8") === shot.text;
        const expectedPng = new Uint8Array(readFileSync(pngPath));
        const pixelsSame = samePixels(expectedPng, shot);
        const status: Status = textSame && pixelsSame ? "ok" : "changed";
        result.shots.push({ seconds: shot.seconds, status, text: textSame, pixels: pixelsSame });
        if (status !== "ok") writeActual(name, base, shot, decodePng(expectedPng));
    }
    if (update) {
        // Captures no longer taken (shot times changed in the scenario).
        for (const file of readdirSync(dir)) if (!written.has(file)) rmSync(join(dir, file));
        result.status = "updated";
    }
    else if (result.shots.some((s) => s.status === "changed")) result.status = "changed";
    else if (result.shots.some((s) => s.status === "new")) result.status = "new";
    return result;
}

function writeActual(name: string, base: string, shot: Shot, expected: RGBAImage | null): void {
    const dir = join(OUT, name);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, `${base}.txt`), shot.text);
    writeFileSync(join(dir, `${base}.png`), shot.png);
    if (expected) {
        const diff = diffImage(expected, shot.image);
        if (diff) writeFileSync(join(dir, `${base}.diff.png`), encodePng(diff));
    }
}

// --- Report ---

function escapeHtml(s: string): string {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function writeReport(results: ProgramResult[]): string {
    const rows: string[] = [];
    for (const result of results) {
        for (const shot of result.shots) {
            if (shot.status !== "changed" && shot.status !== "new") continue;
            const base = shotName(shot.seconds);
            const golden = `../screens/${encodeURIComponent(result.name)}/${base}`;
            const actual = `${encodeURIComponent(result.name)}/${base}`;
            const what =
                shot.status === "new"
                    ? "new"
                    : [shot.text ? "" : "text", shot.pixels ? "" : "pixels"].filter(Boolean).join(" + ");
            const textDiff =
                shot.status === "changed" && !shot.text
                    ? `<pre>${escapeHtml(unifiedDiff(readFileSync(join(GOLDEN, result.name, `${base}.txt`), "utf-8"), readFileSync(join(OUT, result.name, `${base}.txt`), "utf-8")))}</pre>`
                    : "";
            rows.push(`<section>
<h2>${escapeHtml(result.name)} — ${base} <small>${what}</small></h2>
<div class="row">
${shot.status === "changed" ? `<figure><img src="${golden}.png"><figcaption>golden</figcaption></figure>` : ""}
<figure><img src="${actual}.png"><figcaption>actual</figcaption></figure>
${shot.status === "changed" ? `<figure><img src="${actual}.diff.png"><figcaption>diff</figcaption></figure>` : ""}
</div>
${textDiff}
</section>`);
        }
    }
    const errors = results.filter((r) => r.status === "error");
    const html = `<!doctype html>
<meta charset="utf-8">
<title>rk86 screenshot changes</title>
<style>
body { background: #111; color: #ddd; font: 14px system-ui, sans-serif; margin: 16px; }
.row { display: flex; gap: 12px; flex-wrap: wrap; }
figure { margin: 0; }
img { image-rendering: pixelated; width: 468px; max-width: 100%; border: 1px solid #333; }
pre { background: #000; padding: 8px; overflow-x: auto; }
small { color: #f80; }
</style>
<h1>${rows.length} changed or new captures</h1>
${errors.map((e) => `<p>error: ${escapeHtml(e.name)}: ${escapeHtml(e.detail ?? "")}</p>`).join("\n")}
${rows.join("\n")}
`;
    mkdirSync(OUT, { recursive: true });
    const path = join(OUT, "index.html");
    writeFileSync(path, html);
    return path;
}

// Line diff good enough for 30-row screens: marks rows that differ.
function unifiedDiff(expected: string, actual: string): string {
    const a = expected.split("\n");
    const b = actual.split("\n");
    const out: string[] = [];
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        if (a[i] === b[i]) continue;
        if (a[i] !== undefined) out.push(`-${String(i).padStart(3)} ${a[i]}`);
        if (b[i] !== undefined) out.push(`+${String(i).padStart(3)} ${b[i]}`);
    }
    return out.join("\n");
}

// --- Main ---

async function runShards(names: string[], jobs: number, update: boolean): Promise<ProgramResult[]> {
    const shards: string[][] = Array.from({ length: jobs }, () => []);
    names.forEach((name, i) => shards[i % jobs].push(name));
    const runs = shards
        .filter((shard) => shard.length > 0)
        .map(
            (shard, index) =>
                new Promise<ProgramResult[]>((resolve, reject) => {
                    const resultFile = join(OUT, `.worker-${index}.json`);
                    const args = [import.meta.path, "--worker", resultFile, ...(update ? ["--update"] : []), ...shard];
                    const child = spawn(process.execPath, args, { stdio: ["ignore", "inherit", "inherit"] });
                    child.on("close", (code) => {
                        if (code !== 0) return reject(new Error(`worker exited with ${code}`));
                        resolve(JSON.parse(readFileSync(resultFile, "utf-8")));
                        rmSync(resultFile);
                    });
                }),
        );
    return (await Promise.all(runs)).flat();
}

async function main() {
    const args = process.argv.slice(2);
    const update = args.includes("--update");
    const workerIndex = args.indexOf("--worker");
    const workerResult = workerIndex >= 0 ? args[workerIndex + 1] : undefined;
    const jobsIndex = args.indexOf("--jobs");
    const jobs = jobsIndex >= 0 ? parseInt(args[jobsIndex + 1], 10) : Math.min(availableParallelism(), 8);
    const selected = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--jobs" && args[i - 1] !== "--worker");

    installCanvasShim();
    const scenarios = loadScenarios();
    const all = programNames();
    for (const name of [...selected, ...Object.keys(scenarios.programs)]) {
        if (!all.includes(name)) throw new Error(`unknown program ${name} (not in static/files/ or tools/screens/cards/)`);
    }
    const names = selected.length > 0 ? selected : all;

    if (workerResult) {
        const results = names.map((name) => processProgram(name, scenarios, update));
        writeFileSync(workerResult, JSON.stringify(results));
        return;
    }

    const started = performance.now();
    if (!update) rmSync(OUT, { recursive: true, force: true });
    mkdirSync(OUT, { recursive: true });
    const results =
        jobs > 1 && names.length > 1
            ? await runShards(names, jobs, update)
            : names.map((name) => processProgram(name, scenarios, update));
    results.sort((a, b) => a.name.localeCompare(b.name));
    if (update && selected.length === 0) {
        // Drop goldens of programs that no longer exist.
        for (const dir of existsSync(GOLDEN) ? readdirSync(GOLDEN) : []) {
            if (!all.includes(dir)) rmSync(join(GOLDEN, dir), { recursive: true, force: true });
        }
    }

    const count = (status: Status) => results.filter((r) => r.status === status).length;
    for (const r of results) {
        if (r.status === "ok" || r.status === "updated") continue;
        const shots = r.shots
            .filter((s) => s.status !== "ok")
            .map((s) => `${shotName(s.seconds)}:${s.status === "new" ? "new" : [s.text ? "" : "text", s.pixels ? "" : "pixels"].filter(Boolean).join("+")}`)
            .join(" ");
        console.log(`${r.status.padEnd(8)} ${r.name} ${r.detail ?? shots}`);
    }
    const seconds = ((performance.now() - started) / 1000).toFixed(1);
    console.log(
        `${results.length} programs in ${seconds}s: ${count("ok")} ok, ${count("updated")} updated, ` +
            `${count("changed")} changed, ${count("new")} new, ${count("skipped")} skipped, ${count("error")} errors`,
    );
    if (!update && (count("changed") > 0 || count("new") > 0 || count("error") > 0)) {
        console.log(`report: ${writeReport(results)}`);
        process.exitCode = 1;
    }
}

await main();
// Nothing the emulator core may have scheduled is needed after this.
process.exit(process.exitCode ?? 0);
