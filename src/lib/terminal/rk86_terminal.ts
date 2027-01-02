// Terminal-based RK86 emulator — renders the screen as Unicode text in a terminal.
// Usage: bun src/lib/rk86_terminal.ts [program.GAM]

import { asm, type Section } from "asm8080";
import { spawn } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { basename } from "node:path";
import pkg from "../../../packages/rk86/package.json";

const UPLOAD_SERVER = "https://rk86.vercel.app";
import {
    COLOR_MODES,
    attrToRgb,
    hasCellOffset,
    rgbToAnsiBaseFg,
    type ColorMode,
} from "../core/rk86_colors.js";
import { hex16 } from "../core/hex.js";
import { I8080 } from "../core/i8080.js";
import * as FileParser from "../core/rk86_file_parser.js";
import { screen_char } from "../core/rk86_charmap.js";
import { COMPUTERS, computerById, computerOfFile, RK86, type Computer } from "../core/rk86_computers.js";
import { rk86_font_image } from "../core/rk86_font.js";
import { Keyboard } from "../core/rk86_keyboard.js";
import type { Machine, MachineBuilder } from "../core/rk86_machine.js";
import { Memory } from "../core/rk86_memory.js";
import type { Renderer } from "../core/rk86_renderer_interface.js";
import { Runner } from "../core/rk86_runner.js";
import { Screen } from "../core/rk86_screen.js";
import { cell_glyph, cell_underlined, decode_screen, vg75_ends_screen } from "../core/rk86_screen_cells.js";
import { rk86_snapshot, rk86_snapshot_restore } from "../core/rk86_snapshot.js";
import { tape_file_problem } from "../core/rk86_tape_player.js";
import { Tape } from "../web/tape.js";
import { follow_computer_font, install_computer } from "../component/install_computer.js";
import { monitor_go_sequence } from "../core/rk86_keyboard_injector.js";
import { asm_error_text, asm_file_options } from "./asm_files.js";
import { asm_to_rk } from "./asm_rk.js";
import { setupTerminalDebug, terminalDebugWanted, type TerminalDebugOptions } from "./terminal_debug.js";

// --- Minimal UI stub for terminal ---

class TerminalUI {
    canvas = { getContext: () => null, width: 0, height: 0 };
    visualizer_visible = false;
    i8080disasm: unknown;
    visualizer: unknown;
    on_visualizer_hit: ((opcode: number) => void) | undefined;
    on_pause_changed: ((value: boolean) => void) | undefined;
    refreshDebugger: (() => void) | undefined;

    resize_canvas() {}
    update_screen_geometry() {}
    update_video_memory_address() {}
    update_ruslat = () => {};
    update_activity_indicator = () => {};
    update_written_bytes = () => {};
    hightlight_written_bytes = () => {};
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

// --- Terminal renderer ---

class TerminalRenderer implements Renderer {
    private machine!: Machine;
    loadInfo = "";
    private loadInfoPrinted = false;

    connect(machine: Machine): void {
        this.machine = machine;
    }

