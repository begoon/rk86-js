import { ui } from "../../routes/state.svelte.js";
import { DEFAULT_COLOR_MODE, isColorMode, parseColorMode, programColorMode, type ColorMode } from "../core/rk86_colors.js";
import { computerById, computerOfFile, RK86, type Computer } from "../core/rk86_computers.js";
import { hex16 } from "../core/hex.js";
import { I8080 } from "../core/i8080.js";
import type { RK86File } from "../core/rk86_file_parser.js";
import * as FileParser from "../core/rk86_file_parser.js";
import { font_image_from_rom, rk86_font_image } from "../core/rk86_font.js";
import { Keyboard } from "../core/rk86_keyboard.js";
import type { SequenceAction } from "../core/rk86_keyboard_injector.js";
import { KeyboardInjector, monitor_go_sequence } from "../core/rk86_keyboard_injector.js";
import type { Machine, MachineBuilder } from "../core/rk86_machine.js";
import { Memory } from "../core/rk86_memory.js";
import { Runner } from "../core/rk86_runner.js";
import { Screen } from "../core/rk86_screen.js";
import { rk86_snapshot, rk86_snapshot_restore } from "../core/rk86_snapshot.js";
import { EMBEDDED_MONITORS } from "../component/embedded_monitors.js";
import { CanvasRenderer } from "./renderer.js";
import { saveAs } from "./saver.js";
import { Sound } from "./sound.js";
import { loadActiveProfile } from "./profile_store.js";
import { tape_file_problem } from "../core/rk86_tape_player.js";
import { Tape } from "./tape.js";
const elements = new Map();

// ---

class IO {
    input = (port: number): number => 0;
    output = (port: number, w8: number): void => {};
    interrupt = (iff: number): void => {};
}

export class UI {
    machine: Machine;
    canvas: HTMLCanvasElement;
    ips!: HTMLElement;
    tps!: HTMLElement;
    meta_press_count = 0;
    command_mode = false;
    screenshot_name = "rk86-screen";
    screenshot_count = 1;
    memory_snapshot_name = "rk86-memory";
    memory_snapshot_count = 1;
    i8080disasm: unknown;
    visualizer: unknown;
    visualizer_visible = false;
    on_visualizer_hit: ((opcode: number) => void) | undefined;
    on_pause_changed: ((value: boolean) => void) | undefined;
    refreshDebugger: (() => void) | undefined;
    openDebugger: (() => void) | undefined;
    // Opens the debugger panel (a breakpoint hit while it was closed).
    showDebugger: (() => void) | undefined;
    trapOnHalt = true;

    constructor(machine: Machine, canvas: HTMLCanvasElement) {
        this.machine = machine;
        this.canvas = canvas;

        if (!this.canvas || !this.canvas.getContext) {
            console.log("tag <canvas> is not supported in the browser");
            return;
        }
    }

    start_update_perf = () => setInterval(() => this.update_perf(), 2000);

    resize_canvas(width: number, height: number): void {
        this.canvas.width = width;
        this.canvas.height = height;
    }

    fullscreen() {
        this.canvas.requestFullscreen();
    }

    reset() {
        this.machine.keyboard.reset();
        this.machine.cpu.jump(this.machine.memory.profile.boot_address);
        console.log("%creset", "color: lightgreen; font-weight: bold");
    }

    restart() {
        this.machine.memory.zero_ram();
        this.reset();
    }

    update_ruslat = (value: number): void => {
        ui.rusLat = Boolean(value);
    };

    update_perf() {
        ui.ips = this.machine.runner.instructions_per_millisecond;
        ui.tps = this.machine.runner.ticks_per_millisecond;
    }

    update_video_memory_address(address: number): void {
        ui.videoMemoryBase = address;
    }

    update_screen_geometry(width: number, height: number, char_height: number): void {
        ui.screenWidth = width;
        ui.screenHeight = height;
        ui.screenCharHeight = char_height;
    }

    computer_snapshot_name = "rk86-snapshot";
    computer_snapshot_count = 1;

