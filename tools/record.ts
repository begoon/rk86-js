// Records a demo video of a program, with sound and captions:
//
//   bun tools/record.ts <story.json> <out.mp4> [--font file.ttf]
//
// The story is played on the headless machine of tools/screens.ts, with the
// real monitor, and every frame is painted by the real CanvasRenderer.
// Time is counted in CPU ticks, so the video runs at the speed of the
// machine and the same story gives the same frames. Needs ffmpeg, and uv
// for the captions (tools/record/captions.py).
//
// The story: { "program": "tally.rk", "steps": [...] }, optionally with
// "monitor" and "color" as in tools/screens/scenarios.json. The steps:
//   ["caption", "text"]   shown under the screen from here on
//   ["type", "=B2*C2"]    Latin text, as typed on the RK keyboard
//   ["key", "Enter", 3]   a key by its code, or "Shift+KeyA"; 3 times
//   ["wait", 500]         milliseconds
// The program is started with the monitor's G command before the first step.

import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DEFAULT_COLOR_MODE, isColorMode, programColorMode } from "../src/lib/core/rk86_colors.js";
import * as FileParser from "../src/lib/core/rk86_file_parser.js";
import { monitor_go_sequence } from "../src/lib/core/rk86_keyboard_injector.js";
import { CanvasRenderer } from "../src/lib/web/renderer.js";
import { SpeakerSynth } from "../src/lib/web/speaker_synth.js";
import { installCanvasShim, ShimCanvas } from "./screens/canvas_shim.js";
import { InputDriver, SHOT_MARK } from "./screens/input.js";
import { buildMachine, FILES, loadProgram } from "./screens/machine.js";

type Step = ["caption", string] | ["type", string] | ["key", string, number?] | ["wait", number];

interface Story {
    program: string;
    monitor?: string;
    color?: string;
    steps: Step[];
}

const FPS = 25;
const SCALE = 2;
const CAPTION_HEIGHT = 56;
const SAMPLE_RATE = 48000;
const LAUNCH_AT_S = 1; // the monitor has initialised
const MAX_VIDEO_S = 600;

const PLAIN: Record<string, string> = {
    " ": "Space", ".": "Period", ",": "Comma", "-": "Minus", "/": "Slash", ":": "F6", ";": "Semicolon",
    "@": "F7", "[": "BracketLeft", "\\": "Backslash", "]": "BracketRight",
};
const SHIFTED: Record<string, string> = {
    "!": "Digit1", '"': "Digit2", "#": "Digit3", $: "Digit4", "%": "Digit5", "&": "Digit6", "'": "Digit7",
    "(": "Digit8", ")": "Digit9", "*": "F6", "+": "Semicolon", "<": "Comma", "=": "Minus", ">": "Period", "?": "Slash",
};

function keyFor(char: string): string {
    if (/[A-Z]/.test(char)) return `Key${char}`;
    if (/[0-9]/.test(char)) return `Digit${char}`;
    if (PLAIN[char]) return PLAIN[char];
    if (SHIFTED[char]) return `Shift+${SHIFTED[char]}`;
    throw new Error(`cannot type ${JSON.stringify(char)}`);
}

// The steps as InputDriver tokens; its shot mark changes the caption.
function tokensOf(steps: Step[]): { tokens: string[]; captions: string[] } {
    const tokens: string[] = [];
    const captions: string[] = [];
    for (const step of steps) {
        if (step[0] === "caption") {
            captions.push(step[1]);
            tokens.push(SHOT_MARK);
        } else if (step[0] === "type") tokens.push(...[...step[1]].map(keyFor));
        else if (step[0] === "key") tokens.push(...Array<string>(step[2] ?? 1).fill(step[1]));
        else if (step[0] === "wait") tokens.push(`*${step[1]}`);
        else throw new Error(`unknown step ${JSON.stringify(step)}`);
    }
    return { tokens, captions };
}

function run(command: string[]): void {
    const { exitCode } = Bun.spawnSync(command, { stdout: "inherit", stderr: "inherit" });
    if (exitCode !== 0) throw new Error(`${command[0]} exited with ${exitCode}`);
}

function drawCaptions(captions: string[], width: number, dir: string, font?: string): Uint8Array[] {
    if (captions.length === 0) return [];
    const job = join(dir, "captions.json");
    writeFileSync(job, JSON.stringify({ dir, width, height: CAPTION_HEIGHT, font, captions }));
    run(["uv", "run", "-q", "--no-project", "--with", "pillow", "python", join(import.meta.dir, "record/captions.py"), job]);
    return captions.map((_, n) => new Uint8Array(readFileSync(join(dir, `${n}.raw`))));
}