    update(): void {
        const { memory, screen } = this.machine;

        const dim = "\x1b[2m";
        const reset = "\x1b[0m";
        const w = screen.width;

        // Mirror the web renderer's i8275 logic (chip mode, FIFO, blink,
        // latch persistence, cell-offset). Color modes map RGB to the
        // nearest ANSI 30-37 base color. Blink phase comes from the
        // CPU-tick-driven screen.blink_off.
        const mode = screen.color_mode;

        let output = "\x1b[H"; // cursor home
        output += `${dim}┌${"─".repeat(w)}┐${reset}\n`;

        const transparent = screen.transparent_attr;
        const offset = hasCellOffset(mode) && !transparent;
        const blinkOff = screen.blink_off;
        const rows = decode_screen(this.machine);
        const char = screen_char(this.machine);

        for (let y = 0; y < screen.height; y++) {
            let line = `${dim}│${reset}`;
            const cells = rows[y];

            let prevAnsi = -1;
            let prevReverse = false;
            let prevUnderline = false;
            for (let x = 0; x < w; x++) {
                const cell = cells[x];
                const ch = cell.blink && blinkOff ? 0 : cell_glyph(cell);
                const glyph = char(ch);
                let colorAttrs = cell.attrs;
                if (offset && x + 1 < w) {
                    colorAttrs = cells[x + 1].attrs;
                }
                const ansi = rgbToAnsiBaseFg(attrToRgb(mode, colorAttrs));
                // R/U use the cell's own latched attrs (no offset).
                // FA cells suppress both — VSP blanks the cell and the
                // chip drops LTEN on it too.
                const reverse = !cell.isFA && (cell.attrs & 0x10) !== 0;
                const underline = cell_underlined(cell);
                if (ansi !== prevAnsi) {
                    line += `\x1b[${ansi}m`;
                    prevAnsi = ansi;
                }
                if (reverse !== prevReverse) {
                    line += reverse ? `\x1b[7m` : `\x1b[27m`;
                    prevReverse = reverse;
                }
                if (underline !== prevUnderline) {
                    line += underline ? `\x1b[4m` : `\x1b[24m`;
                    prevUnderline = underline;
                }
                if (x === screen.cursor_x && y === screen.cursor_y && !screen.display_off) {
                    // Cursor overlays its own underline; restore the
                    // FA-driven underline state right after.
                    line += `\x1b[4m${glyph}\x1b[24m`;
                    prevUnderline = false;
                } else {
                    line += glyph;
                }
            }
            line += `${reset}${dim}│${reset}`;
            output += line + "\n";
        }
        output += `${dim}└${"─".repeat(w)}┘${reset}\n`;

        if (this.loadInfo && !this.loadInfoPrinted && screen.video_memory_base > 0) {
            output += this.loadInfo + "\n";
            this.loadInfoPrinted = true;
        }

        process.stdout.write(output);
    }
}

// --- Headless renderer (no output) ---

class HeadlessRenderer implements Renderer {
    connect(_machine: Machine): void {}
    update(): void {}
}

// --- Keyboard input from terminal stdin ---

const KEY_MAP: Record<string, string> = {
    a: "KeyA",
    b: "KeyB",
    c: "KeyC",
    d: "KeyD",
    e: "KeyE",
    f: "KeyF",
    g: "KeyG",
    h: "KeyH",
    i: "KeyI",
    j: "KeyJ",
    k: "KeyK",
    l: "KeyL",
    m: "KeyM",
    n: "KeyN",
    o: "KeyO",
    p: "KeyP",
    q: "KeyQ",
    r: "KeyR",
    s: "KeyS",
    t: "KeyT",
    u: "KeyU",
    v: "KeyV",
    w: "KeyW",
    x: "KeyX",
    y: "KeyY",
    z: "KeyZ",
    "0": "Digit0",
    "1": "Digit1",
    "2": "Digit2",
    "3": "Digit3",
    "4": "Digit4",
    "5": "Digit5",
    "6": "Digit6",
    "7": "Digit7",
    "8": "Digit8",
    "9": "Digit9",
    "\r": "Enter",
    "\n": "Enter",
    "\t": "Tab",
    "\x7f": "Backspace",
    "\b": "Backspace",
    " ": "Space",
    ",": "Comma",
    ".": "Period",
    "/": "Slash",
    ";": "Semicolon",
    "-": "Minus",
    "[": "BracketLeft",
    "]": "BracketRight",
    "\\": "Backslash",
    "`": "Backquote",
    "'": "Quote",
    "\x1b[A": "ArrowUp",
    "\x1b[B": "ArrowDown",
    "\x1b[C": "ArrowRight",
    "\x1b[D": "ArrowLeft",
    "\x1bOP": "F1",
    "\x1bOQ": "F2",
    "\x1bOR": "F3",
    "\x1bOS": "F4",
    "\x1b[15~": "F5",
    "\x1b[17~": "F6",
    "\x1b[18~": "F7",
    "\x1b[19~": "F8",
    "\x1b[20~": "F9",
    "\x1b[21~": "F10",
};

function setupKeyboard(keyboard: Keyboard, onExit: () => void) {
    if (!process.stdin.isTTY) return;

    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding("utf8");

    process.stdin.on("data", (data: string) => {
        // Ctrl+C to exit
        if (data === "\x03") {
            onExit();
            process.stdout.write("\x1b[?25h"); // show cursor
            process.stdout.write("\x1b[2J\x1b[H"); // clear screen
            process.exit(0);
        }

        // Ctrl+letter (0x01..0x1A) → СС + KeyA..KeyZ. Terminals can't
        // report Shift/Ctrl press/release independently like a browser,
        // but raw stdin delivers Ctrl+X as the control byte X-0x40, so
        // we synthesize ControlLeft + KeyX. Codes already claimed by
        // the TTY (0x03 exit, 0x08 Backspace, 0x09 Tab, 0x0A/0x0D Enter)
        // fall through to KEY_MAP below.
        if (
            data.length === 1 &&
            data >= "\x01" &&
            data <= "\x1a" &&
            data !== "\x08" &&
            data !== "\x09" &&
            data !== "\x0a" &&
            data !== "\x0d"
        ) {
            const code = `Key${String.fromCharCode(data.charCodeAt(0) + 0x40)}`;
            keyboard.onkeydown("ControlLeft");
            keyboard.onkeydown(code);
            setTimeout(() => {
                keyboard.onkeyup(code);
                keyboard.onkeyup("ControlLeft");
            }, 50);
            return;
        }

        const code = KEY_MAP[data] || KEY_MAP[data.toLowerCase()];
        if (code) {
            // Check for uppercase → send shift
            if (data.length === 1 && data >= "A" && data <= "Z") {
                keyboard.onkeydown("ShiftLeft");
            }
            keyboard.onkeydown(code);
            setTimeout(() => {
                keyboard.onkeyup(code);
                if (data.length === 1 && data >= "A" && data <= "Z") {
                    keyboard.onkeyup("ShiftLeft");
                }
            }, 50);
        }
    });
}

// --- Embedded monitor ROM (mon32.bin, 2KB) ---

const MON32_B64 =
    "wzb4w2P+w5j7w7r8w0b8w7r8wwH+w6X8wyL5w3L+w3v6w3/6w7b6w0n7wxb7" +
    "w876w1L/w1b/PooyA4Axz3bNzvohAHYRX3YOAM3t+SHPdiIcdiFa/80i+c3O" +
    "+iH/dSIxdiEqHSIvdj7DMiZ2Mc92IWb/zSL5MgKAPTICoM3u+CFs+OUhM3Z+" +
    "/ljK0//+VcoA8PXNLPkqK3ZNRCopdusqJ3bx/kTKxfn+Q8rX+f5Gyu35/lPK" +
    "9Pn+VMr/+f5Nyib6/kfKP/r+ScqG+v5Pyi37/kzKCPr+Uspo+sMA8D4zvcrx" +
    "+OUhnv/NIvnhK8Pz+CEzdgYAzWP+/gjK3Pj+f8rc+MS5/Hf+Dcoa+f4uymz4" +
    "Bv8+Ur3Krvojw/P4eBcRM3YGAMl+p8jNufwjwyL5ISd2ES12DgDN7fkRNHbN" +
    "WvkiJ3YiKXbYPv8yLXbNWvkiKXbYzVr5Iit22MOu+iEAABoT/g3Kjvn+LMj+" +
    "IMpd+dYw+q76/gr6gvn+Efqu+v4X8q761gdPKSkpKdqu+gnDXfk3yXy6wH27" +
    "yc2k+c2Q+cKi+TMzySPJzXL+/gPAzc76w6765SFs/80i+eHJfsXNpfw+IM25" +
    "/MHJzXj7zbn5zZb5feYPysX5w8j5Cr7K5vnNePvNufkKzbr5A82W+cPX+XHN" +
    "mfnD7fl5vsx4+82W+cP0+X4CA82Z+cP/+c14+363+hX6/iDSF/o+Ls25/M2W" +
    "+X3mD8oI+sML+s14+825+eXN7vjh0jv65c1a+X3hdyPDJvrNkPnKWvrrIiN2" +
    "fjIldjb3PsMyMAAhov8iMQAxGHbB0eHx+SoWdsMmdj6QMgOgIgGgOgCgAgPN" +
    "mfnDbfoqAnbJ5SoAdn7hyTotdrfKkfp7Mi92zbb6zXj76814++vFzRb7YGnN" +
    "ePvRzZD5yOvNePs+P825/MNs+D7/zf/65Qnrzf364Qnr5c0K+z7/zf/64eUh" +
    "AcA2ACs2TTYdNpk2kyM2J35+5iDK4fohCOA2gC4ENtA2diw2IzZJLgg2pOHJ" +
    "PgjNmPtHPgjNmPtPyT4IzZj7d82Z+cMK+wEAAH6BT/XNkPnKn/nxeI5HzZn5" +
    "wxn7ebfKNfsyMHblzRb74c14++vNePvr5WBpzXj74cUBAADNRvwF4+PCTfsO" +
    "5s1G/M2Q++vNkPvrzYb7IQAAzZD7DubNRvzhzZD7w876xc2w+XzNpfx9zbr5" +
    "wclOzUb8zZn5w4b7TM1G/E3DRvzlxdVXPoAyCOAhAAA5MQAAIg12DgA6AoAP" +
    "Dw8P5gFf8XnmfwdPJgAlyjT88ToCgA8PDw/mAbvKv/uxTxU6L3bC3PvWEkfx" +
    "BcLd+xQ6AoAPDw8P5gFferfyC/x5/ubC//uvMi52wwn8/hnCt/s+/zIudhYJ" +
    "FcK3+yEE4DbQNnYjNiM2ST4nMgHAPuAyAcAuCDakKg12+ToudqnDofwqDXb5" +
    "zc76erfyrvrNpPnDnPvlxdX1PoAyCOAhAAA5MQAAFgjxeQdPPgGpMgKAOjB2" +
    "R/EFwmb8PgCpMgKAFTowdsJ6/NYOR/EFwnv8FBXCWPz5IQTgNtA2diM2IzZJ" +
    "PicyAcA+4DIBwC4INqTx0cHhyfUPDw8Pza788eYP/gr6t/zGB8YwT/XF1eXN" +
    "Af4hhf3lKgJ26yoAdjoEdj367vzKZf3ic/151iBPDfrp/MXNuf3Bw938rzIE" +
    "dsl55n9P/h/Ko/3+DMqy/f4NyvP9/grKR/3+CMrW/f4Yyrn9/hnK4v3+GsrF" +
    "/f4byp79/gfCOP0B8AV4+z3CKP148z3CLv0Nwif9yXHNuf16/gPAe/4IwM3i" +
    "/Xr+G8LF/eXVIcJ3ERB4AZ4HGncjEwt5sMJY/dHhyXn+WcLp/M2y/T4Cw+r8" +
    "edYgTw0+BPrq/MXNxf3Bw3f9IgB26yICdj6AMgHAfTIAwHwyAMDh0cHxyT4B" +
    "w+r8IfR/ESUJr3crG3uywqn9EQgDIcJ3yXsjHP5HwB4IAcD/CXr+GwFOAMLT" +
    "/RYCAbD4FAnJeysd/gjAHkcBQAAJev4DAbL/wvD9FhwBUAcVCcl9k9L5/SVv" +
    "HggBCAAJyToCgOaAyg7+OgV2t8DlKgl2zXL+vW/KKv4+ATILdiYVryIJduEy" +
    "BXbJJcIh/jzKIv48ylH+xQEDUM0n/cE6C3Ym4D0yC3bKTP4mQD7/wyL+OgKA" +
    "5oDKUf46BnYvMgZ2wxr+zQH+t8pj/q8yBXY6CXbJOgKA5oDCff4+/smvMgCA" +
    "MgKAOgZ25gH2BjIDgDoBgDzCl/49yeUuASYHfQ9vLzIAgDoBgC+3wrP+JfKc" +
    "/j7/4ckuIDoBgC+3yq/+LcK1/i4ILQfSw/58ZW/+Acr6/trz/gcHB8YgtP5f" +
    "wgb/PiDhyQkKDX8IGRgaDB8bAAECAwQFfCHq/sP+/nwh4v6Fb37+QOHY5W86" +
    "AoBn5kDCGv99/kD6P//mH+HJOgZ2t8oq/33+QPoq//Ygb3zmIMI//33+QPo7" +
    "/33uIOHJfeYvb33+QOHw5W/mD/4MffpQ/+4Q4ckqMXbJIjF2yR9yYWRpby04" +
    "NnJrAA0KLS0+AA0KGBgYGAANCiBQQy0NCiBITC0NCiBCQy0NCiBERS0NCiBT" +
    "UC0NCiBBRi0ZGRkZGRkACCAIACIWdvXhIh524SsiFHYhAAA5MR525dXFKhR2" +
    "Mc92zXj76yojds2Q+cJs+DoldnfDbPghc//NIvkhFHYGBl4jVsXl6814+83u" +
    "+NL2/81a+dHV63Irc+HBBSPC3v/J//8=";

function decodeMon32(): number[] {
    return Array.from(new Uint8Array(Uint8Array.from(atob(MON32_B64), (c) => c.charCodeAt(0))));
}

// --- File loading ---

async function fetchFile(name: string): Promise<number[]> {
    if (!existsSync(name)) {
        console.error(`файл не найден: ${name}`);
        process.exit(1);
    }
    const data = await readFile(name);
    return Array.from(data);
}

// Writes a recorded tape to the first free rk86-tape-N.bin in the current
// directory; existing files stay as they are.
function saveTape(bytes: Uint8Array): string {
    for (let i = 0; ; i++) {
        const name = `rk86-tape-${i}.bin`;
        try {
            writeFileSync(name, bytes, { flag: "wx" });
            return name;
        } catch (e) {
            if ((e as NodeJS.ErrnoException).code === "EEXIST") continue;
            console.error(`ошибка: лента не сохранена: ${(e as Error).message}`);
            return "-";
        }
    }
}

// --- Help and file listing ---

function printHelp() {
    console.log(`Эмулятор Радио-86РК (терминал)

Использование: bunx rk86 [опции] [файл]

Опции:
  -v                       версия
  -h                       справка
  -m <файл>                монитор (по умолчанию: встроенный mon32.bin)
  --machine <имя>          компьютер: rk86 (по умолчанию), mikrosha (Микроша),
                           apogey (Апогей БК-01); файлы .rkm и .rka сами
                           включают Микрошу и Апогей
  -p                       загрузить файл без запуска
  -g <адрес>               адрес запуска (несовместим с -p)
  -G <адрес>               запуск через команду G монитора (инъекция клавиш)
  --exit-halt              выход при выполнении HLT
  --exit-address [адрес]   выход при переходе на адрес (по умолчанию: 0xFFFE)
  --headless               без отображения экрана (для автотестов)
  --turbo                  выполнение без ограничения скорости (для автотестов)
  --timeout <сек>          выход по таймауту
  --memory <файл>          сохранить память в файл при выходе
  --memory-from <адрес>    начало области дампа памяти (по умолчанию: 0x0000)
  --memory-to <адрес>      конец области дампа памяти включительно (по умолчанию: 0xFFFF)
  --screen <файл>          сохранить экран 78x30 как текст при выходе
  --snapshot <файл>        сохранить снимок состояния (JSON) при выходе
  --break <адреса>         остановиться на адресах (через запятую; hex,
                           символы монитора putc/prompt_loop, метки .asm),
                           напечатать регистры и стек вызовов и выйти
  --watch <адреса>         то же при записи в эти адреса
  --trace <файл>           трасса: строка на каждую команду (адрес, байты,
                           команда, регистры)
  --trace-from <адрес>     начать трассу, когда PC впервые дойдёт до адреса
  --trace-limit <n>        не больше n строк трассы (по умолчанию 1000000)
  --input <seq>            инъекция клавиш (через запятую): KeyA,Digit1,Enter,...
                           токен *N задаёт паузу N мс (например *200)
  --tape <файл>            лента в магнитофоне (.rk, .gam, .pki, rk86-tape-N.bin):
                           играет, когда программа начнёт читать ленту
                           (запись на ленту сохраняется в rk86-tape-N.bin
                           в текущем каталоге)
  --color <0|1|2|3>        режим цвета: 0=ч/б (по умолчанию), 1=Толкалин,
                           2=Акименко, 3=Апогей (по умолчанию для Апогея)
  --online                 открыть в онлайн-эмуляторе rk86.ru (.asm собирается в .rk)

Примеры:
  bunx rk86                          запуск монитора
  bunx rk86 CHESS.GAM                загрузить и запустить файл
  bunx rk86 kolobok.rka              игра Апогея БК-01
  bunx rk86 --machine mikrosha       монитор Микроши
  bunx rk86 -p CHESS.GAM             загрузить файл (без запуска)
  bunx rk86 -m mon16.bin             запуск с другим монитором
  bunx rk86 --exit-halt prog.bin     выход при HLT
  bunx rk86 --exit-address prog.bin  выход при JMP FFFEh
  bunx rk86 --exit-halt prog.asm     собрать и запустить .asm файл
  bunx rk86 -g 0x100 prog.bin        запуск с адреса 100h
  bunx rk86 --tape prog.rk           лента для команды I монитора

Управление:
  Ctrl+C       выход
  Ctrl+<буква> СС + <буква> (например Ctrl+A = СС+A)`);
}

// --- Main ---

function flag(args: string[], name: string): boolean {
    const i = args.indexOf(name);
    if (i == -1) return false;
    args.splice(i, 1);
    return true;
}

function arg<T>(
    args: string[],
    name: string,
    defaultValue?: string,
    matcher?: RegExp,
    convertor?: (value: string) => T,
): string | T | undefined {
    const convert = (v: string) => (convertor ? convertor(v) : v);
    const i = args.indexOf(name);
    if (i == -1) return undefined;
    if (i + 1 >= args.length || (matcher && !matcher.test(args[i + 1]))) {
        args.splice(i, 1);
        return defaultValue ? convert(defaultValue) : defaultValue;
    }
    const value = args[i + 1];
    args.splice(i, 2);
    return convert(value);
}

// `--machine` names the computer; without it the program's name may tell.
function takeComputer(args: string[]): Computer | undefined {
    if (!args.includes("--machine")) return undefined;
    const name = arg(args, "--machine") as string | undefined;
    const computer = name === undefined ? undefined : computerById(name);
    if (!computer) {
        console.error(`ошибка: --machine: нужно одно из: ${COMPUTERS.map(({ id }) => id).join(", ")}`);
        process.exit(1);
    }
    return computer;
}

async function runOnline(file: string | undefined, computer: Computer | undefined): Promise<void> {
    if (!file) {
        console.error("--online требует имя файла");
        process.exit(1);
    }
    if (!existsSync(file)) {
        console.error(`файл не найден: ${file}`);
        process.exit(1);
    }
    let data: Uint8Array = await readFile(file);
    let name = basename(file);
    // The browser emulator has no assembler: assemble here and upload the
    // .rk tape image instead of the source text.
    if (FileParser.file_ext(name).toLowerCase() === "asm") {
        let assembled: ReturnType<typeof asm_to_rk>;
        try {
            assembled = asm_to_rk(new TextDecoder().decode(data), asm_file_options(file));
        } catch (e) {
            console.error(`ошибка: ${asm_error_text(file, e)}`);
            process.exit(1);
        }
        data = assembled.rk;
        name = name.replace(/\.asm$/i, "") + ".rk";
        console.log(`собран: ${file} -> ${name} (${hex16(assembled.start)}-${hex16(assembled.end)})`);
        if (assembled.entry !== assembled.start) {
            console.log(
                `предупреждение: код начинается с ${hex16(assembled.entry)}, ` +
                    `но эмулятор запустит программу с наименьшего адреса ${hex16(assembled.start)}`,
            );
        }
    }
    const binary = Buffer.from(data).toString("base64");

    const response = await fetch(`${UPLOAD_SERVER}/load`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ binary, name }),
    });
    if (!response.ok) {
        console.error(`ошибка загрузки: HTTP ${response.status}`);
        process.exit(1);
    }
    const { id } = (await response.json()) as { id: string };

    const fileUrl = `${UPLOAD_SERVER}/file/${encodeURIComponent(name)}?${id}`;
    const machine = computer ? `machine=${computer.id}&` : "";
    const url = `https://rk86.ru/index.html?${machine}run=${encodeURIComponent(fileUrl)}`;
    console.log(url);

    const opener =
        process.platform === "darwin" ? "open" : process.platform === "win32" ? "start" : "xdg-open";
    const openerArgs = process.platform === "win32" ? ["", url] : [url];
    spawn(opener, openerArgs, {
        detached: true,
        stdio: "ignore",
        shell: process.platform === "win32",
    }).unref();
}

