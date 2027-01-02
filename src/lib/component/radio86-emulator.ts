// <radio86-emulator> web component
// Usage: <radio86-emulator monitor="mon32.bin" file="CHESS.GAM"></radio86-emulator>
// Default: 1:1 pixel scale. Use scale="auto" for browser-scaled rendering.

import { I8080 } from "../core/i8080.js";
import { programColorMode } from "../core/rk86_colors.js";
import { computerById, computerOfFile, RK86, type Computer } from "../core/rk86_computers.js";
import * as FileParser from "../core/rk86_file_parser.js";
import { rk86_font_image } from "../core/rk86_font.js";
import { Keyboard } from "../core/rk86_keyboard.js";
import { KeyboardInjector, monitor_go_sequence } from "../core/rk86_keyboard_injector.js";
import type { Machine, MachineBuilder } from "../core/rk86_machine.js";
import { Memory } from "../core/rk86_memory.js";
import { Runner } from "../core/rk86_runner.js";
import { Screen } from "../core/rk86_screen.js";
import { rk86_snapshot_restore } from "../core/rk86_snapshot.js";
import { CanvasRenderer, type LightPenCell } from "../web/renderer.js";
import { Tape } from "../web/tape.js";
import { EMBEDDED_MONITORS } from "./embedded_monitors.js";
import { follow_computer_font, install_computer } from "./install_computer.js";

class MinimalUI {
    canvas: HTMLCanvasElement;
    visualizer_visible = false;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
    }

    resize_canvas(width: number, height: number): void {
        this.canvas.width = width;
        this.canvas.height = height;
    }

    update_screen_geometry(_width: number, _height: number, _char_height: number): void {}
    update_video_memory_address(_address: number): void {}
    update_ruslat = (_value: number): void => {};
    update_activity_indicator = (_active: boolean): void => {};
    update_written_bytes = (_count: number): void => {};
    hightlight_written_bytes = (_on: boolean): void => {};
    on_visualizer_hit: ((opcode: number) => void) | undefined;
    on_pause_changed: ((value: boolean) => void) | undefined;
    start_update_perf = () => {};

    screenshot() {}
    memory_snapshot() {}
    emulator_snapshot() {}
}

class IO {
    input = (_port: number): number => 0;
    output = (_port: number, _w8: number): void => {};
    interrupt = (_iff: number): void => {};
}

async function fetchFile(base: string, name: string): Promise<number[] | undefined> {
    const url = name.startsWith("http") ? name : `${base}${name}`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return Array.from(new Uint8Array(await response.arrayBuffer()));
    } catch (error) {
        console.error(`radio86-emulator: failed to fetch ${url}:`, error);
    }
}

