// Ports an Apogey BK-01 program to the Radio-86RK: moves the screen, the
// monitor's variables and the peripherals to their RK addresses, replaces the
// calls into the middle of the Apogey monitor, and sends the VI53 timer to the
// routines of shim.asm, which is appended to the program when it is needed.
import { asm } from "asm8080";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { i8080_length } from "../../src/lib/core/i8080_disasm.ts";
import type { ApogeyGame } from "./games.ts";

export interface Patch {
    address: number;
    was: number[];
    now: number[];
    note: string;
}

export interface Port {
    start: number;
    end: number;
    data: Uint8Array;
    // Address of the appended routines, when the program needs them.
    shim?: number;
    patches: Patch[];
}

const SHIM = readFileSync(join(import.meta.dir, "shim.asm"), "utf-8");

// The screen and the monitor's variables are this much lower on the RK.
const SCREEN_SHIFT = 0x6b00;
const SCREEN = 0xe1d0;
const SCREEN_END = SCREEN + 78 * 30;

// Apogey monitor addresses and the same code in the RK monitor.
const MONITOR: Record<number, number> = {
    0xf875: 0xf86c, // warm start
    0xf922: 0xf818, // print a string
    0xface: 0xf82d, // start the screen
    0xfcf9: 0xfcfc,
    0xfd21: 0xfd24,
    0xfe61: 0xf803, // wait for a key
    0xfe70: 0xf81b, // the key that is down
    0xffff: 0xfffd, // a RET
};
const BEEP = 0xfd24;
const DMA = [0xf004, 0xf005, 0xf006, 0xf008];

const LXI_SP = 0x31;
const STA = 0x32;
const JMP = 0xc3;
const RET = 0xc9;
const CALL = 0xcd;
const PCHL = 0xe9;

export const hex = (value: number, digits = 2): string => value.toString(16).toUpperCase().padStart(digits, "0");
const word = (value: number): number[] => [value & 0xff, value >> 8];

const is_branch = (opcode: number): boolean =>
    opcode === JMP || opcode === CALL || (opcode & 0xc7) === 0xc2 || (opcode & 0xc7) === 0xc4;

// ANI, XRI, ORI, OUT and IN take masks and port numbers, not addresses.
const takes_high_byte = (opcode: number): boolean => ![0xe6, 0xee, 0xf6, 0xd3, 0xdb].includes(opcode);

const monitor = (address: number): number =>
    MONITOR[address] ?? (address >= 0xfd45 && address < 0xfdff ? address + 2 : address);

// The part of the time the DMA leaves to the program on the monitor's screen.
const MONITOR_SHARE = 0.737;

function assemble(
    origin: number,
    { extra = "", share = MONITOR_SHARE }: ApogeyGame,
): { code: number[]; labels: Record<string, number> } {
    const constants = `SHARE equ ${Math.round(share * 256)}\nSLIDE equ ${Math.round(share * 16)}\n`;
    const source = `${constants}${SHIM}\n${extra}\n`;
    const names = [...source.matchAll(/^([a-z_0-9]+):/gm)].map((match) => match[1]);
    const table = names.map((name) => `        dw ${name}`).join("\n");
    const sections = asm(`        org ${origin}\n${source}\n        org 0\n${table}\n`);
    const section = (start: number): number[] => [...sections.find((section) => section.start === start)!.data];
    const words = section(0);
    const labels = Object.fromEntries(names.map((name, i) => [name, words[i * 2] | (words[i * 2 + 1] << 8)]));
    return { code: section(origin), labels };
}

