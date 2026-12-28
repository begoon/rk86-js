// Builds static/files/donut.rk from static/asm/examples/donut.asm:
//
//   bun tools/build_donut.ts
//
// First it writes the tables into the source, between the «donut-data»
// marks: the maps of the donut at every tilt, their codebook, the
// sprinkles and the rings of the letter donut.
//
// A map says, for every character cell of the right half of the donut, which
// point of the surface is seen there: u along the ring (256 per turn) and v
// around the tube (32 per turn; 8 is the glazed top). Cells of a row are
// stored as steps from the previous cell, one byte each, an index into the
// codebook of 256 (du, dv) pairs.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { asm_to_rk } from "../src/lib/terminal/asm_rk.ts";

const TILTS = 16; // 0..90 degrees, 6 degrees apart
const ROWS = 32; // height of the area, cells
const RING = 81; // radius of the ring, pixels of the RK screen
const TUBE = 45; // radius of the tube
const CELL_X = 6;
const CELL_Y = 8;

type Point = { u: number; v: number; z: number };
type Cell = { u: number; v: number; mask: number };
type Row = {
  skip: number;
  cells: Cell[];
  codes: number[];
  u0: number;
  v0: number;
};
type Pair = [number, number];

// Parallel projection, x to the right, y down, z to the viewer. The axis of
// the ring is (0, -sin t, cos t), u = 0 is at (0, cos t, sin t).
function hit(x: number, y: number, tilt: number): Point | null {
  const [s, c] = [Math.sin(tilt), Math.cos(tilt)];
  let z = RING + TUBE + 1;
  for (let i = 0; i < 400 && z > -RING - TUBE - 1; i++) {
    const along = y * c + z * s;
    const height = -y * s + z * c;
    const radial = Math.hypot(along, x) - RING;
    const distance = Math.hypot(radial, height) - TUBE;
    if (distance < 0.01) {
      return {
        u: (Math.atan2(x, along) / (2 * Math.PI)) * 256,
        v: (Math.atan2(height, radial) / (2 * Math.PI)) * 32,
        z,
      };
    }
    z -= distance;
  }
  return null;
}

const wrap = (value: number, period: number) =>
  value - period * Math.round(value / period);
const mod = (value: number, period: number) =>
  ((value % period) + period) % period;

function sampleMap(tilt: number): Row[] {
  const rows: Row[] = [];
  for (let j = 0; j < ROWS; j++) {
    const row: Row = { skip: -1, cells: [], codes: [], u0: 0, v0: 0 };
    for (let i = 0; i < 22; i++) {
      const x = (i + 0.5) * CELL_X;
      const y = (j + 0.5 - ROWS / 2) * CELL_Y;
      const quarters = [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([a, b]) => hit(x + (a * CELL_X) / 4, y + (b * CELL_Y) / 4, tilt));
      const mask = quarters.reduce(
        (bits, point, index) => bits | (point ? 1 << index : 0),
        0,
      );
      if (!mask) continue;
      const point = hit(x, y, tilt) ?? quarters.find((q) => q)!;
      if (row.skip < 0) row.skip = i;
      if (row.skip + row.cells.length !== i) throw new Error(`gap in row ${j}`);
      row.cells.push({ u: point.u, v: point.v, mask });
    }
    rows.push(row);
  }
  return rows;
}

// A step costs more when it misses across the tube: 1 v is 8.8 pixels, 1 u
// is 2 pixels.
const cost = (du: number, dv: number) => (du * 2) ** 2 + (dv * 8.8) ** 2;

function encode(rows: Row[], book: Pair[], samples?: Pair[]) {
  for (const row of rows) {
    row.codes = [];
    if (!row.cells.length) continue;
    let u = Math.round(row.cells[0].u);
    // v is a page number: cell k holds v from k to k + 1
    let v = Math.floor(row.cells[0].v);
    row.u0 = mod(u, 256);
    row.v0 = mod(v, 32);
    for (const cell of row.cells.slice(1)) {
      const du = wrap(cell.u - u, 256);
      const dv = wrap(cell.v - 0.5 - v, 32);
      samples?.push([du, dv]);
      let best = 0;
      let least = Infinity;
      book.forEach(([a, b], index) => {
        const error = cost(wrap(du - a, 256), wrap(dv - b, 32));
        if (error < least) [best, least] = [index, error];
      });
      row.codes.push(best);
      u += book[best][0];
      v += book[best][1];
    }
  }
}

function buildBook(maps: Row[][]): Pair[] {
  let book: Pair[] = [];
  for (let du = -7; du <= 8; du++)
    for (let dv = -8; dv < 8; dv++) book.push([du * 4, dv]);
  for (let round = 0; round < 12; round++) {
    const samples: Pair[] = [];
    maps.forEach((rows) => encode(rows, book, samples));
    const groups: Pair[][] = book.map(() => []);
    const codes = maps.flatMap((rows) => rows.flatMap((row) => row.codes));
    samples.forEach((sample, index) => groups[codes[index]].push(sample));
    const errors = samples
      .map((sample, index) => ({
        sample,
        error: cost(
          sample[0] - book[codes[index]][0],
          sample[1] - book[codes[index]][1],
        ),
      }))
      .sort((a, b) => b.error - a.error);
    const used = new Set<string>();
    book = groups.map((group) => {
      let pair: Pair | undefined;
      if (group.length) {
        pair = [0, 1].map((axis) =>
          Math.round(group.reduce((sum, s) => sum + s[axis], 0) / group.length),
        ) as Pair;
      }
      // an idle or repeated entry goes to the worst step
      while (!pair || used.has(pair.join())) {
        const next = errors.shift();
        if (!next) return [0, 0];
        pair = [Math.round(next.sample[0]), Math.round(next.sample[1])];
      }
      used.add(pair.join());
      return pair;
    });
  }
  return book;
}

