// bun games/polnoch/build.ts: polnoch.asm + generated data -> polnoch.rk
import { asm_to_rk } from "../../src/lib/terminal/asm_rk.ts";
import { frames, GUARD_LOOK, type Frame } from "./frames.ts";
import { bladeAt, CHARS, COLUMNS, gearFrames, GEARS, pendulumFrames, PHASES, rooms, STOREY, STYLES, stamps, TILE, TOP } from "./room.ts";

import { tuneEnd, tuneTitle } from "./music.ts";

const dir = import.meta.dir;
const hex = (n: number) => `0${(n & 255).toString(16).toUpperCase().padStart(2, "0")}h`;
const db = (bytes: number[]) => {
    const lines: string[] = [];
    for (let i = 0; i < bytes.length; i += 16) lines.push("            db " + bytes.slice(i, i + 16).map(hex).join(", "));
    return lines.join("\n");
};
// Rows start at a byte; the left cell is in the high half.
const frameBytes = (f: Frame) => {
    const out = [f.x, f.y, f.w, f.h];
    for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x += 2) {
        out.push((f.cells[y * f.w + x] << 4) | (x + 1 < f.w ? f.cells[y * f.w + x + 1] : 0));
    }
    return out;
};
// KOI-7: Cyrillic capitals are at 60h-7Eh.
const koi = (text: string) => [...text].map((c) => {
    const i = "ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧ".indexOf(c);
    if (i < 0 && c.charCodeAt(0) > 0x5f) throw new Error(`no such character: ${c}`);
    return i < 0 ? c.charCodeAt(0) : 0x60 + i;
});
const line = (text: string) => {
    if (text.length > 66) throw new Error(`the line is too long: ${text}`);
    return db([...koi(text), 0]);
};
for (const f of frames) {
    if (f.x < -9 || f.x + f.w > 10) throw new Error(`${f.name}: too wide, ${f.x}..${f.x + f.w - 1}`);
}
for (const f of [...frames, ...gearFrames, ...pendulumFrames]) if (f.w > 16) throw new Error(`${f.name}: wider than copy_rect copies`);
const all = [...frames, ...gearFrames, ...pendulumFrames, ...stamps];
if (all.length > 127) throw new Error("too many frames");

const at = (x: number, y: number) => y * COLUMNS + x;
const floor = (level: number) => TOP + STOREY * level + STOREY - 1;
const roomSource = rooms.flatMap((room, n) => {
    const tiles = room.map.flatMap((row) => {
        const codes = [...row].map((c) => ".=#~".indexOf(c));
        return [0, 4, 8, 12].map((i) => [0, 1, 2, 3].reduce((byte, k) => (byte << 2) | (codes[i + k] ?? 0), 0));
    });
    const [tile, level, facing] = room.start, [doorTile, doorLevel] = room.door ?? [0, 255];
    // a weight takes the place of a blade
    const swings = [...(room.blades ?? []), ...(room.weights ?? []).map(([tile, level]) => [tile * TILE + 3, 0x80 | level])];
    if (swings.length > 2) throw new Error(`${room.name}: too many blades and weights`);
    const things: [string, number, number][] = [...(room.door ? [[room.lever ? "door_shut" : "door", doorTile * TILE, floor(doorLevel) - 9] as [string, number, number]] : []), ...(room.lever ? [["lever", room.lever[0] * TILE + 1, floor(room.lever[1]) - 3] as [string, number, number]] : []), ...(room.weights ?? []).flatMap(([tile, level]) => Array.from({ length: Math.ceil(floor(level) / 6) }, (_, i): [string, number, number] => ["rail", tile * TILE + 2, Math.max(0, floor(level) - 6 * (i + 1))])), ...(room.flask ? [["flask", room.flask[0] * TILE + 2, floor(room.flask[1]) - 2] as [string, number, number]] : []), ...(room.things ?? [])];
    const [g0, g1] = room.gears ?? [[0, 0], [0, 0]];
    return [
        `room_${n}:`, db(tiles),
        db([tile * TILE + (facing > 0 ? 3 : 4), level, facing, doorTile * TILE, doorLevel, ...(room.guard ?? [0, 0, 0]), STYLES.indexOf(room.style ?? "guard"), room.next ? STYLES.indexOf(room.next) + 1 : 0, ...(room.flask ? [room.flask[0] * TILE + 2, room.flask[1]] : [0, 0]), ...(room.lever ? [room.lever[0] * TILE + 3, room.lever[1]] : [0, 0]), ...(swings[0] ?? [0, 0]), ...(swings[1] ?? [0, 0]), ...(room.carriage ?? [0, 0, 0, 0])]),
        `            dw ${at(...g0)}, ${at(...g1)}, name_${n}`,
        ...things.map(([name, x, y]) => `            db f_${name}\n            dw backdrop + ${at(x, y)}`),
        "            db 0FFh",
        `name_${n}:`, line(room.name),
    ];
});
const mirror = (n: number) => ((n & 5) << 1) | ((n & 10) >> 1);
const data = [
    "; Построено build.ts: кадры, детали комнат, комнаты.",
    ...all.map((f, i) => `f_${f.name.padEnd(12)} equ ${i}`),
    `gear_phases  equ ${PHASES}`,
    ...GEARS.map((g, i) => `gear${i}_size   equ ${g.h * 256 + g.w}`),
    `guard_look   equ ${GUARD_LOOK}`,
    `room_count   equ ${rooms.length}`,
    "blade_table:", db(bladeAt.flat()),
    "text_fight:", line("СТРЕЛКИ - ШАГИ   ПРОБЕЛ - УДАР   ВВЕРХ - ЗАЩИТА"),
    "text_win:", line("ДВЕРЬ ОТКРЫТА. ВЫШЕ, К ЧАСАМ!"),
    "text_end:", line("ЧАСЫ СТОЯТ. ПОЛНОЧЬ НЕ НАСТУПИТ.   ПРОБЕЛ - СНАЧАЛА"),
    "text_start:", line("ПРОБЕЛ - НАЧАТЬ"),
    "text_keys:", line("СТРЕЛКИ - БЕГ И ПРЫЖКИ   ПРОБЕЛ - УДАР   ВВЕРХ - ЗАЩИТА"),
    "tune_title:", db([...tuneTitle, 0]),
    "tune_end:", db([...tuneEnd, 0]),
    "row_table:", ...Array.from({ length: 36 }, (_, i) => `            dw ${i * COLUMNS}`),
    "room_table:", ...rooms.map((_, i) => `            dw room_${i}`), ...roomSource,
    "frame_table:", ...all.map((f) => `            dw p_${f.name}`),
    ...all.map((f) => `p_${f.name}:\n${db(frameBytes(f))}`),
    // Characters by cell bits, then the same for a mirrored cell.
    "cell_chars:", db([...CHARS, ...CHARS.map((_, i) => CHARS[mirror(i)])]),
    "program_end:", "",
].join("\n");
const source = (await Bun.file(`${dir}/polnoch.asm`).text()) + data;
await Bun.write(`${dir}/build/polnoch.full.asm`, source);
const { rk } = asm_to_rk(source);
await Bun.write(`${dir}/polnoch.rk`, rk);
console.log(`polnoch.rk: ${rk.length} bytes`);