    emulator_snapshot() {
        const base = ui.selectedFileName ? `${ui.selectedFileName}-snapshot` : "rk86-snapshot";
        if (base !== this.computer_snapshot_name) {
            this.computer_snapshot_name = base;
            this.computer_snapshot_count = 1;
        }
        const json = rk86_snapshot(this.machine, "2.0.0");
        const filename = `${base}-${this.computer_snapshot_count}.json`;
        const blob = new Blob([json], { type: "application/json" });
        saveAs(blob, filename);
        this.computer_snapshot_count += 1;
    }

    screenshot() {
        const base = ui.selectedFileName || "rk86-screen";
        if (base !== this.screenshot_name) {
            this.screenshot_name = base;
            this.screenshot_count = 1;
        }
        const filename = `${base}-${this.screenshot_count}.png`;
        this.screenshot_count += 1;
        this.canvas.toBlob((blob: Blob | null) => blob && saveAs(blob, filename));
    }

    memory_snapshot() {
        const base = ui.selectedFileName ? `${ui.selectedFileName}-memory` : "rk86-memory";
        if (base !== this.memory_snapshot_name) {
            this.memory_snapshot_name = base;
            this.memory_snapshot_count = 1;
        }
        const snapshot = new Uint8Array(this.machine.memory.snapshot(0, 0x10000));
        const blob = new Blob([snapshot], { type: "application/octet-stream" });
        const filename = `${base}-${this.memory_snapshot_count}.bin`;
        saveAs(blob, filename);
        this.memory_snapshot_count += 1;
    }

    update_activity_indicator = (active: boolean): void => {
        ui.tapeActivityActive = active;
    };

    update_written_bytes = (count: number): void => {
        ui.tapeWrittenBytes = count;
    };

    hightlight_written_bytes = (on: boolean): void => {
        ui.tapeHighlight = on;
    };
}

function filenameURL(name: string): string {
    if (name.startsWith("http") || name.startsWith("$lib/") || name.startsWith("computers/")) return name;
    return "files/" + name;
}

const basename = (url: string): string => {
    const path = url.split("?")[0].split("#")[0];
    return path.split("/").at(-1) || url;
};

export interface DecodedDataURL {
    name: string;
    content: number[];
}

export function decode_data_url(url: string): DecodedDataURL | undefined {
    if (!url.startsWith("data:")) return undefined;
    const comma = url.indexOf(",");
    if (comma < 0) return undefined;
    const params = url.substring(5, comma).split(";");
    const payload = url.substring(comma + 1);
    if (!params.includes("base64")) {
        console.error(`встроенный data URL должен быть base64: ${params.join(";")}`);
        return undefined;
    }
    const nameParam = params.find((p) => p.startsWith("name="));
    const name = nameParam ? decodeURIComponent(nameParam.slice(5)) : "inline.bin";
    try {
        const normalized = decodeURIComponent(payload).replace(/-/g, "+").replace(/_/g, "/");
        const binary = atob(normalized);
        const bytes = new Array<number>(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        console.log(`декодирован встроенный data URL [${name}], длиной ${bytes.length} байт`);
        return { name, content: bytes };
    } catch (error) {
        console.error(`ошибка декодирования data URL: ${error}`);
        return undefined;
    }
}

// Задержки перед повторными попытками скачивания. Ошибки сети и HTTP 5xx
// повторяются, HTTP 4xx — нет (файла на сервере действительно нет).
const FETCH_RETRY_DELAYS_MS = [300, 1000];

class HttpStatusError extends Error {
    constructor(public status: number) {
        super(`ошибка HTTP: ${status}`);
    }
}

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

async function fetch_file(name: string): Promise<number[] | undefined> {
    const inline = decode_data_url(name);
    if (inline) return inline.content;
    // Мониторы встроены в бандл: эмулятор стартует без дополнительных
    // запросов, даже если соединение с сервером рвётся после загрузки страницы.
    const embedded = EMBEDDED_MONITORS[name];
    if (embedded) {
        const content = Array.from(atob(embedded), (char) => char.charCodeAt(0));
        console.log(`взят встроенный файл [${name}] длиной ${content.length} байт`);
        return content;
    }
    const url = filenameURL(name);
    console.log(`скачиваем файл [${url}]`);
    for (let attempt = 0; ; attempt++) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new HttpStatusError(response.status);
            const content = Array.from(new Uint8Array(await response.arrayBuffer()));
            console.log(`скачен файл [${basename(url)}] длиной ${content.length} байт`);
            return content;
        } catch (error) {
            const final = error instanceof HttpStatusError && error.status < 500;
            if (final || attempt >= FETCH_RETRY_DELAYS_MS.length) {
                console.error(`ошибка загрузки файла ${url}: ${error}`);
                return undefined;
            }
            const delay = FETCH_RETRY_DELAYS_MS[attempt];
            console.warn(`ошибка загрузки файла ${url}: ${error}, повтор через ${delay} мс`);
            await sleep(delay);
        }
    }
}

