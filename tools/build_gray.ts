// Builds static/files/gray.rk from static/asm/examples/gray.asm:
//
//   bun tools/build_gray.ts
//
// First it writes the tables into the source, between the «gray-data»
// marks: which character shows which pair of grey levels, the surface of the
// Moon, the longitude and light of every cell of its disc.
//
// The mode is by Shaos (nedopc.org, t=22389): five-line character rows, each
// half of a cell has 3x5 dots, so 16 levels, 128x50 points.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { rk86_font_image } from "../src/lib/core/rk86_font.ts";
import { asm_to_rk } from "../src/lib/terminal/asm_rk.ts";
import { ShimImage } from "./screens/canvas_shim.ts";

const LINES = 5;
const ROWS = 48; // height of the Moon, character rows
const WIDTH = 44; // its width, cells
const MARGIN = 5; // empty rows above the picture
const SCREEN = 78;
const CELL_X = 6;
const CELL_Y = 5;
const RADIUS = (ROWS * CELL_Y) / 2;
const ALBEDO = [0.3, 0.52, 0.76, 1];
const PROGRAM_END = 0x2500; // gen_a in gray.asm
const MOON_CELL = 13; // moon_cell in gray.asm

type Glyph = { code: number; left: number; right: number };

function glyphs(): Glyph[] {
    const font = new ShimImage();
    font.src = rk86_font_image();
    const lit = (x: number, y: number) => font.data[(y * font.width + x) * 4] > 127;
    const found = new Map<number, Glyph>();
    for (let code = 0; code < 0x7f; code++) {
        let [left, right] = [0, 0];
        for (let y = 0; y < LINES; y++)
            for (let x = 0; x < 3; x++) {
                if (lit(2 + x, code * 8 + y)) left++;
                if (lit(5 + x, code * 8 + y)) right++;
            }
        found.set(left * 16 + right, { code, left, right });
    }
    return [...found.values()];
}

const GLYPHS = glyphs();

// Characters for one pair of levels in neighbouring cells. Few pairs exist, so
// each cell passes its error on to the next one.
function dither(left: number, right: number, cells: number): number[] {
    let [errorLeft, errorRight] = [0, 0];
    return Array.from({ length: cells }, () => {
        const [wantLeft, wantRight] = [left + errorLeft, right + errorRight];
        const cost = (g: Glyph) => {
            const [a, b] = [g.left - wantLeft, g.right - wantRight];
            return a * a + b * b + 2 * (a + b) ** 2;
        };
        const best = GLYPHS.reduce((a, b) => (cost(b) < cost(a) ? b : a));
        errorLeft = wantLeft - best.left;
        errorRight = wantRight - best.right;
        return best.code;
    });
}

// Four pages: even row (even cell, odd cell), odd row (even, odd). In a page
// the index is light * 16 + left albedo * 4 + right albedo.
function moonChars(): number[] {
    const pages = [0, 1, 2, 3].map(() => new Array<number>(256).fill(0));
    const order = [0, 3, 2, 1]; // diagonal neighbours first
    for (let index = 0; index < 256; index++) {
        const light = index >> 4;
        const codes = dither(light * ALBEDO[(index >> 2) & 3], light * ALBEDO[index & 3], 4);
        codes.forEach((code, k) => (pages[order[k]][index] = code));
    }
    return pages.flat();
}

// 128 steps of dark-light-dark for even cells, the same for odd ones.
function palette(): number[] {
    const steps = Array.from({ length: 128 }, (_, k) => {
        const level = 7.5 - 7.5 * Math.cos((k / 128) * 2 * Math.PI);
        return dither(level, level, 2);
    });
    return [...steps.map((s) => s[0]), ...steps.map((s) => s[1])];
}

let seed = 1969;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

type Vector = [number, number, number];
const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function randomDirection(): Vector {
    const z = random() * 1.8 - 0.9;
    const angle = random() * 2 * Math.PI;
    const r = Math.sqrt(1 - z * z);
    return [r * Math.cos(angle), z, r * Math.sin(angle)];
}

// The surface is invented: dark seas, then craters with a dark floor and a
// bright rim, a few of them with rays.
function surface(): number[] {
    const seas = Array.from({ length: 15 }, () => ({ at: randomDirection(), size: 0.2 + random() * 0.33 }));
    const craters = Array.from({ length: 75 }, () => ({
        at: randomDirection(),
        size: 0.06 + 0.17 * random() ** 3,
        phase: random() * 6,
    }));
    craters.sort((a, b) => b.size - a.size);
    const bytes: number[] = [];
    for (let row = 0; row < ROWS; row++) {
        const y = ((row + 0.5) * 2) / ROWS - 1;
        const r = Math.sqrt(1 - y * y);
        const texels = Array.from({ length: 256 }, (_, u) => {
            const angle = (u / 256) * 2 * Math.PI;
            const point: Vector = [r * Math.cos(angle), y, r * Math.sin(angle)];
            let value = 2.1;
            for (const { at, size } of seas) {
                const wobble = 0.05 * Math.sin(angle * 9 + y * 7) + 0.04 * Math.sin(angle * 5 - y * 15);
                if (Math.acos(Math.min(1, dot(point, at))) < size + wobble) value = 0.9;
            }
            craters.forEach(({ at, size, phase }, index) => {
                const distance = Math.acos(Math.min(1, dot(point, at))) / size;
                if (distance < 0.62) value = index % 3 ? 0.4 : 1.2;
                else if (distance < 1.1) value = 3;
                else if (index < 4 && distance < 3.2) {
                    const around = Math.atan2(point[1] - at[1], angle - Math.atan2(at[2], at[0]));
                    if (Math.sin(around * 7 + phase) > 0.75) value = 2.9;
                }
            });
            return Math.max(0, Math.min(3, Math.floor(value + random() * 0.45)));
        });
        for (let u = 0; u < 256; u += 4)
            bytes.push((texels[u] << 6) | (texels[u + 1] << 4) | (texels[u + 2] << 2) | texels[u + 3]);
    }
    return bytes;
}