function buildMaps() {
  const maps = Array.from({ length: TILTS }, (_, k) =>
    sampleMap((k * Math.PI) / 2 / (TILTS - 1)),
  );
  const book = buildBook(maps);
  maps.forEach((rows) => encode(rows, book));
  return { maps, book };
}

// Sprinkles: u, v and shape 0..3, placed at random but not touching each
// other.
function buildSprinkles(count: number): [number, number, number][] {
  let seed = 86;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const placed: [number, number, number][] = [];
  for (let attempt = 0; attempt < 20000 && placed.length < count; attempt++) {
    const u = Math.floor(random() * 256);
    const v = 3 + Math.floor(random() * 10);
    const radius = (at: number) =>
      RING + TUBE * Math.cos(((at + 0.5) * Math.PI) / 16);
    const close = placed.some(([pu, pv]) => {
      const across =
        (wrap(pu - u, 256) / 256) * 2 * Math.PI * radius((v + pv) / 2);
      return Math.hypot(across, (pv - v) * 8.8) < 27;
    });
    if (!close) placed.push([u, v, Math.floor(random() * 4)]);
  }
  return placed;
}

// A map row: FFh when empty, else the number of free cells between the
// middle of the screen and the first cell, the length of the rest, the
// number of cells, u and v of the first one, the steps, the number of edge
// cells and these cells: distance from the previous one * 16 + quarters.
function rowBytes(row: Row): number[] {
  if (!row.cells.length) return [0xff];
  const edges: number[] = [];
  let previous = 0;
  row.cells.forEach((cell, index) => {
    if (cell.mask === 15) return;
    while (index - previous > 15) {
      edges.push(0xff);
      previous += 15;
    }
    edges.push((index - previous) * 16 + cell.mask);
    previous = index;
  });
  const rest = [
    row.cells.length,
    row.u0,
    row.v0,
    ...row.codes,
    edges.length,
    ...edges,
  ];
  return [row.skip, rest.length, ...rest];
}

const byte = (value: number) => value & 255;

function db(label: string, bytes: number[]): string {
  const lines: string[] = [];
  for (let i = 0; i < bytes.length; i += 20) {
    const name = i === 0 && label ? `${label}:` : "";
    lines.push(
      `${name.padEnd(12)}db ${bytes
        .slice(i, i + 20)
        .map(byte)
        .join(",")}`,
    );
  }
  return lines.join("\n");
}

// Rings of the letter donut, a point of the tube circle each: sine, cosine
// (* 63), radius in half-cells, height in quarter-cells.
function ringBytes(count: number, radius: number): number[] {
  return Array.from({ length: count }, (_, index) => {
    const angle = ((index + 0.5) * 2 * Math.PI) / count;
    const wide = (radius * (2 + Math.cos(angle))) / 3;
    const high = (radius * 2 * Math.sin(angle)) / 3;
    return [63 * Math.sin(angle), 63 * Math.cos(angle), wide, high].map(
      Math.round,
    );
  }).flat();
}

function donutData(): string {
  const { maps, book } = buildMaps();
  const sprinkles = buildSprinkles(60);
  const parts = [
    "; Кольца пончика из букв",
    db("rings", ringBytes(30, 32)),
    "ring_count  equ 30",
    "",
    "; Посыпка: u, v, форма",
    db("sprinkles", sprinkles.flat()),
    `sprinkle_count equ ${sprinkles.length}`,
    "",
    "; Углы наклонов: полный оборот за 60 шагов",
    db(
      "tilt_angles",
      Array.from({ length: 60 }, (_, k) => Math.round((k * 256) / 60)),
    ),
    "",
    "; Карты пончика, наклон от 0 до 90 градусов через 6",
    `map_list:   dw ${maps.map((_, k) => `map_${k}`).join(", ")}`,
    ...maps.map((rows, k) => db(`map_${k}`, rows.flatMap(rowBytes))),
    "",
    "; Шаги между соседними клетками карты: 256 du, 256 dv",
    "            ds (256 - ($ & 255)) & 255",
    db(
      "book",
      book.map(([du]) => du),
    ),
    db(
      "",
      book.map(([, dv]) => dv),
    ),
  ];
  return parts.join("\n");
}

const STATIC = join(import.meta.dir, "../static");
const SOURCE = join(STATIC, "asm/examples/donut.asm");
const FREE = 0x3a00; // ring_now in donut.asm: tables start here

const source = readFileSync(SOURCE, "utf-8");
const [start, end] = ["; <donut-data>\n", "\n; </donut-data>"];
const from = source.indexOf(start);
const to = source.indexOf(end);
if (from < 0 || to < from) throw new Error("donut.asm: no donut-data marks");
const updated =
  source.slice(0, from + start.length) + donutData() + source.slice(to);

const { rk, end: last } = asm_to_rk(updated);
if (last >= FREE)
  throw new Error(
    `donut.asm: ends at ${last.toString(16)}h, over its own tables`,
  );
writeFileSync(SOURCE, updated);
writeFileSync(join(STATIC, "files/donut.rk"), rk);
console.log(`donut.rk: ${rk.length} bytes`);