const KEY_CODES: Record<number, string> = {
    8: "Backspace",
    9: "Tab",
    13: "Enter",
    16: "ShiftRight",
    17: "ControlLeft",
    32: "Space",
    35: "F9",
    36: "F8",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    46: "Backquote",
    48: "Digit0",
    49: "Digit1",
    50: "Digit2",
    51: "Digit3",
    52: "Digit4",
    53: "Digit5",
    54: "Digit6",
    55: "Digit7",
    56: "Digit8",
    57: "Digit9",
    65: "KeyA",
    66: "KeyB",
    67: "KeyC",
    68: "KeyD",
    69: "KeyE",
    70: "KeyF",
    71: "KeyG",
    72: "KeyH",
    73: "KeyI",
    74: "KeyJ",
    75: "KeyK",
    76: "KeyL",
    77: "KeyM",
    78: "KeyN",
    79: "KeyO",
    80: "KeyP",
    81: "KeyQ",
    82: "KeyR",
    83: "KeyS",
    84: "KeyT",
    85: "KeyU",
    86: "KeyV",
    87: "KeyW",
    88: "KeyX",
    89: "KeyY",
    90: "KeyZ",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    121: "F10",
    186: "Semicolon",
    188: "Comma",
    189: "Minus",
    190: "Period",
    192: "Quote",
    191: "Slash",
    219: "BracketLeft",
    221: "BracketRight",
    226: "Backslash",
};

function translate_key(key: string | number): string {
    if (typeof key === "string") return key;
    return KEY_CODES[key];
}

async function load_catalog_file(name: string): Promise<RK86File | undefined> {
    const content = await fetch_file(name);
    if (!content) return undefined;
    console.log(`загрузка файла [${name}] из каталога размером ${content.length} байт`);
    const file = FileParser.parse_rk86_binary(name, content);
    console.log(
        `загружен файл двоичный РК86`,
        `[${file.name}]`,
        `c адреса ${hex16(file.start)} до ${hex16(file.end)},`,
        `запуск: G${hex16(file.entry)}`,
    );
    return file;
}

// The colour mode the user chose with the ЦВЕТ gauge. The choice is for the RK:
// other computers start in their own.
function storedColorMode({ memory }: Machine): ColorMode {
    if (memory.computer !== RK86) return memory.computer.color_mode;
    const stored = typeof localStorage !== "undefined" ? localStorage.getItem("rk86:color-mode") : null;
    return isColorMode(stored) ? stored : DEFAULT_COLOR_MODE;
}

function setColorMode(machine: Machine, mode: ColorMode): void {
    machine.screen.color_mode = mode;
    ui.colorMode = mode;
}

// The ROMs of the other computers are in static/computers/<id>/.
async function load_computer_rom(computer: Computer, name: string): Promise<number[] | undefined> {
    return fetch_file(`computers/${computer.id}/${name}`);
}

async function load_computer_monitor(computer: Computer): Promise<RK86File | undefined> {
    const image = await load_computer_rom(computer, "monitor.rom");
    if (!image) return undefined;
    const start = 0x10000 - image.length;
    return { name: `${computer.id}/monitor.rom`, size: image.length, start, end: 0xffff, entry: start, image };
}

