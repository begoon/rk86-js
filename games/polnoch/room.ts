// The room: a map of 13 x 3 tiles (a tile is 6 x 11 cells) and its picture.
import type { Frame } from "./frames.ts";

export const MAP = [
    "#==..====..=#",
    "#==...====.=#",
    "#===========#",
];
export const COLUMNS = 78, ROWS = 36, TILE = 6, STOREY = 11, TOP = 2;
const W = COLUMNS * 2, H = ROWS * 2;
const dots = new Uint8Array(W * H);
const set = (x: number, y: number, v = 1) => { if (x >= 0 && y >= 0 && x < W && y < H) dots[y * W + x] = v; };

const tile = (level: number, t: number) => MAP[level][t];
for (let level = 0; level < 3; level++) {
    const top = (TOP + STOREY * level) * 2, slab = top + (STOREY - 1) * 2;
    for (let t = 0; t < 13; t++) {
        const x0 = t * TILE * 2;
        if (tile(level, t) === "#") continue;
        // the back wall: a few bricks
        for (const [bx, by] of [[1, 5], [7, 11], [3, 15]]) {
            if ((t * 7 + level * 5 + by) % 3 === 0) for (let i = 0; i < 4; i++) if (i !== 1) set(x0 + bx + i, top + by);
        }
        if (tile(level, t) !== "=") continue;
        for (let i = 0; i < TILE * 2; i++) {
            set(x0 + i, slab);
            set(x0 + i, slab + 1, i % 4 === 3 ? 0 : 1);
        }
    }
    // brackets under the ends of a ledge
    for (let t = 1; t < 12; t++) {
        if (tile(level, t) !== "=" || level === 2) continue;
        for (const [side, end, dir] of [[-1, 0, 1], [1, TILE * 2 - 1, -1]] as const) {
            if (tile(level, t + side) === ".") for (let i = 0; i < 3; i++) for (let j = 0; j < 3 - i; j++) set(t * TILE * 2 + end + dir * (i + 2), slab + 2 + j, (i + j) & 1 ? 0 : 1);
        }
    }
}
// Side walls: big blocks.
for (let y = 0; y < (ROWS - 1) * 2; y++) for (const x0 of [0, 12 * TILE * 2]) for (let x = 0; x < TILE * 2; x++) {
    const row = Math.floor(y / 6), seam = y % 6 === 5 || (x + (row & 1) * 6) % 12 === 11;
    const inner = x0 === 0 ? x === TILE * 2 - 1 : x === 0;
    set(x0 + x, y, inner ? 1 : seam ? 0 : (x + y) & 1);
}
// A window with the moon, upper storey, over the left ledge.
const window = (cx: number, y0: number) => {
    for (let y = 0; y < 13; y++) for (let x = -8; x <= 8; x++) {
        const arch = y < 6 ? Math.sqrt(Math.max(0, 1 - ((6 - y) / 6.5) ** 2)) * 8 : 8;
        const edge = Math.abs(x) <= arch && (Math.abs(x) > arch - 1.2 || y === 12);
        if (Math.abs(x) <= arch) set(cx + x, y0 + y, edge ? 1 : 0);
        const moon = Math.hypot((x - 1) * 0.75, y - 6) < 3 && Math.hypot((x - 3) * 0.75, y - 5) > 2.6;
        if (Math.abs(x) < arch - 1.2 && moon) set(cx + x, y0 + y);
    }
};
window(26, 8);
// The door out, top right.
for (let y = 7; y < 24; y++) for (let x = 0; x < 11; x++) {
    const edge = x === 0 || x === 10 || y === 7;
    set(132 + x, y, edge ? 1 : y > 8 && x > 1 && x < 9 && (x & 1) === 0 ? 1 : 0);
}
// Chains hang from above.
for (const [x, y0, y1] of [[66, 0, 5], [48, 26, 40]]) for (let y = y0; y < y1; y++) set(x + (y >> 1 & 1), y);