export function port(file: Uint8Array, game: ApogeyGame): Port {
    if (file[0] === 0xe6) file = file.subarray(1);
    const start = (file[0] << 8) | file[1];
    const end = (file[2] << 8) | file[3];
    const data = Uint8Array.from(file.subarray(4, 4 + end - start + 1));
    const { code, labels } = assemble(end + 1, game);
    const { move, channel = 0, image = 0 } = game;

    const patches: Patch[] = [];
    const done = new Uint8Array(data.length);
    const put = (address: number, now: number[], note: string): void => {
        const i = address - start;
        patches.push({ address, was: [...data.subarray(i, i + now.length)], now, note });
        data.set(now, i);
        done.fill(1, i, i + now.length);
    };
    const word_at = (address: number): number => data[address - start] | (data[address - start + 1] << 8);
    const inside = (address: number): boolean => address >= start && address <= end;
    const moved = (address: number): number | undefined =>
        move && address >= move.from && address < move.from + move.size ? address - move.from + move.to : undefined;

    // Walk the code from the entry, so data that looks like an address stays as it is.
    const found = new Set<number>();
    const todo = [...(image ? [] : [start]), ...(game.entries ?? [])];
    while (todo.length) {
        let at = todo.pop()!;
        while (inside(at) && !found.has(at)) {
            found.add(at);
            const opcode = data[at - start];
            const target = word_at(at + 1) - image;
            if (is_branch(opcode) && inside(target)) todo.push(target);
            at += i8080_length(opcode);
            if (opcode === JMP || opcode === RET || opcode === PCHL) break;
        }
    }

    for (const { address, was, now, note } of game.manual ?? []) {
        const expected = was.split(" ");
        const actual = [...data.subarray(address - start)].slice(0, expected.length).map((byte) => hex(byte));
        const where = `${game.name} ${hex(address, 4)}`;
        if (actual.join(" ") !== was) throw new Error(`${where}: expected ${was}, found ${actual.join(" ")}`);
        const bytes = now
            .split(" ")
            .flatMap((token) => (token in labels ? word(labels[token]) : [parseInt(token, 16)]));
        if (bytes.length !== expected.length) {
            throw new Error(`${where}: ${expected.length} bytes became ${bytes.length}`);
        }
        put(address, bytes, note);
    }

    for (const entry of game.words ?? []) {
        const [from, to] = typeof entry === "number" ? [entry, entry] : entry;
        for (let at = from; at <= to; at += 2) {
            const value = word_at(at);
            const target = moved(value);
            if (target === undefined && (value < SCREEN || value >= SCREEN_END)) {
                throw new Error(`${game.name} ${hex(at, 4)}: ${hex(value, 4)} is not a screen address`);
            }
            put(at, word(target ?? value - SCREEN_SHIFT), "адрес экрана в данных");
        }
    }

    const keep = new Set(game.keep ?? []);
    for (const at of [...found].sort((a, b) => a - b)) {
        if (done[at - start] || keep.has(at)) continue;
        const opcode = data[at - start];
        const length = i8080_length(opcode);
        const value = word_at(at + 1);
        const target = moved(value);
        const replace = (address: number, note: string): void => put(at, [opcode, ...word(address)], note);

        if (opcode === STA && value >= 0xec00 && value <= 0xec02) {
            if (value - 0xec00 === channel) put(at, [CALL, ...word(labels.count)], "счётчик таймера");
            else put(at, [0, 0, 0], "другие каналы таймера");
        } else if (opcode === STA && value === 0xec03) {
            put(at, [CALL, ...word(labels.silence)], "режим таймера");
        } else if (is_branch(opcode)) {
            if (value === BEEP) replace(labels.beep, "гудок");
            else if (target !== undefined) replace(target, "буфер в ОЗУ РК");
            else if (monitor(value) !== value) replace(monitor(value), "МОНИТОР");
        } else if (length === 3) {
            if (value === 0xef00 || value === 0xef01) replace(value - 0x2f00, "ВГ75");
            else if (DMA.includes(value)) replace(value - 0x1000, "ВТ57");
            else if (value >= 0xed00 && value <= 0xed03) replace(value - 0x6d00, "клавиатура");
            else if (value >= 0xee00 && value <= 0xee03) replace(value - 0x4e00, "второй ВВ55");
            else if (value >= 0xec00 && value <= 0xec03) replace(labels.timer, "таймер");
            else if (target !== undefined) replace(target, "буфер в ОЗУ РК");
            else if (value >= 0xe000 && value < 0xec00) {
                const note = opcode === LXI_SP ? "стек" : value < SCREEN ? "ячейка МОНИТОРа" : "экран";
                replace(value - SCREEN_SHIFT, note);
            }
        } else if (length === 2 && takes_high_byte(opcode)) {
            const high = data[at - start + 1];
            if (high >= 0xe1 && high <= 0xeb) put(at, [opcode, high - 0x6b], "старший байт адреса экрана");
        }
    }

    patches.sort((a, b) => a.address - b.address);
    const shim = end + 1;
    const calls_shim = ({ now }: Patch): boolean =>
        now.some((_, i) => {
            const address = now[i + 1] | (now[i + 2] << 8);
            return i8080_length(now[i]) === 3 && address >= shim && address < shim + code.length;
        });
    if (!patches.some(calls_shim)) return { start, end, data, patches };
    return { start, end: end + code.length, data: Uint8Array.from([...data, ...code]), shim, patches };
}