const computerFonts = new Map<Computer, string>();

async function load_computer_font(computer: Computer): Promise<string | undefined> {
    if (computer === RK86) return rk86_font_image();
    const known = computerFonts.get(computer);
    if (known) return known;
    const rom = await load_computer_rom(computer, "font.rom");
    if (!rom) return undefined;
    const font = font_image_from_rom(rom);
    computerFonts.set(computer, font);
    return font;
}

// The computers this copy of the site can be.
export const isAvailable = (computer: Computer): boolean => import.meta.env.DEV || !computer.unpublished;

// Keeps the address of the page true after a switch, for a reload or a link. The
// program named there was for the other computer.
function updateComputerURL(computer: Computer): void {
    const url = new URL(window.location.href);
    for (const name of ["machine", "run", "file", "load", "handoff", "loadoff"]) url.searchParams.delete(name);
    if (computer !== RK86) url.searchParams.set("machine", computer.id);
    window.history.replaceState(window.history.state, "", url);
}

function parseAndPlaceFile(
    machine: Machine,
    simulate_keyboard: (commands: SequenceAction[]) => void,
    name: string,
    binary: number[],
): void {
    ui.selectedFile = undefined;
    ui.selectedFileName = "";
    // A program built for one colour mapping gets it; any other program gets
    // the user's own choice back.
    setColorMode(machine, programColorMode(name) ?? storedColorMode(machine));

    console.log(`размещаем файл [${name}] длиной ${binary.length} в память эмулятора`);
    const { ok, json } = FileParser.parse(binary);
    if (ok) {
        rk86_snapshot_restore(json, machine, simulate_keyboard);
        const pc = parseInt(json.cpu.pc);
        console.log(`образ [${name}] загружен, PC=${hex16(pc)}`);
        ui.selectedFileName = name;
        ui.selectedFileStart = 0;
        ui.selectedFileEnd = 0;
        ui.selectedFileSize = 0;
        ui.selectedFileEntry = pc;
        return;
    }
    try {
        const file = FileParser.parse_rk86_binary(name, binary);
        machine.memory.load_file(file);
        console.log(
            `загружен файл [${name}] ` +
                `c адреса ${hex16(file.start, "0x")} по ${hex16(file.end, "0x")}, ` +
                `запуск: G${file.entry.toString(16)}`,
        );
        ui.selectedFile = file;
        ui.selectedFileName = file.name;
        ui.selectedFileStart = file.start;
        ui.selectedFileEnd = file.end;
        ui.selectedFileSize = file.end - file.start + 1;
        ui.selectedFileEntry = file.entry;
    } catch (e) {
        console.error(e);
    }
    machine.ui.refreshDebugger?.();
}

export interface HostCallbacks {
    canvas: HTMLCanvasElement;
    onkeydown: (handler: (code: string) => void) => void;
    onkeyup: (handler: (code: string) => void) => void;
}

