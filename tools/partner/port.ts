// Ports a Partner 01.01 program to the Radio-86RK. Games for the colour card
// are redrawn in the symbols of the RK font: the card's font in the program is
// dropped, and its place takes shim.asm with a table of symbols for every tile.
import { asm } from "asm8080";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { i8080_length } from "../../src/lib/core/i8080_disasm.ts";
import type { PartnerGame, Sound, Tiles } from "./games.ts";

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
    patches: Patch[];
    // Where the card's font was and the routines are now.
    shim?: [number, number];
    // Symbols for the tiles of both banks of the card, and for text.
    tables?: Uint8Array;
}

const SHIM = readFileSync(join(import.meta.dir, "shim.asm"), "utf-8");

// The columns left of the picture are blank.
const MARGIN = `        lxi h, PICTURE - INDENT
        mvi b, INDENT
margin: mvi m, 0
        inx h
        dcr b
        jnz margin`;

const SOUND = readFileSync(join(import.meta.dir, "sound.asm"), "utf-8");

// Half a period in CPU ticks for the 84 notes of the card, from C of the second
// octave: 65.4 Hz and twice as much every 12 notes. The DMA leaves the program 0.738
// of the time on the screen of these games, and never stopped the card's timer.
const CPU = 1_780_000 * 0.738;
const NOTES = Array.from({ length: 84 }, (_, i) => Math.round(CPU / 2 / (65.406 * 2 ** (i / 12))));

const MOV_M_A = 0x77;
const MVI_M = 0x36;
const RST_1 = 0xcf;
const RST_2 = 0xd7;
const FONT_SIZE = 0x1000;
const USES_CELL = [0x22, 0x2a, 0x32, 0x3a]; // SHLD, LHLD, STA, LDA

export const hex = (value: number, digits = 2): string => value.toString(16).toUpperCase().padStart(digits, "0");

// The RK symbol with the quarters that are mostly lit: a tile is 4x8 pixels, two
// planes of four bits by eight lines, a pixel is off when it is 7, the background. The right halves of
// all tiles come first.
export function quarters(font: Uint8Array, bank: number, code: number): number {
    const lit = [0, 0, 0, 0];
    for (let line = 0; line < 8; line++) {
        const at = bank * 0x400 + code * 8 + line;
        const right = font[at];
        const left = font[at + 0x800];
        [left >> 3, left, right >> 3, right].forEach((pixel, x) => {
            if ((pixel & 7) !== 7) lit[(line >> 2) * 2 + (x >> 1)]++;
        });
    }
    return [1, 2, 0x10, 4].reduce((symbol, bit, i) => (lit[i] >= 4 ? symbol | bit : symbol), 0);
}

const bytes_of = (text: string): number[] => text.split(" ").map((byte) => parseInt(byte, 16));

export function tile_table(font: Uint8Array, bank: number, tiles: Tiles = {}): Uint8Array {
    const table = new Uint8Array(256);
    for (let code = 0; code < 128; code++) table[code] = quarters(font, bank, code);
    for (const [from, symbols] of Object.entries(tiles)) {
        const first = parseInt(from, 16);
        bytes_of(symbols).forEach((symbol, i) => (table[first + i] = symbol));
    }
    return table;
}

// A byte of text in the Partner's second character set, which the RK doesn't have:
// letters in alphabetical order from 30 (capitals) and 50, lines and arrows. Bit 7
// belongs to the program.
const ALPHABET = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";
const KOI7 = "ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧ";
const DRAWN: Record<number, number> = {
    0x10: 0x2b, // corners
    0x11: 0x2b,
    0x12: 0x2b,
    0x13: 0x2b,
    0x14: 0x2d, // lines
    0x15: 0x49,
    0x1e: 0x21,
    0x23: 0x22,
    0x71: 0x65, // Ё
    0x72: 0x2e,
    0x73: 0x2d,
    0x76: 0x0e, // arrows
    0x77: 0x1d,
    0x78: 0x0b,
    0x79: 0x0f,
    0x7f: 0x20,
};

export function second_set(byte: number): number {
    const code = byte & 0x7f;
    const top = byte & 0x80;
    if (code in DRAWN) return top | DRAWN[code];
    if (code < 0x30 || code > 0x6f) return byte;
    const letter = ALPHABET[(code - 0x30) % 32];
    // The RK has no Ъ
    return top | (letter === "Ъ" ? 0x78 : 0x60 + KOI7.indexOf(letter));
}

// The words with the addresses of the labels go where no program is.
function assemble_at(
    origin: number,
    source: string,
    constants = "",
): { code: number[]; labels: Record<string, number> } {
    const names = [...source.matchAll(/^([a-z_0-9]+):/gm)].map((match) => match[1]);
    const table = names.map((name) => `        dw ${name}`).join("\n");
    const sections = asm(`${constants}        org ${origin}\n${source}\n        org 0c000h\n${table}\n`);
    const section = (start: number): number[] => [...sections.find((section) => section.start === start)!.data];
    const words = section(0xc000);
    const labels = Object.fromEntries(names.map((name, i) => [name, words[i * 2] | (words[i * 2 + 1] << 8)]));
    return { code: section(origin), labels };
}