async function main() {
    const args = process.argv.slice(2);

    if (flag(args, "-v") || flag(args, "--version")) {
        console.log(`rk86 ${pkg.version}`);
        process.exit(0);
    }

    if (flag(args, "-h") || flag(args, "--help")) {
        printHelp();
        process.exit(0);
    }

    const chosenComputer = takeComputer(args);

    if (flag(args, "--online")) {
        await runOnline(args[0], chosenComputer);
        process.exit(0);
    }

    const loadOnly = flag(args, "-p");
    const goAddr = arg(args, "-g", undefined, /^0x[0-9a-fA-F]+$/i, (v) => parseInt(v, 16)) as number | undefined;
    if (loadOnly && goAddr !== undefined) {
        console.error("ошибка: -p и -g несовместимы");
        process.exit(1);
    }
    const exitOnHalt = flag(args, "--exit-halt");
    const exitAddrValue = arg(args, "--exit-address", "0xFFFE", /^0x[0-9a-fA-F]+$/i, (v) => parseInt(v, 16)) as
        | number
        | undefined;
    const exitAddr = exitAddrValue !== undefined;
    const monitorFile_ = arg(args, "-m") as string | undefined;

    const headless = flag(args, "--headless");
    const turbo = flag(args, "--turbo");
    const timeoutSec = arg(args, "--timeout", undefined, /^\d+(\.\d+)?$/, parseFloat) as number | undefined;
    const memoryFile = arg(args, "--memory") as string | undefined;
    const addrRe = /^(0x)?[0-9a-fA-F]+$/i;
    const parseAddr = (v: string) => parseInt(v.toLowerCase().startsWith("0x") ? v.slice(2) : v, 16) & 0xffff;
    const memoryFrom = (arg(args, "--memory-from", undefined, addrRe, parseAddr) as number | undefined) ?? 0x0000;
    const memoryTo = (arg(args, "--memory-to", undefined, addrRe, parseAddr) as number | undefined) ?? 0xffff;
    const screenFile = arg(args, "--screen") as string | undefined;
    const snapshotFile = arg(args, "--snapshot") as string | undefined;
    const goViaMonitor = arg(args, "-G", undefined, addrRe, parseAddr) as number | undefined;
    const colorIdx = arg(args, "--color", "0", /^[0-3]$/, (v) => parseInt(v, 10)) as number | undefined;
    const chosenColor: ColorMode | undefined = colorIdx === undefined ? undefined : COLOR_MODES[colorIdx];
    const tapeWanted = args.includes("--tape");
    const tapeFile = arg(args, "--tape") as string | undefined;
    if (tapeWanted && tapeFile === undefined) {
        console.error("ошибка: --tape требует имя файла");
        process.exit(1);
    }
    let inputSeq = arg(args, "--input") as string | undefined;
    if (goViaMonitor !== undefined) {
        const hex = goViaMonitor.toString(16).toUpperCase();
        const keys = [...hex].map((c) => (c >= "0" && c <= "9" ? `Digit${c}` : `Key${c}`));
        const gSeq = ["KeyG", ...keys, "Enter"].join(",");
        inputSeq = inputSeq ? `${inputSeq},${gSeq}` : gSeq;
    }

    const debugOptions: TerminalDebugOptions = {
        breaks: arg(args, "--break") as string | undefined,
        watches: arg(args, "--watch") as string | undefined,
        trace: arg(args, "--trace") as string | undefined,
        traceFrom: arg(args, "--trace-from") as string | undefined,
        traceLimit: arg(args, "--trace-limit", undefined, /^\d+$/, (v) => parseInt(v, 10)) as number | undefined,
    };

    const programFile = args[0];
    const computer = chosenComputer ?? computerOfFile(programFile ?? "") ?? RK86;

    const keyboard = new Keyboard();
    const io = new IO();

    const machineBuilder: MachineBuilder = {
        font: rk86_font_image(),
        keyboard,
        io,
        log: (...args: unknown[]) => console.log(...args),
    };
    const machine = machineBuilder as Machine;

    machine.ui = new TerminalUI() as any;
    machine.memory = new Memory(machine);
    io.input = (port) => machine.memory.read(port | (port << 8));
    io.output = (port, w8) => machine.memory.write(port | (port << 8), w8);
    machine.cpu = new I8080(machine);
    machine.screen = new Screen(machine);
    machine.screen.color_mode = chosenColor ?? COLOR_MODES[0];
    const tape = new Tape(machine);
    machine.tape = tape;
    const savedTapes: string[] = [];
    tape.report = () => {};
    tape.save_file = (bytes) => {
        const name = saveTape(bytes);
        savedTapes.push(name);
        if (headless) console.log(`лента сохранена: ${name}`);
    };
    if (tapeFile !== undefined) {
        const content = await fetchFile(tapeFile);
        const problem = tape_file_problem(content);
        if (problem) {
            console.error(`ошибка: ${tapeFile}: ${problem}`);
            process.exit(1);
        }
        tape.insert(content);
    }
    machine.runner = new Runner(machine);

    machine.memory.update_ruslat = machine.ui.update_ruslat;

    // Load monitor ROM (external or embedded)
    follow_computer_font(machine);
    if (computer === RK86) {
        const monitorContent = monitorFile_ ? await fetchFile(monitorFile_) : decodeMon32();
        const monitorFile = FileParser.parse_rk86_binary(monitorFile_ || "mon32.bin", monitorContent);
        machine.memory.load_file(monitorFile);
    } else {
        install_computer(machine, computer, monitorFile_ ? await fetchFile(monitorFile_) : undefined);
    }

    // Load program if specified
    let entryPoint: number | undefined;
    let loadInfo = "";
    let fromSnapshot = false;
    if (programFile) {
        const ext = FileParser.file_ext(programFile).toLowerCase();
        if (ext === "asm") {
            // Assemble on the fly
            const source = (await readFile(programFile, "utf-8")) as string;
            const asmOptions = asm_file_options(programFile);
            debugOptions.asmSource = { name: programFile, text: source, options: asmOptions };
            let sections: Section[];
            try {
                sections = asm(source, asmOptions);
            } catch (e) {
                console.error(`ошибка: ${asm_error_text(programFile, e)}`);
                process.exit(1);
            }
            if (sections.length === 0) {
                console.error("ошибка: ассемблер не вернул секций");
                process.exit(1);
            }
            const lines: string[] = [];
            for (const section of sections) {
                const data = section.data as number[];
                for (let i = 0; i < data.length; i++) {
                    machine.memory.write_raw(section.start + i, data[i]);
                }
                const name = section.name ? ` [${section.name}]` : "";
                lines.push(`${hex16(section.start)}-${hex16(section.end)}${name} (${data.length} байт)`);
            }
            entryPoint = goAddr ?? sections[0].start;
            loadInfo = `собран: ${programFile}\n` + lines.join("\n") + `\nзапуск: G${hex16(entryPoint)}`;
        } else {
            const content = await fetchFile(programFile);
            const { ok, json } = FileParser.parse(content);
            if (ok) {
                rk86_snapshot_restore(json, machine);
                fromSnapshot = true;
                entryPoint = parseInt(json.cpu.pc);
                loadInfo = `загружен: ${programFile} (PC=${hex16(entryPoint)})`;
            } else {
                const file = FileParser.parse_rk86_binary(programFile, content);
                machine.memory.load_file(file);
                entryPoint = file.entry;
                loadInfo =
                    `загружен: ${programFile}` + ` (${hex16(file.start)}-${hex16(file.end)}, G${hex16(file.entry)})`;
            }
        }
        if (goAddr !== undefined) entryPoint = goAddr;
    }
    // The computer, also a snapshot's, has set its own.
    if (chosenColor) machine.screen.color_mode = chosenColor;

    // Setup terminal (skip in headless mode)
    if (!headless) {
        process.stdout.write("\x1b[?25l"); // hide cursor
        process.stdout.write("\x1b[2J"); // clear screen
        setupKeyboard(keyboard, () => tape.flush_if_idle(0));
    } else {
        process.on("SIGINT", () => doExit(null));
    }

    const renderer: Renderer = headless ? new HeadlessRenderer() : Object.assign(new TerminalRenderer(), { loadInfo });
    machine.screen.start(renderer);

    let exiting = false;
    const doExit = async (message: string | null) => {
        if (exiting) return;
        exiting = true;
        tape.flush_if_idle(0);
        if (screenFile) await writeFile(screenFile, dumpScreen(machine));
        if (memoryFile) await writeFile(memoryFile, new Uint8Array(machine.memory.buf.slice(memoryFrom, memoryTo + 1)));
        if (snapshotFile) await writeFile(snapshotFile, rk86_snapshot(machine, pkg.version));
        if (!headless) process.stdout.write("\x1b[?25h"); // show cursor
        if (message !== null && !headless) {
            console.log();
            console.log(message);
        }
        if (!headless) for (const name of savedTapes) console.log(`лента сохранена: ${name}`);
        process.exit(0);
    };

    const onTerminate =
        exitOnHalt || exitAddr
            ? () => {
                  if (!headless) renderer.update();
                  setTimeout(
                      () => doExit(`программа завершила работу на ${hex16(machine.cpu.pc)}`),
                      headless ? 0 : 1000,
                  );
              }
            : undefined;

    // Autorun loaded file after monitor initializes
    const armDelayMs = 500;
    // A snapshot goes on from where it was: a jump to its PC half a second later
    // would break the program, which is somewhere else by then.
    const autorun = entryPoint !== undefined && !loadOnly && (!fromSnapshot || goAddr !== undefined);
    // Other computers start programs with the monitor's G command, as the page does.
    const goByKeys = autorun && computer !== RK86 && !fromSnapshot;
    if (autorun && !goByKeys) {
        setTimeout(() => {
            machine.cpu.jump(entryPoint!);
        }, armDelayMs);
    }

    // Build a CPU-tick-scheduled key-event list so injection is deterministic
    // (independent of wall-clock jitter). Milliseconds map to ticks via
    // FREQ/1000, so existing --input timings remain intuitive.
    const tickEvents: { at_ticks: number; action: () => void }[] = [];
    if (inputSeq || goByKeys) {
        const keys = (inputSeq ?? "")
            .split(",")
            .map((s) => s.trim())
            .filter((s) => s.length > 0);
        if (goByKeys) keys.unshift(...monitor_go_sequence(entryPoint!).map((action) => action.keys as string));
        const TICKS_PER_MS = machine.runner.FREQ / 1000;
        const settleMs = armDelayMs + 1000;
        const keyDownMs = 50;
        const keyGapMs = 50;
        let t = settleMs * TICKS_PER_MS;
        for (const token of keys) {
            if (token.startsWith("*")) {
                const delayMs = parseInt(token.slice(1), 10);
                if (!Number.isFinite(delayMs) || delayMs < 0) {
                    console.error(`неверная задержка в --input: ${token}`);
                    process.exit(1);
                }
                t += delayMs * TICKS_PER_MS;
                continue;
            }
            const code = token;
            tickEvents.push({ at_ticks: t, action: () => keyboard.onkeydown(code) });
            t += keyDownMs * TICKS_PER_MS;
            tickEvents.push({ at_ticks: t, action: () => keyboard.onkeyup(code) });
            t += keyGapMs * TICKS_PER_MS;
        }
    }

    if (terminalDebugWanted(debugOptions)) {
        try {
            setupTerminalDebug(machine, debugOptions, (report) => {
                if (headless) {
                    console.log(report);
                    doExit(null);
                } else {
                    renderer.update();
                    doExit(report);
                }
            });
        } catch (e) {
            if (!headless) process.stdout.write("\x1b[?25h");
            console.error(`ошибка: ${(e as Error).message}`);
            process.exit(1);
        }
    }

    machine.runner.execute({
        terminate_address: exitAddr ? exitAddrValue : undefined,
        exit_on_halt: exitOnHalt,
        on_terminate: onTerminate,
        turbo,
        on_batch_complete: () => {
            const now = machine.runner.total_ticks;
            tape.flush_if_idle(machine.runner.FREQ);
            while (tickEvents.length > 0 && tickEvents[0].at_ticks <= now) {
                tickEvents.shift()!.action();
            }
        },
    });

    // Exit on timeout
    if (timeoutSec !== undefined) {
        setTimeout(() => doExit(`выход по таймауту ${timeoutSec}с`), timeoutSec * 1000);
    }
}

