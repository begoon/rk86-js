// Plays polnoch.rk headless: bun games/polnoch/play.ts out.png "<seconds>:<keys>;..." t0,t1,... [columns]
// Keys: L R U D A (space), a phase holds them until the next one. LOG=1 prints every step.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { buildMachine, FILES } from "../../tools/screens/machine.ts";
import { installCanvasShim, ShimCanvas } from "../../tools/screens/canvas_shim.ts";
import { encodePng } from "../../tools/screens/png.ts";
import { CanvasRenderer } from "../../src/lib/web/renderer.ts";
import { parse_rk86_binary } from "../../src/lib/core/rk86_file_parser.ts";

// The workers of solve.ts use what the main process has built.
if (!process.env.NO_BUILD) await import("./build.ts");
installCanvasShim();
const dir = import.meta.dir;
if (!process.env.NO_BUILD) execSync(`${dir}/../../node_modules/.bin/asm8080 -l -o ${dir}/build ${dir}/build/polnoch.full.asm`, { stdio: ["ignore", "ignore", "inherit"] });
export const symbols: Record<string, number> = {};
for (const line of readFileSync(`${dir}/build/polnoch.full.sym`, "utf-8").split("\n")) {
    const m = line.match(/^(\S+)\s+([0-9A-F]{4})/);
    if (m) symbols[m[1].toUpperCase()] = parseInt(m[2], 16);
}
const CODES: Record<string, string> = { L: "ArrowLeft", R: "ArrowRight", U: "ArrowUp", D: "ArrowDown", A: "Space" };

export class Game {
    canvas = new ShimCanvas(0, 0);
    machine: any = buildMachine(this.canvas as any);
    renderer = new CanvasRenderer();
    held = "";
    steps = 0;
    stray = new Set<string>();
    gaps: number[] = [];
    onstep = () => {};
    private t0: number;
    constructor(room = 5, title = false) {
        const { machine } = this;
        machine.screen.color_mode = "mono";
        machine.memory.load_file(parse_rk86_binary("mon32.bin", [...readFileSync(`${FILES}/mon32.bin`)]));
        machine.runner.run_until(machine.runner.FREQ * 0.5);
        const file = parse_rk86_binary("polnoch.rk", [...readFileSync(`${dir}/polnoch.rk`)]);
        machine.memory.load_file(file);
        machine.memory.write_raw(symbols.ROOM, room);
        if (!title) machine.memory.write_raw(symbols.INTRO, 0);
        machine.cpu.jump(0);
        this.t0 = machine.runner.total_ticks;
        this.renderer.connect(machine);
        const { cpu, memory } = machine;
        const instruction = cpu.instruction.bind(cpu);
        const present = symbols.PRESENT, main = symbols.MAIN_LOOP;
        let last = 0;
        cpu.instruction = () => {
            if (cpu.pc === main) {
                this.steps++;
                for (const [address, value] of this.writes.splice(0)) memory.write_raw(address, value);
                for (let i = 0; i < 256; i++) this.vars[i] = memory.read_raw(symbols.VARS + i);
                last = machine.runner.total_ticks;
                this.onstep();
            } else if (cpu.pc === present) this.gaps.push(machine.runner.total_ticks - last);
            return instruction();
        };
        const write = memory.write.bind(memory);
        const end = symbols.PROGRAM_END;
        memory.write = (address: number, value: number) => {
            const ok = address < end || (address >= 0x5300 && address < 0x5320) || (address >= 0x5400 && address < 0x5ef8) ||
                (address >= 0x5f80 && address < 0x6af8) || (address >= 0x6b00 && address < 0x75f8) || address >= 0x8000;
            if (!ok && cpu.pc < 0x8000) this.stray.add(`${cpu.pc.toString(16)}->${address.toString(16)}`);
            return write(address, value);
        };
    }
    // Variables as they were between two steps: within a step the guard borrows
    // the hero's place.
    vars = new Uint8Array(256);
    private writes: [number, number][] = [];
    get(name: string) { return this.vars[symbols[name.toUpperCase()] - symbols.VARS]; }
    put(name: string, value: number, offset = 0) { this.writes.push([symbols[name.toUpperCase()] + offset, value]); }
    get time() { return (this.machine.runner.total_ticks - this.t0) / this.machine.runner.FREQ; }
    // The whole memory and the processor, to try many moves from one place.
    save() {
        const { cpu, memory } = this.machine;
        const registers = Object.entries(cpu).filter(([, v]) => typeof v === "number");
        return { buf: memory.buf.slice(), registers, regs: cpu.regs.slice() };
    }
    load(state: ReturnType<Game["save"]>) {
        const { cpu, memory } = this.machine;
        this.keys("");
        this.writes = [];
        for (let i = 0; i < 0x8000; i++) memory.buf[i] = state.buf[i];
        for (const [name, value] of state.registers) cpu[name] = value;
        cpu.regs = state.regs.slice();
    }
    keys(held: string) {
        for (const k of this.held) if (!held.includes(k)) this.machine.keyboard.onkeyup(CODES[k]);
        for (const k of held) if (!this.held.includes(k)) this.machine.keyboard.onkeydown(CODES[k]);
        this.held = held;
    }
    run(seconds: number) { this.machine.runner.run_until(this.machine.runner.total_ticks + seconds * this.machine.runner.FREQ); }
    shot() {
        this.renderer.update();
        return { w: this.canvas.width, h: this.canvas.height, d: (this.canvas as any).data.slice() };
    }
}

if (import.meta.main) {
    const [, , out, story, times, columnsArg] = process.argv;
    const game = new Game(+(process.env.ROOM ?? 6) - 1, !!process.env.TITLE);
    const { frames } = await import("./frames.ts");
    if (process.env.LOG) game.onstep = () => console.log(game.time.toFixed(2), "x", game.get("hero_x"), "y", game.get("hero_y"), "level", game.get("level"), frames[game.get("frame")]?.name, game.held);
    const events: { t: number; f: () => void }[] = [];
    let t = 0;
    for (const phase of story.split(";").filter(Boolean)) {
        const [seconds, held] = phase.split(":");
        events.push({ t, f: () => game.keys(held) });
        t += +seconds;
    }
    const shots: ReturnType<Game["shot"]>[] = [];
    for (const s of times.split(",")) events.push({ t: +s, f: () => shots.push(game.shot()) });
    for (const event of events.sort((a, b) => a.t - b.t)) {
        if (event.t > game.time) game.run(event.t - game.time);
        event.f();
    }
    const gaps = game.gaps.slice(2);
    console.log(`${game.steps} steps, ${(game.steps / game.time).toFixed(1)}/s; work ticks max ${Math.max(...gaps)}, mean ${Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length)}; code+data ${symbols.PROGRAM_END}; stray writes: ${[...game.stray].join(" ") || "none"}`);
    const columns = +(columnsArg ?? 3), W = shots[0].w, H = shots[0].h, rows = Math.ceil(shots.length / columns);
    const width = columns * (W + 6), height = rows * (H + 6), data = new Uint8ClampedArray(width * height * 4).fill(90);
    for (let i = 3; i < data.length; i += 4) data[i] = 255;
    shots.forEach((s, n) => {
        const ox = (n % columns) * (W + 6), oy = Math.floor(n / columns) * (H + 6);
        for (let y = 0; y < H; y++) for (let x = 0; x < W * 4; x++) if (x % 4 < 3) data[((oy + y) * width + ox) * 4 + x] = s.d[y * W * 4 + x];
    });
    writeFileSync(out, encodePng({ width, height, data }));
}