export async function main(host: HostCallbacks) {
    const { canvas } = host;
    const keyboard = new Keyboard();
    const io = new IO();

    const machineBuilder: MachineBuilder = {
        font: rk86_font_image(),
        keyboard,
        io,
        log: (...args: unknown[]) => console.log(...args),
    };
    const machine = machineBuilder as Machine;

    machine.ui = new UI(machine, canvas);
    machine.ui.canvas = canvas;

    const profile = loadActiveProfile();
    machine.memory = new Memory(machine, profile);
    ui.profileName = profile.name;
    machine.memory.on_profile_changed = (next) => (ui.profileName = next.name);
    io.input = (port) => machine.memory.read(port | (port << 8));
    io.output = (port, w8) => machine.memory.write(port | (port << 8), w8);
    console.log(`память инициализирована, профиль ${profile.name}`);

    machine.cpu = new I8080(machine);
    console.log("процессор инициализирован");

    machine.screen = new Screen(machine);
    {
        setColorMode(machine, storedColorMode(machine));

        const storedRender = (typeof localStorage !== "undefined" && localStorage.getItem("rk86:render-mode")) || "";
        if (storedRender === "vg75" || storedRender === "monitor") {
            machine.screen.set_render_mode(storedRender);
        }
        ui.renderMode = machine.screen.render_mode;

        machine.screen.tv_crop = typeof localStorage !== "undefined" && localStorage.getItem("rk86:tv-crop") === "1";
        ui.tvCrop = machine.screen.tv_crop;
    }
    console.log("экран инициализирован");

    const tape = new Tape(machine);
    machine.tape = tape;
    console.log("магнитофон инициализирован");

    machine.runner = new Runner(machine);
    machine.runner.sound_factory = () => new Sound();
    console.log("исполнитель инициализирован");

    machine.memory.update_ruslat = machine.ui.update_ruslat;

    const keyboard_injector = new KeyboardInjector(keyboard, machine.runner, translate_key);

    function simulate_keyboard(commands: SequenceAction[]): void {
        keyboard_injector.inject(commands);
    }

    async function loadAutoexecFile(name: string): Promise<void> {
        const inline = decode_data_url(name);
        if (inline) {
            parseAndPlaceFile(machine, simulate_keyboard, inline.name, inline.content);
            return;
        }
        const content = await fetch_file(name);
        if (!content) return;
        // For http(s) URLs, derive a clean filename (no query/hash) so the
        // parser's extension-based dispatch sees e.g. "CHESS.GAM" rather than
        // "CHESS.GAM?<id>" used by the online loader.
        const cleanName = name.startsWith("http") ? decodeURIComponent(basename(name)) : name;
        parseAndPlaceFile(machine, simulate_keyboard, cleanName, content);
    }

    machine.memory.on_computer_changed = (computer) => {
        ui.computerId = computer.id;
        setColorMode(machine, storedColorMode(machine));
        void load_computer_font(computer).then((font) => {
            if (font && machine.memory.computer === computer) machine.font = font;
        });
    };
    // `machine=` names the computer; without it the program in the URL may tell.
    const params = new URLSearchParams(window.location.search);
    const computerName = params.get("machine");
    const programURL = params.get("run") ?? params.get("file") ?? params.get("load") ?? "";
    const named = computerName ? computerById(computerName) : (computerOfFile(programURL.split(/[?#]/)[0]) ?? RK86);
    const computer = named && isAvailable(named) ? named : undefined;
    if (!computer) console.warn(`нет такого компьютера: ${computerName ?? named?.id}`);
    if (computer && computer !== RK86) machine.memory.set_computer(computer);

    const monitorName = (window.location.href.match(/monitor=([^&]+)/) || [, "mon32.bin"])[1];
    const load_monitor = (computer: Computer) =>
        computer === RK86 ? load_catalog_file(monitorName) : load_computer_monitor(computer);
    const monitor = await load_monitor(machine.memory.computer);
    if (!monitor) {
        alert(`ошибка загрузки монитора ${monitorName}`);
        return;
    }
    machine.memory.load_file(monitor);
    machine.cpu.jump(machine.memory.profile.boot_address);
    console.log(`монитор загружен в память: ${monitor.name}`);

    machine.screen.start(new CanvasRenderer());
    console.log("экран запущен");

    const url = window.location.search;

    let match;
    const auto_run = (match = url.match(/(file|run)=([^&]+)/)) ? decodeURIComponent(match[2]) : null;
    const auto_load = (match = url.match(/load=([^&]+)/)) ? decodeURIComponent(match[1]) : null;
    const handoff_id = (match = url.match(/handoff=([^&]+)/)) ? decodeURIComponent(match[1]) : null;
    const loadoff_id = (match = url.match(/loadoff=([^&]+)/)) ? decodeURIComponent(match[1]) : null;
    const hwid_match = url.match(/hwid=([01])/);
    if (hwid_match) machine.runner.hardware_id_enabled = hwid_match[1] === "1";

    // `handoff=<uuid>` / `loadoff=<uuid>` is a same-origin handoff from a
    // playground (asm8, rk86-cc, c8080, plm80): the playground writes `{ts, url}` JSON
    // to localStorage under `<prefix>-handoff:<uuid>` (url = data-URL carrying
    // the assembled .rk) to avoid URL-length limits, then opens us with the
    // id. `handoff` auto-runs; `loadoff` loads without running. We probe each
    // known prefix, read + delete the key, and return the stashed data-URL.
    function resolveHandoff(id: string): string | null {
        const prefixes = ["asm8-handoff:", "rk86cc-handoff:", "c8080-handoff:", "plm80-handoff:"];
        for (const prefix of prefixes) {
            const key = `${prefix}${id}`;
            try {
                const raw = localStorage.getItem(key);
                if (raw) {
                    localStorage.removeItem(key);
                    const payload = JSON.parse(raw);
                    if (typeof payload?.url === "string") return payload.url;
                }
            } catch {}
        }
        console.warn(`handoff ключ не найден или повреждён: ${id}`);
        return null;
    }

    const handoff_url = handoff_id ? resolveHandoff(handoff_id) : null;
    const loadoff_url = loadoff_id ? resolveHandoff(loadoff_id) : null;

    if (handoff_url) {
        console.log(`автозагрузка и запуск handoff ${handoff_id}`);
        await loadAutoexecFile(handoff_url);
    } else if (auto_run) {
        console.log(`автозагрузка и запуск файла ${auto_run}`);
        await loadAutoexecFile(auto_run);
    } else if (loadoff_url) {
        console.log(`автозагрузка handoff (без запуска) ${loadoff_id}`);
        await loadAutoexecFile(loadoff_url);
    } else if (auto_load) {
        console.log(`автозагрузка файла (без запуска) ${auto_load}`);
        await loadAutoexecFile(auto_load);
    }

    // `color=` sets the colour mode for the program in the URL, over its own
    // and the stored one. It is not stored.
    const color_param = (match = url.match(/[?&]color=([^&]+)/)) ? decodeURIComponent(match[1]) : null;
    if (color_param) {
        const mode = parseColorMode(color_param);
        if (mode) setColorMode(machine, mode);
        else console.warn(`неизвестная схема цвета: ${color_param}`);
    }

    machine.runner.execute({
        on_halt: () => {
            if (!machine.ui.trapOnHalt) return false;
            machine.log(`HLT @ ${machine.cpu.pc.toString(16).padStart(4, "0")} — открыт отладчик`);
            machine.pause(true);
            machine.ui.openDebugger?.();
            return true;
        },
        on_batch_complete: () => keyboard_injector.tick(),
    });

    if ((auto_run || handoff_url) && ui.selectedFile) {
        // Route through the monitor's G command (same path as the toolbar
        // "Run" button) instead of cpu.jump, so the monitor is at a clean
        // prompt and keyboard state is consistent — otherwise programs like
        // ALIAZ1 inherit stale state and misbehave.
        // The pause lets the monitor reach its prompt.
        simulate_keyboard([
            { keys: [], duration: 500, action: "pause" },
            ...monitor_go_sequence(ui.selectedFile.entry),
        ]);
    }

    function reset() {
        keyboard_injector.cancel();
        machine.keyboard.reset();
        machine.runner.reset_inte();
        machine.cpu.jump(machine.memory.profile.boot_address);
    }

    function restart() {
        machine.memory.zero_ram();
        reset();
        machine.ui.refreshDebugger?.();
    }

    function pause(value: boolean) {
        machine.runner.paused = value;
        machine.ui.on_pause_changed?.(value);
    }

    machine.reset = reset;
    machine.restart = restart;
    machine.pause = pause;

    // The last one asked for wins when the ROMs are still loading.
    let wantedComputer = machine.memory.computer;

    machine.useComputer = async (computer: Computer) => {
        wantedComputer = computer;
        if (computer === machine.memory.computer) return true;
        // Everything comes first: without its ROM the old computer stays.
        const [rom, font] = await Promise.all([load_monitor(computer), load_computer_font(computer)]);
        if (wantedComputer !== computer) return false;
        if (!rom || !font) {
            wantedComputer = machine.memory.computer;
            return false;
        }
        machine.stopTape();
        // The other computer's ROM may lie where this one has nothing.
        for (let address = 0; address < 0x10000; address++) machine.memory.write_raw(address, 0);
        machine.memory.set_computer(computer);
        if (computer === RK86) machine.memory.set_profile(loadActiveProfile());
        machine.memory.load_file(rom);
        ui.selectedFile = undefined;
        ui.selectedFileName = "";
        machine.restart();
        updateComputerURL(computer);
        console.log(`включён компьютер: ${computer.name}`);
        return true;
    };

    // The catalog is for the RK.
    machine.loadCatalogFile = async (name: string) => {
        const content = await fetch_file(name);
        if (!content) return;
        if (!(await machine.useComputer(RK86))) return;
        parseAndPlaceFile(machine, simulate_keyboard, name, content);
    };

    // Start execution at `address` via the monitor's G command instead of
    // jumping the CPU directly: a direct jump can leave the monitor mid-
    // prompt-loop with inconsistent keyboard state that the program then
    // inherits (broke programs like ALIAZ1).
    function runAtAddress(address: number) {
        simulate_keyboard(monitor_go_sequence(address));
    }

    machine.runLoadedFile = () => {
        if (!ui.selectedFile) return;
        runAtAddress(ui.selectedFile.entry);
    };

    machine.uploadFile = async (file: File) => {
        const data = await file.arrayBuffer();
        const binary = Array.from(new Uint8Array(data));
        console.log(`загружен внешний файл [${file.name}], размер ${binary.length} байт`);
        const computer = computerOfFile(file.name);
        if (computer && isAvailable(computer) && !(await machine.useComputer(computer))) return;
        parseAndPlaceFile(machine, simulate_keyboard, file.name, binary);
    };

    let tape_timer: ReturnType<typeof setInterval> | undefined;

    machine.stopTape = () => {
        clearInterval(tape_timer);
        tape.stop();
        ui.tapePlaying = false;
    };

    // Plays from the first byte at once; the program must be waiting for the
    // tape, or get there while the leader lasts (about 2 seconds).
    machine.playTape = async (file: File) => {
        const content = new Uint8Array(await file.arrayBuffer());
        machine.stopTape();
        const problem = tape_file_problem(content);
        if (problem) throw new Error(problem);
        const player = tape.play(content);
        console.log(`воспроизводим ленту [${file.name}], ${content.length} байт`);
        ui.tapePlaying = true;
        ui.tapePlayedBytes = 0;
        ui.tapePlayLength = player.length;
        tape_timer = setInterval(() => {
            const ticks = machine.runner.total_ticks;
            ui.tapePlayedBytes = player.played(ticks);
            if (player.ended(ticks)) machine.stopTape();
        }, 100);
    };

    function updateModifiers() {
        ui.modifierSS = (keyboard.modifiers & keyboard.layout.shift) === 0;
        ui.modifierUS = (keyboard.modifiers & keyboard.layout.ctrl) === 0;
    }

    host.onkeydown((code) => {
        keyboard.onkeydown(code);
        updateModifiers();
    });
    host.onkeyup((code) => {
        keyboard.onkeyup(code);
        updateModifiers();
    });

    // Bridge for the vendored classic assembler (static/i8080asm/index.html),
    // which runs in an iframe and reaches the live engine via `parent.rk86`.
    // `focusEmulator` defaults to focusing the canvas; the host page may
    // override it (e.g. to close the assembler dialog).
    const rk86bridge: Rk86Bridge = {
        writeRaw: (address, value) => machine.memory.write_raw(address & 0xffff, value & 0xff),
        runAt: (address) => runAtAddress(address & 0xffff),
        focusEmulator: () => machine.ui.canvas?.focus(),
    };
    (window as unknown as { rk86: Rk86Bridge }).rk86 = rk86bridge;

    machine.ui.start_update_perf();
    return machine;
}

export interface Rk86Bridge {
    writeRaw: (address: number, value: number) => void;
    runAt: (address: number) => void;
    focusEmulator: () => void;
}