function dumpScreen(machine: Machine): string {
    const { memory, screen } = machine;
    const char = screen_char(machine);
    const lines: string[] = [];
    let addr = screen.video_memory_base;
    let frameStopped = false;
    for (let y = 0; y < screen.height; y++) {
        // i8275 visible field-attribute mode (per spec, common RK86 mode):
        //   $00-$7F normal char → glyph
        //   $80-$BF field attribute → blank cell, latches color (terminal
        //                             is monochrome so color is dropped)
        //   $C0-$EF char attribute → blank cell
        //   $F0-$FF special control → end of row / end of screen
        let line = "";
        let rowStopped = frameStopped;
        for (let x = 0; x < screen.width; x++) {
            const raw = memory.read_raw(addr++);
            if (rowStopped || raw >= 0xc0) {
                line += ".";
                if (raw >= 0xf0) {
                    rowStopped = true;
                    if (vg75_ends_screen(raw)) frameStopped = true;
                }
                continue;
            }
            if (raw >= 0x80) {
                line += ".";
                continue;
            }
            const byte = raw & 0x7f;
            if (byte === 0x00 || byte === 0x09 || byte === 0x0a || byte === 0x0d) {
                line += ".";
            } else {
                line += char(byte);
            }
        }
        lines.push(line);
    }
    return lines.join("\r\n") + "\r\n";
}

main();
