// bun games/polnoch/build.ts: polnoch.asm + generated data -> polnoch.rk
import { asm_to_rk } from "../../src/lib/terminal/asm_rk.ts";
import { frames, GUARD_LOOK, type Frame } from "./frames.ts";
import { CHARS, COLUMNS, gearFrames, GEARS, MAP, pack, PENDULUM, pendulumFrames, bladeAt, picture, PHASES } from "./room.ts";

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
    return i < 0 ? c.charCodeAt(0) : 0x60 + i;
});
for (const f of [...frames, ...gearFrames, ...pendulumFrames]) if (f.w > 16) throw new Error(`${f.name}: wider than copy_rect copies`);
const line = (text: string) => {
    if (text.length > 66) throw new Error(`the line is too long: ${text}`);
    return db([...koi(text.padEnd(66)), 0]);
};
for (const f of frames) {
    if (f.x < -9 || f.x + f.w > 10) throw new Error(`${f.name}: too wide, ${f.x}..${f.x + f.w - 1}`);
}
const all = [...frames, ...gearFrames, ...pendulumFrames];
const mirror = (n: number) => ((n & 5) << 1) | ((n & 10) >> 1);
const data = [
    "; Построено build.ts: кадры героя, шестерни, комната.",
    ...all.map((f, i) => `f_${f.name.padEnd(12)} equ ${i}`),
    `gear_phases  equ ${PHASES}`,
    ...GEARS.map((g, i) => `gear${i}_at     equ ${g.y * COLUMNS + g.x}`),
    ...GEARS.map((g, i) => `gear${i}_size   equ ${g.h * 256 + g.w}`),
    `guard_look   equ ${GUARD_LOOK}`,
    `pendulum_x   equ ${PENDULUM.x}`,
    "blade_table:", db(bladeAt.flat()),
    "text_help:", line("ПОЛНОЧЬ   СТРЕЛКИ - БЕГ И ПРЫЖКИ   ПРОБЕЛ - ОСТОРОЖНО  АР2 - ВЫХОД"),
    "text_fight:", line("СТРЕЛКИ - ШАГИ   ПРОБЕЛ - УДАР   ВВЕРХ - ЗАЩИТА"),
    "text_win:", line("ДВЕРЬ ОТКРЫТА. ДО ПОЛНОЧИ ЕЩЕ ДАЛЕКО..."),
    "row_table:", ...Array.from({ length: 36 }, (_, i) => `            dw ${i * COLUMNS}`),
    "frame_table:", ...all.map((f) => `            dw p_${f.name}`),
    ...all.map((f) => `p_${f.name}:\n${db(frameBytes(f))}`),
    "room_map:", ...MAP.map((line) => db([...line].map((c) => ".=#".indexOf(c)))),
    "picture:", db(pack(picture)),
    // Characters by cell bits, then the same for a mirrored cell.
    "cell_chars:", db([...CHARS, ...CHARS.map((_, i) => CHARS[mirror(i)])]),
    "program_end:", "",
].join("\n");
const source = (await Bun.file(`${dir}/polnoch.asm`).text()) + data;
await Bun.write(`${dir}/build/polnoch.full.asm`, source);
const { rk } = asm_to_rk(source);
await Bun.write(`${dir}/polnoch.rk`, rk);
console.log(`polnoch.rk: ${rk.length} bytes`);