// For every row: where to enter the unrolled loop and where its cells go;
// for every cell: longitude, light * 16.
function disc(): { rows: string[]; cells: number[]; widths: number[] } {
    const length = Math.hypot(0.62, 0.38, 0.69);
    const sun: Vector = [-0.62 / length, -0.38 / length, 0.69 / length];
    const [rows, cells, widths]: [string[], number[], number[]] = [[], [], []];
    for (let row = 0; row < ROWS; row++) {
        const y = (row + 0.5) * CELL_Y - RADIUS;
        const radius = Math.sqrt(RADIUS * RADIUS - y * y);
        // a multiple of 4, so the order of the dither never changes
        const count = Math.min(WIDTH, Math.ceil((2 * radius) / CELL_X / 4) * 4);
        widths.push(count);
        const offset = (MARGIN + 1 + row) * SCREEN + SCREEN / 2 - count / 2;
        rows.push(`${row & 1 ? "gen_b" : "gen_a"}+${(WIDTH - count) * MOON_CELL},${offset}`);
        for (let i = 0; i < count; i++) {
            const x = (i + 0.5 - count / 2) * CELL_X;
            const inside = Math.abs(x) < radius;
            const z = Math.sqrt(Math.max(0, radius * radius - x * x));
            const light = inside ? Math.max(0, dot([x / RADIUS, y / RADIUS, z / RADIUS], sun)) : 0;
            const u = Math.round((Math.asin(Math.max(-1, Math.min(1, (x - 1.5) / radius))) / (2 * Math.PI)) * 256);
            cells.push(u & 255, Math.min(15, Math.round(15.5 * light ** 0.85)) << 4);
        }
    }
    return { rows, cells, widths };
}

function stars(widths: number[]): number[] {
    const offsets: number[] = [];
    while (offsets.length < 45) {
        const [row, x] = [Math.floor(random() * 50), 7 + Math.floor(random() * 64)];
        const width = Math.max(widths[row - 1] ?? 0, widths[row - 2] ?? 0, widths[row] ?? 0);
        if (Math.abs(x + 0.5 - SCREEN / 2) > width / 2 + 1) offsets.push((MARGIN + row) * SCREEN + x);
    }
    return offsets;
}

function list(label: string, directive: string, values: (number | string)[], perLine: number): string {
    const lines: string[] = [];
    for (let i = 0; i < values.length; i += perLine)
        lines.push(`${(i ? "" : `${label}:`).padEnd(12)}${directive} ${values.slice(i, i + perLine).join(",")}`);
    return lines.join("\n");
}

function grayData(): string {
    const { rows, cells, widths } = disc();
    const sine = Array.from({ length: 256 }, (_, k) => Math.round(31 * Math.sin((k / 128) * Math.PI)) & 255);
    return [
        "            ds (256 - ($ & 255)) & 255",
        "; Свет * 16 + пара отражений -> символ, 4 таблицы",
        list("moon_chars", "db", moonChars(), 20),
        "; Палитра плазмы для чётных и нечётных клеток",
        list("palette", "db", palette(), 20),
        list("sine", "db", sine, 20),
        "; Строки Луны: вход в цикл, смещение на экране",
        list("moon_rows", "dw", rows, 8),
        "; Клетки Луны: долгота, свет * 16",
        list("moon_cells", "db", cells, 20),
        list("stars", "dw", [...stars(widths), 0], 12),
        "; Поверхность Луны, 48 строк по 256 точек, 2 бита на точку",
        list("surface", "db", surface(), 20),
    ].join("\n");
}

const STATIC = join(import.meta.dir, "../static");
const SOURCE = join(STATIC, "asm/examples/gray.asm");
const source = readFileSync(SOURCE, "utf-8");
const [start, end] = ["; <gray-data>\n", "; </gray-data>"];
const from = source.indexOf(start);
const to = source.indexOf(end);
if (from < 0 || to < from) throw new Error("gray.asm: no gray-data marks");
const updated = source.slice(0, from + start.length) + grayData() + "\n" + source.slice(to);
const { rk, end: last } = asm_to_rk(updated);
if (last >= PROGRAM_END) throw new Error(`gray.asm: ends at ${last.toString(16)}h, over its own tables`);
writeFileSync(SOURCE, updated);
writeFileSync(join(STATIC, "files/gray.rk"), rk);
console.log(`gray.rk: ${rk.length} bytes, ends at ${last.toString(16)}h`);