function decodeBase64(b64: string): number[] {
    const bin = atob(b64);
    const out = new Array<number>(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
}

async function loadMonitor(base: string, name: string): Promise<number[] | undefined> {
    const embedded = EMBEDDED_MONITORS[name];
    if (embedded) return decodeBase64(embedded);
    return fetchFile(base, name);
}

export interface Radio86Program {
    bytes: Uint8Array;
    filename: string;
    mode: "run" | "load";
}

export class Radio86Emulator extends HTMLElement {
    private machine?: Machine;
    private canvas?: HTMLCanvasElement;
    private display?: HTMLDivElement;
    private lightPenMarker?: HTMLDivElement;
    private lightPenHideTimer?: ReturnType<typeof setTimeout>;
    private bootPromise?: Promise<Machine | undefined>;
    private programRequest = 0;
    private lastProgram?: FileParser.RK86File;
    private injector?: KeyboardInjector;
    private _focusable = false;
    private releaseKeys = () => {
        if (!this.injector?.pending) this.machine?.keyboard.reset();
        this.clearLightPenMarker();
    };
    // Tab moves focus on and Escape (not an RK key) reaches the page, e.g.
    // to close a dialog; every other key stays in a focused emulator.
    private static passThrough = (code: string) => code === "Tab" || code === "Escape";
    private keydown = (event: KeyboardEvent) => {
        if (!this._focusable || !this.injector?.pending) this.machine?.keyboard.onkeydown(event.code);
        if (this._focusable && !Radio86Emulator.passThrough(event.code)) event.preventDefault();
    };
    private keyup = (event: KeyboardEvent) => {
        if (!this._focusable || !this.injector?.pending) this.machine?.keyboard.onkeyup(event.code);
        if (this._focusable && !Radio86Emulator.passThrough(event.code)) event.preventDefault();
    };

    static get observedAttributes() {
        return ["machine", "monitor", "file", "scale", "files-path", "focusable"];
    }

    connectedCallback() {
        this._focusable = this.hasAttribute("focusable");
        this.display = document.createElement("div");
        this.display.style.position = "relative";
        this.display.style.width = "fit-content";
        this.canvas = document.createElement("canvas");
        this.canvas.style.display = "block";
        this.canvas.addEventListener("mouseleave", this.clearLightPenMarker);
        this.lightPenMarker = document.createElement("div");
        this.lightPenMarker.className = "light-pen-marker";
        this.lightPenMarker.setAttribute("aria-hidden", "true");
        Object.assign(this.lightPenMarker.style, {
            position: "absolute",
            border: "2px solid red",
            boxSizing: "border-box",
            pointerEvents: "none",
            opacity: "0",
        });
        this.display.append(this.canvas, this.lightPenMarker);
        this.appendChild(this.display);
        if (this._focusable) {
            if (this.tabIndex < 0) this.tabIndex = 0;
            this.addEventListener("blur", this.releaseKeys);
            this.canvas.addEventListener("pointerdown", () => this.focus({ preventScroll: true }));
        }
        const target = this._focusable ? this : document;
        target.addEventListener("keydown", this.keydown as EventListener);
        target.addEventListener("keyup", this.keyup as EventListener);
        const file = this.getAttribute("file");
        this.bootPromise = this.boot(this.canvas, this.computerFor(file), file);
        void this.bootPromise.catch((error) => console.error("radio86-emulator:", error));
    }

    disconnectedCallback() {
        const target = this._focusable ? this : document;
        target.removeEventListener("keydown", this.keydown as EventListener);
        target.removeEventListener("keyup", this.keyup as EventListener);
        this.removeEventListener("blur", this.releaseKeys);
        this.stopMachine();
        this.bootPromise = undefined;
        this.lastProgram = undefined;
        this.display?.remove();
        this.display = undefined;
        this.canvas = undefined;
        this.lightPenMarker = undefined;
    }

    // The name of a program tells its computer (.rkm, .rka); for the others it is
    // the `machine` attribute, and the RK without one.
    private computerFor(filename?: string | null): Computer {
        const byName = filename ? computerOfFile(filename.split(/[?#]/)[0]) : undefined;
        if (byName) return byName;
        const id = this.getAttribute("machine");
        const computer = id ? computerById(id) : RK86;
        if (!computer) console.error(`radio86-emulator: unknown machine "${id}"`);
        return computer ?? RK86;
    }

    async loadProgram({ bytes, filename, mode }: Radio86Program): Promise<void> {
        const request = ++this.programRequest;
        let machine = await this.bootPromise;
        if (!machine || machine !== this.machine) throw new Error("Emulator is disconnected");
        if (request !== this.programRequest) return;

        const program = FileParser.parse_rk86_binary(filename, Array.from(bytes));
        if (program.size <= 0 || program.image.length !== program.size) throw new Error("Invalid program file");
        const computer = this.computerFor(filename);
        if (computer !== machine.memory.computer && this.canvas) {
            this.stopMachine();
            this.bootPromise = this.boot(this.canvas, computer);
            machine = await this.bootPromise;
            if (request !== this.programRequest) return;
            if (!machine || machine !== this.machine) throw new Error("Emulator is disconnected");
        }
        this.lastProgram = program;
        this.placeProgram(machine, program, mode);
    }

    get paused(): boolean {
        return this.machine?.runner.paused ?? false;
    }

    setPaused(paused: boolean): void {
        this.machine?.pause(paused);
    }

    reset(): void {
        ++this.programRequest;
        this.injector?.cancel();
        this.machine?.reset();
        this.setPaused(false);
    }

    async restartProgram(): Promise<void> {
        const program = this.lastProgram;
        const canvas = this.canvas;
        if (!program || !canvas) return;

        const request = ++this.programRequest;
        this.stopMachine();
        this.bootPromise = this.boot(canvas, this.computerFor(program.name));
        const machine = await this.bootPromise;
        if (request === this.programRequest && machine === this.machine && machine) {
            this.placeProgram(machine, program, "run");
        }
    }

    private stopMachine(): void {
        this.injector?.cancel();
        this.clearLightPenMarker();
        this.machine?.screen.stop();
        clearTimeout(this.machine?.runner.execute_timer);
        this.machine = undefined;
    }

    private clearLightPenMarker = () => {
        clearTimeout(this.lightPenHideTimer);
        if (this.lightPenMarker) {
            this.lightPenMarker.style.transition = "none";
            this.lightPenMarker.style.opacity = "0";
        }
    };

    private showLightPenMarker = ({ left, top, width, height }: LightPenCell) => {
        const marker = this.lightPenMarker;
        if (!marker || (this._focusable && this.ownerDocument.activeElement !== this)) return;
        clearTimeout(this.lightPenHideTimer);
        Object.assign(marker.style, {
            left: `${left}px`,
            top: `${top}px`,
            width: `${width}px`,
            height: `${height}px`,
            transition: "none",
            opacity: "1",
        });
        this.lightPenHideTimer = setTimeout(() => {
            marker.style.transition = "opacity 200ms ease-out";
            marker.style.opacity = "0";
        }, 1800);
    };

    private placeProgram(machine: Machine, program: FileParser.RK86File, mode: Radio86Program["mode"]): void {
        this.injector?.cancel();
        machine.screen.color_mode = programColorMode(program.name) ?? machine.memory.computer.color_mode;
        machine.memory.load_file(program);
        // Return to the monitor so Load can safely replace a running program.
        machine.reset();
        machine.pause(false);
        if (mode === "run") {
            // Give the monitor time to reach its prompt before entering G.
            this.injector?.inject([
                { keys: [], duration: 500, action: "pause" },
                ...monitor_go_sequence(program.entry),
            ]);
        }
    }

    private async boot(
        canvas: HTMLCanvasElement,
        computer: Computer,
        file?: string | null,
    ): Promise<Machine | undefined> {
        const monitor = this.getAttribute("monitor") || "mon32.bin";
        const scale = this.getAttribute("scale");
        const filesPath = this.getAttribute("files-path") || "files/";

        const keyboard = new Keyboard();
        const io = new IO();

        const machineBuilder: MachineBuilder = {
            font: rk86_font_image(),
            keyboard,
            io,
            log: (...args: unknown[]) => console.log(...args),
        };
        const machine = machineBuilder as Machine;
        this.machine = machine;

        machine.ui = new MinimalUI(canvas) as any;
        machine.memory = new Memory(machine);
        io.input = (port) => machine.memory.read(port | (port << 8));
        io.output = (port, w8) => machine.memory.write(port | (port << 8), w8);
        machine.cpu = new I8080(machine);
        machine.screen = new Screen(machine);
        machine.tape = new Tape(machine);
        machine.runner = new Runner(machine);
        const injector = new KeyboardInjector(keyboard, machine.runner);
        this.injector = injector;
        machine.reset = () => {
            machine.runner.reset();
        };
        machine.restart = () => {
            machine.memory.zero_ram();
            machine.reset();
        };
        machine.pause = (paused: boolean) => {
            machine.runner.paused = paused;
        };

        machine.memory.update_ruslat = machine.ui.update_ruslat;

        // Load monitor ROM (inlined for known names, fetched otherwise)
        // The other computers have one monitor, always inlined.
        follow_computer_font(machine);
        if (computer === RK86) {
            const monitorContent = await loadMonitor(filesPath, monitor);
            if (machine !== this.machine) return;
            if (!monitorContent) throw new Error("Failed to load monitor ROM");
            const monitorFile = FileParser.parse_rk86_binary(monitor, monitorContent);
            machine.memory.load_file(monitorFile);
        } else {
            install_computer(machine, computer);
        }

        // 1:1 pixel mapping unless scale="auto"
        if (scale !== "auto") {
            canvas.style.imageRendering = "pixelated";
        }

        let program: FileParser.RK86File | undefined;

        if (file) {
            const content = await fetchFile(filesPath, file);
            if (machine !== this.machine) return;
            if (content) {
                const { ok, json } = FileParser.parse(content);
                if (ok) {
                    rk86_snapshot_restore(json, machine, (commands) => injector.inject(commands));
                } else {
                    program = FileParser.parse_rk86_binary(file, content);
                    machine.screen.color_mode = programColorMode(program.name) ?? computer.color_mode;
                    machine.memory.load_file(program);
                    this.lastProgram = program;
                }
            }
        }

        machine.screen.start(new CanvasRenderer(this.showLightPenMarker));
        machine.runner.execute({ on_batch_complete: () => injector.tick() });

        if (program) {
            // Start it as the emulator does, with the monitor's G command:
            // a direct jump leaves the monitor mid-prompt with inconsistent
            // keyboard state, which breaks programs like ALIAZ1.
            injector.inject([
                { keys: [], duration: 500, action: "pause" },
                ...monitor_go_sequence(program.entry),
            ]);
        }

        this.dispatchEvent(new CustomEvent("ready", { detail: { machine } }));
        return machine;
    }
}

if (!customElements.get("radio86-emulator")) {
    customElements.define("radio86-emulator", Radio86Emulator);
}