// Speaker edges, [tick, level, ...], as samples of the web emulator's synth.
function renderSound(edges: number[], start: number, seconds: number, cpuFreq: number): Float32Array {
    const synth = new SpeakerSynth({ sampleRate: SAMPLE_RATE, cpuFreq, leadS: 0 });
    const samples = new Float32Array(Math.ceil(seconds * SAMPLE_RATE));
    const block = SAMPLE_RATE / 100;
    synth.push([], start);
    for (let i = 0, e = 0; i < samples.length; i += block) {
        const until = start + ((i + block) / SAMPLE_RATE) * cpuFreq;
        const from = e;
        while (e < edges.length && edges[e] <= until) e += 2;
        synth.push(edges.slice(from, e), until);
        synth.render(samples.subarray(i, i + block));
    }
    return samples;
}

async function record(story: Story, out: string, dir: string, font?: string): Promise<void> {
    const { tokens, captions } = tokensOf(story.steps);
    installCanvasShim();
    const canvas = new ShimCanvas(0, 0);
    const machine = buildMachine(canvas);
    const { keyboard, memory, runner, screen } = machine;
    const color = story.color ?? programColorMode(story.program) ?? DEFAULT_COLOR_MODE;
    if (!isColorMode(color)) throw new Error(`unknown color mode ${color}`);
    screen.color_mode = color;
    screen.scale_x = screen.scale_y = SCALE;

    const monitor = story.monitor ?? "mon32.bin";
    memory.load_file(FileParser.parse_rk86_binary(monitor, [...readFileSync(join(FILES, monitor))]));
    runner.run_until(LAUNCH_AT_S * runner.FREQ);
    const entry = loadProgram(machine, story.program);
    const go = entry === undefined ? [] : monitor_go_sequence(entry).map((action) => action.keys as string);

    let caption = -1;
    const start = runner.total_ticks;
    const now = () => (runner.total_ticks - start) / runner.FREQ;
    const driver = new InputDriver(machine, [...go, ...tokens], () => {
        console.log(`${now().toFixed(1).padStart(6)}s  ${captions[++caption]}`);
    });
    const read = memory.read.bind(memory);
    memory.read = (address: number) => {
        const value = read(address);
        driver.observe(address, value);
        return value;
    };
    const edges: number[] = [];
    runner.sound = { out: (level, ticks) => edges.push(ticks, level) };

    const renderer = new CanvasRenderer();
    renderer.connect(machine);
    renderer.update();
    const { width, height } = canvas;
    const strips = drawCaptions(captions, width, dir, font);
    const total = height + (strips.length > 0 ? CAPTION_HEIGHT : 0);

    const silent = join(dir, "silent.mp4");
    const encoder = Bun.spawn(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${width}x${total}`,
            "-r", `${FPS}`, "-i", "-", "-c:v", "libx264rgb", "-qp", "0", "-preset", "ultrafast", silent],
        { stdin: "pipe", stderr: "inherit" },
    );
    let frames = 0;
    while (!driver.done) {
        if (frames > MAX_VIDEO_S * FPS) throw new Error(`the story is longer than ${MAX_VIDEO_S} s`);
        frames++;
        runner.run_until(start + (frames * runner.FREQ) / FPS, () => driver.step(runner.total_ticks, runner.FREQ / 1000));
        renderer.update();
        if (canvas.width !== width || canvas.height !== height) {
            throw new Error(`the screen changed from ${width}x${height} to ${canvas.width}x${canvas.height}`);
        }
        const frame = new Uint8Array(width * total * 4);
        frame.set(canvas.data);
        if (strips.length > 0) frame.set(strips[Math.max(caption, 0)], width * height * 4);
        encoder.stdin.write(frame);
        await encoder.stdin.flush();
    }
    encoder.stdin.end();
    if ((await encoder.exited) !== 0) throw new Error("ffmpeg could not encode the frames");
    keyboard.reset();

    const seconds = frames / FPS;
    const sound = join(dir, "sound.f32");
    writeFileSync(sound, new Uint8Array(renderSound(edges, start, seconds, runner.FREQ).buffer));
    run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-f", "f32le", "-ar", `${SAMPLE_RATE}`, "-ac", "1", "-i", sound,
        "-c:v", "libx264", "-crf", "16", "-preset", "veryslow", "-tune", "animation", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", "-shortest", out]);
    console.log(`${out}: ${seconds.toFixed(1)}s, ${width}x${total}, ${Math.round(Bun.file(out).size / 1024)} KB`);
}

const args = process.argv.slice(2);
const fontIndex = args.indexOf("--font");
const font = fontIndex >= 0 ? args.splice(fontIndex, 2)[1] : undefined;
if (args.length !== 2) {
    console.error("usage: bun tools/record.ts <story.json> <out.mp4> [--font file.ttf]");
    process.exit(2);
}
const dir = mkdtempSync(join(tmpdir(), "rk86-record-"));
try {
    await record(JSON.parse(readFileSync(args[0], "utf-8")), args[1], dir, font);
} finally {
    rmSync(dir, { recursive: true, force: true });
}
// Nothing the emulator core may have scheduled is needed after this.
process.exit(0);