// Gears: [cell x, cell y, cells wide, cells high, teeth, turn]
export const GEARS = [
    { x: 51, y: 25, w: 12, h: 9, teeth: 10, turn: 1 },
    { x: 63, y: 27, w: 8, h: 6, teeth: 7, turn: -1 },
];
export const PHASES = 4;
for (const gear of GEARS) for (let y = 0; y < gear.h * 2; y++) for (let x = 0; x < gear.w * 2; x++) set(gear.x * 2 + x, gear.y * 2 + y, 0);
export const gearFrames: Frame[] = GEARS.flatMap((gear, n) => Array.from({ length: PHASES }, (_, phase): Frame => {
    const cells = new Array(gear.w * gear.h).fill(0);
    const R = Math.min(gear.w * 6, gear.h * 8) / 2 - 1;
    for (let y = 0; y < gear.h * 2; y++) for (let x = 0; x < gear.w * 2; x++) {
        const px = (x + 0.5) * 3 - gear.w * 3, py = (y + 0.5) * 4 - gear.h * 4;
        const r = Math.hypot(px, py), a = Math.atan2(py, px) / (2 * Math.PI) - (gear.turn * phase) / PHASES / gear.teeth;
        const tooth = (((a * gear.teeth) % 1) + 1) % 1 < 0.5;
        const on = r < (tooth ? R : R - 6) && (r > R - 12 || r < 5);
        if (on && ((x + y) & 1) === 0) cells[(y >> 1) * gear.w + (x >> 1)] |= 1 << ((x & 1) + (y & 1) * 2);
    }
    return { name: `gear${n}_${phase}`, x: 0, y: 0, w: gear.w, h: gear.h, cells };
}));

// The pendulum: a crescent blade on a rod, over the gap before the door. It
// swings PENDULUM.swing degrees each way in 32 steps, and passes the bottom
// on every tick of the clock. Frames 0-8 are a quarter of the swing.
export const PENDULUM = { x: 56, pivot: 4, length: 50, radius: 15, swing: 80 };
for (let x = -3; x <= 3; x++) for (let y = 0; y < 2; y++) if (Math.abs(x) + y < 4) set(PENDULUM.x * 2 + 1 + x, y);
const angles = Array.from({ length: 9 }, (_, i) => (PENDULUM.swing * Math.sin((i * Math.PI) / 16) * Math.PI) / 180);
export const pendulumFrames: Frame[] = angles.map((angle, n): Frame => {
    const { pivot, length, radius } = PENDULUM;
    const [sx, sy] = [Math.sin(angle), Math.cos(angle)];
    const W = 23, H = 9, half = 11, grid = new Array(W * H).fill(0);
    for (let y = 0; y < H * 2; y++) for (let x = 0; x < W * 2; x++) {
        let hits = 0;
        for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) {
            const px = (x - half * 2) * 3 - 3 + (i + 0.5) / 2, py = y * 4 + (j + 0.5) / 2 - pivot;
            // along the rod and across it
            const along = px * sx + py * sy, across = px * sy - py * sx;
            const rod = Math.abs(across) < 1.6 && along > 0 && along < length;
            const blade = Math.hypot(across, along - length) < radius && Math.hypot(across, along - length + 10) > 13.5;
            if (rod || blade || Math.hypot(across, along - length + 3) < 2.5) hits++;
        }
        if (hits >= 20) grid[(y >> 1) * W + (x >> 1)] |= 1 << ((x & 1) + (y & 1) * 2);
    }
    const used = grid.flatMap((cell, i) => (cell ? [i] : []));
    const xs = used.map((i) => i % W), ys = used.map((i) => Math.floor(i / W));
    const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const cells = [];
    for (let y = top; y <= bottom; y++) cells.push(...grid.slice(y * W + left, y * W + right + 1));
    return { name: `pendulum${n}`, x: left - half, y: top, w: right - left + 1, h: bottom - top + 1, cells };
});
// What the blade hits: [cells from the pivot, first row, last row].
export const bladeAt = angles.map((angle) => {
    const y = PENDULUM.pivot + PENDULUM.length * Math.cos(angle);
    return [Math.round((PENDULUM.length * Math.sin(angle)) / 6), Math.floor((y - 8) / 8), Math.floor((y + 5) / 8)];
});

const CHAR = [0, 1, 2, 3, 0x10, 0x11, 0x12, 0x13, 4, 5, 6, 7, 0x14, 0x15, 0x16, 0x17];
export const CHARS = CHAR;
export const picture: number[] = [];
for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLUMNS; x++) {
    let cell = 0;
    for (let dot = 0; dot < 4; dot++) if (dots[(y * 2 + (dot >> 1)) * W + x * 2 + (dot & 1)]) cell |= 1 << dot;
    picture.push(CHAR[cell]);
}
// Packed: 80h + n: n copies of the next byte; n: n bytes follow; 0: the end.
export function pack(bytes: number[]): number[] {
    const out: number[] = [];
    for (let i = 0; i < bytes.length;) {
        let run = 1;
        while (run < 127 && bytes[i + run] === bytes[i]) run++;
        if (run > 2) { out.push(0x80 + run, bytes[i]); i += run; continue; }
        const start = i;
        while (i < bytes.length && i - start < 127 && !(bytes[i] === bytes[i + 1] && bytes[i] === bytes[i + 2])) i++;
        out.push(i - start, ...bytes.slice(start, i));
    }
    return [...out, 0];
}