function assemble(
    origin: number,
    pages: number,
    { extra, sound, shift = 0 }: NonNullable<PartnerGame["card"]>,
): { code: number[]; labels: Record<string, number> } {
    const { slice = 1, gap = 1, turns = 1 } = sound ?? {};
    const voices = `${SOUND}\nNOTES:  dw ${NOTES.join("\n        dw ")}\n`;
    const source = `${SHIM.replace("; MARGIN", shift ? MARGIN : "")}\n${sound ? voices : ""}\n${extra}\n`;
    const banks = `BANK0 equ ${pages}\nBANK1 equ ${pages + 1}\nPLAIN equ ${pages + 2}\nINDENT equ ${shift}\n`;
    const pace = `LENGTH equ ${slice}\nGAP equ ${gap}\nROTATE equ ${turns}\n`;
    return assemble_at(origin, source, banks + pace);
}

export function port(file: Uint8Array, game: PartnerGame): Port {
    const little = game.format === "bip";
    const word = (i: number): number => (little ? file[i] | (file[i + 1] << 8) : (file[i] << 8) | file[i + 1]);
    const start = word(0);
    const end = word(2);
    const header = little ? 6 : 4;
    const data = new Uint8Array(end - start + 1);
    data.set(file.subarray(header, header + data.length));

    const patches: Patch[] = [];
    const put = (address: number, now: number[], note: string): void => {
        const i = address - start;
        patches.push({ address, was: [...data.subarray(i, i + now.length)], now, note });
        data.set(now, i);
    };

    let labels: Record<string, number> = {};
    let shim: [number, number] | undefined;
    let tables: Uint8Array | undefined;
    if (game.card) {
        const { font, bank0, bank1 } = game.card;
        const at = font - start;
        const shapes = data.slice(at, at + FONT_SIZE);
        const page = ((game.card.tables ?? font) + 0xff) >> 8;
        const plain = new Uint8Array(256).map((_, code) => (code < 128 ? code : 0));
        tables = Uint8Array.from([...tile_table(shapes, 0, bank0), ...tile_table(shapes, 1, bank1), ...plain]);
        const origin = (page + 3) << 8;
        const assembled = assemble(origin, page, game.card);
        labels = assembled.labels;
        if (origin + assembled.code.length > font + FONT_SIZE)
            throw new Error(`${game.name}: no room for the routines`);
        data.fill(0, at, at + FONT_SIZE);
        data.set(tables, (page << 8) - start);
        data.set(assembled.code, origin - start);
        shim = [font, font + FONT_SIZE - 1];

        for (const address of game.card.draws ?? []) {
            const opcode = data[address - start];
            if (opcode === MOV_M_A) put(address, [RST_1], "вывод на экран");
            else if (opcode === MVI_M) put(address, [RST_2], "вывод на экран");
            else throw new Error(`${game.name} ${hex(address, 4)}: ${hex(opcode)} does not draw`);
        }

        const { code = [], from = 0, to = 0, by = 0 } = game.card.cells ?? {};
        for (const [first, last] of code) {
            for (let address = first; address <= last; address += i8080_length(data[address - start])) {
                const i = address - start;
                const cell = data[i + 1] | (data[i + 2] << 8);
                if (!USES_CELL.includes(data[i]) || cell < from || cell > to) continue;
                put(address + 1, [(cell + by) & 0xff, (cell + by) >> 8], "рабочая ячейка");
            }
        }
    }

    for (const [from, to] of game.text ?? []) {
        const now = [...data.subarray(from - start, to - start + 1)].map(second_set);
        put(from, now, "текст из второго набора символов");
    }

    // An attribute chooses the character set on the Partner, and the colour on the RK.
    for (const address of game.attributes ?? []) {
        const byte = data[address - start];
        if ((byte & 0xc0) !== 0x80) throw new Error(`${game.name} ${hex(address, 4)}: ${hex(byte)} is no attribute`);
        put(address, [byte & 0xf2], "атрибут без набора символов");
    }

    let appended: number[] = [];
    if (game.extra) {
        const assembled = assemble_at(end + 1, game.extra);
        labels = assembled.labels;
        appended = assembled.code;
    }

    if (game.code) {
        const { from, to, source, note } = game.code;
        const assembled = assemble_at(from, source);
        labels = assembled.labels;
        if (from + assembled.code.length > to + 1) throw new Error(`${game.name}: no room for the code`);
        put(from, assembled.code, note);
    }

    for (const { address, was, now, note } of game.manual) {
        const expected = bytes_of(was);
        const actual = [...data.subarray(address - start, address - start + expected.length)];
        const where = `${game.name} ${hex(address, 4)}`;
        if (actual.join() !== expected.join()) {
            throw new Error(`${where}: expected ${was}, found ${actual.map((byte) => hex(byte)).join(" ")}`);
        }
        const bytes = now.split(" ").flatMap((token) => {
            if (token in labels) return [labels[token] & 0xff, labels[token] >> 8];
            if (!/^[0-9A-F]{2}$/.test(token)) throw new Error(`${where}: no label ${token}`);
            return [parseInt(token, 16)];
        });
        if (bytes.length !== expected.length) {
            throw new Error(`${where}: ${expected.length} bytes became ${bytes.length}`);
        }
        put(address, bytes, note);
    }

    patches.sort((a, b) => a.address - b.address);
    const last = game.end ?? end;
    const kept = [...data.subarray(0, last - start + 1), ...appended];
    return { start, end: last + appended.length, data: Uint8Array.from(kept), patches, shim, tables };
}
