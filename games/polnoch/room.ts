// Rooms: maps of 13 x 3 tiles (a tile is 6 x 11 cells) and the stamps their
// pictures are made of. The program builds the picture from the map.
import type { Frame } from "./frames.ts";

export const COLUMNS = 78, TILE = 6, STOREY = 11, TOP = 2;
export const PHASES = 4;

// The rows of `styles` in polnoch.asm.
export const STYLES = ["guard", "recruit", "duellist", "blade", "trickster", "captain"] as const;
export type Style = (typeof STYLES)[number];

export interface Room {
    name: string;
    // . empty (spikes on the lowest floor)  = floor  ~ crumbling floor  # wall
    map: [string, string, string];
    start: [tile: number, level: number, dir: 1 | -1];
    // no door in the last room
    door?: [tile: number, level: number];
    // the door is barred until it is pulled; the last one stops the clock
    lever?: [tile: number, level: number];
    // slam down on the tick, the second one on the next tick; nothing may be
    // above them, and together with the blades there are at most two
    weights?: [tile: number, level: 1 | 2][];
    // x, level, the leftmost x he goes to
    guard?: [x: number, level: number, min: number];
    style?: Style;
    // comes through the door when the first guard is dead
    next?: Style;
    // gives back a life
    flask?: [tile: number, level: number];
    // the second one swings against the first
    blades?: [x: number, row: number][];
    // a carriage 6 cells wide on a floor line, from min to max
    carriage?: [x: number, level: number, min: number, max: number];
    gears?: [[x: number, y: number], [x: number, y: number]];
    things?: [name: string, x: number, y: number][];
}
export const rooms: Room[] = [
    {
        name: "1. КАМЕРА.  СТРЕЛКИ - БЕГ,  С ВВЕРХ - ПРЫЖОК.  У ДВЕРИ - ВВЕРХ",
        map: ["#...........#", "#.......====#", "#===.=======#"],
        start: [1, 2, 1], door: [11, 1],
        things: [["window", 12, 4], ["chain", 40, 0], ["chain", 40, 6], ["barrel", 60, 30], ["chain", 26, 0]],
    },
    {
        name: "2. КОЛОДЕЦ.  НА КРАЮ ВНИЗ - СПУСТИТЬСЯ,  ЕЩЕ РАЗ - ОТПУСТИТЬ",
        map: ["#....===....#", "#.===.#.===.#", "#=====#=====#"],
        start: [1, 2, 1], door: [9, 2],
        things: [["chain", 20, 0], ["chain", 58, 0], ["chain", 58, 6], ["barrel", 24, 30], ["window", 62, 4]],
    },
    {
        name: "3. ГНИЛЫЕ ДОСКИ.  НЕ ОСТАНАВЛИВАЙСЯ",
        map: ["#==~~~.~~...#", "#.........==#", "#...........#"],
        start: [1, 0, 1], door: [11, 1],
        things: [["window", 26, 15], ["chain", 60, 0], ["chain", 68, 0], ["chain", 14, 13]],
    },
    {
        name: "4. ТРИ ПРЫЖКА.  ПОСЛЕДНИЙ - С РАЗБЕГА",
        map: ["#===...===..#", "#==.==..====#", "#...........#"],
        start: [1, 1, 1], door: [1, 0],
        things: [["window", 30, 3], ["chain", 68, 0], ["barrel", 50, 8]],
    },
    {
        name: "5. ВОРОТА.  ВСТРЕТИШЬ СТРАЖУ - ПРОБЕЛ УДАР,  ВВЕРХ ЗАЩИТА",
        map: ["#...========#", "#.===~~.===.#", "#====.======#"],
        start: [1, 2, 1], door: [11, 0], guard: [58, 0, 36],
        things: [["window", 10, 4], ["barrel", 12, 30], ["chain", 42, 25], ["barrel", 48, 19]],
    },
    {
        name: "6. ЗАЛ ШЕСТЕРЕН.  СЛУШАЙ ЧАСЫ",
        map: ["#==..====..=#", "#==...====.=#", "#===========#"],
        start: [4, 2, -1], door: [11, 0], guard: [54, 1, 42], blades: [[56, 0]],
        gears: [[51, 25], [63, 27]],
        things: [["window", 9, 4], ["chain", 24, 13], ["pivot", 55, 0]],
    },
    {
        name: "7. КАРЕТКА.  ДОЖДИСЬ И ШАГАЙ",
        map: ["#...........#", "#==.......==#", "#...........#"],
        start: [1, 1, 1], door: [11, 1], carriage: [18, 1, 18, 54],
        gears: [[27, 1], [39, 3]],
        things: [["window", 10, 3], ["chain", 56, 0], ["chain", 64, 0]],
    },
    {
        name: "8. ДВА ЛЕЗВИЯ.  МЕЖДУ НИМИ ЕСТЬ МЕСТО",
        map: ["#===========#", "#===========#", "#===========#"],
        start: [1, 1, 1], door: [11, 1], blades: [[25, 11], [47, 11]],
        gears: [[32, 25], [44, 27]],
        things: [["window", 34, 3], ["pivot", 24, 13], ["pivot", 46, 13], ["barrel", 14, 30], ["barrel", 58, 30]],
    },
    {
        name: "9. ПРИГНИСЬ!  ВНИЗ - ЛЕЗВИЕ ПРОЙДЕТ НАД ГОЛОВОЙ",
        map: ["#....===....#", "#==.......==#", "#...........#"],
        start: [1, 1, 1], door: [11, 1], blades: [[38, 11]], carriage: [18, 1, 18, 54],
        things: [["window", 10, 3], ["chain", 60, 0], ["pivot", 37, 13], ["chain", 22, 0]],
    },
    {
        name: "10. ПЕРЕСАДКА.  С КАРЕТКИ - НА КАРНИЗ",
        map: ["#........===#", "#===........#", "#...........#"],
        start: [1, 1, 1], door: [11, 0], carriage: [24, 1, 24, 62],
        gears: [[18, 1], [30, 3]],
        things: [["window", 42, 3], ["chain", 10, 0]],
    },
    {
        name: "11. ТРЕСК И ЗВОН",
        map: ["#===~~~~====#", "#...........#", "#...........#"],
        start: [1, 0, 1], door: [11, 0], blades: [[35, 0]],
        gears: [[30, 15], [42, 17]],
        things: [["pivot", 34, 0], ["chain", 12, 13], ["chain", 62, 13]],
    },
    {
        name: "12. МАШИННЫЙ ЗАЛ",
        map: ["#...=====...#", "#==.....====#", "#...........#"],
        start: [1, 1, 1], door: [11, 1], blades: [[33, 11]], carriage: [18, 1, 18, 42], guard: [60, 1, 50],
        things: [["window", 10, 3], ["pivot", 32, 13], ["chain", 62, 0], ["chain", 62, 6]],
    },
    {
        name: "13. КАРАУЛ.  НОВОБРАНЕЦ МАШЕТ МЕДЛЕННО",
        map: ["#...........#", "#.....======#", "#=====......#"],
        start: [1, 2, 1], door: [11, 1], guard: [60, 1, 44], style: "recruit",
        things: [["window", 12, 4], ["chain", 44, 0], ["chain", 44, 6], ["barrel", 48, 19], ["window", 52, 4]],
    },
    {
        name: "14. МОСТ.  ДУЭЛЯНТ ЛОВИТ НА ОТВЕТЕ - ПУСТЬ БЬЕТ ПЕРВЫМ",
        map: ["#...........#", "#=..=====..=#", "#...........#"],
        start: [1, 1, 1], door: [11, 1], guard: [48, 1, 32], style: "duellist",
        things: [["window", 34, 3], ["chain", 26, 0], ["chain", 50, 0], ["chain", 26, 25], ["chain", 50, 25]],
    },
    {
        name: "15. КАЗАРМА.  ИХ ДВОЕ.  ФЛЯГА ВЕРНЕТ ЖИЗНЬ",
        map: ["#...........#", "#==.........#", "#===========#"],
        start: [4, 2, 1], door: [11, 2], guard: [54, 2, 30], style: "recruit", next: "guard", flask: [1, 1],
        things: [["window", 26, 14], ["window", 46, 14], ["barrel", 6, 30], ["chain", 40, 0], ["chain", 40, 6]],
    },
    {
        name: "16. ПОД МАЯТНИКОМ.  ТЕСНИ ЕГО К ЛЕЗВИЮ",
        map: ["#......===..#", "#===========#", "#===========#"],
        start: [1, 1, 1], door: [11, 1], guard: [42, 1, 16], style: "blade", blades: [[52, 11]],
        gears: [[30, 25], [42, 27]],
        things: [["window", 10, 3], ["pivot", 51, 13], ["chain", 34, 0], ["barrel", 12, 30]],
    },
    {
        name: "17. ГНИЛОЙ НАСТИЛ.  НЕ СТОЙ НА МЕСТЕ",
        map: ["#...........#", "#===~=~~=~==#", "#===========#"],
        start: [1, 1, 1], door: [11, 1], guard: [62, 1, 14], style: "guard",
        things: [["window", 34, 3], ["chain", 16, 0], ["chain", 58, 0], ["barrel", 6, 30], ["barrel", 64, 30]],
    },
    {
        name: "18. ХИТРЕЦ.  ПЕРВЫЙ ЗАМАХ - ОБМАН, НЕ СПЕШИ",
        map: ["#.....======#", "#...==......#", "#=====......#"],
        start: [1, 2, 1], door: [11, 0], guard: [58, 0, 44], style: "trickster",
        things: [["window", 10, 3], ["chain", 44, 13], ["chain", 62, 13], ["chain", 62, 19]],
    },
    {
        name: "19. КАПИТАН.  БЕРЕГИ ФЛЯГУ",
        map: ["#==.......==#", "#.==.....==.#", "#===========#"],
        start: [1, 2, 1], door: [11, 2], guard: [56, 2, 30], style: "captain", flask: [1, 0],
        things: [["window", 33, 3], ["chain", 24, 0], ["chain", 52, 0], ["window", 33, 14]],
    },
    {
        name: "20. ГИРИ.  БЬЮТ ВМЕСТЕ С ЧАСАМИ",
        map: ["#...........#", "#===========#", "#===========#"],
        start: [1, 1, 1], door: [11, 1], weights: [[4, 1], [7, 1]],
        gears: [[30, 25], [42, 27]],
        things: [["window", 9, 3], ["chain", 60, 0], ["barrel", 12, 30]],
    },
    {
        name: "21. ЗАСОВ.  У РЫЧАГА - ВВЕРХ",
        map: ["#.====......#", "#....==.===.#", "#===========#"],
        start: [1, 2, 1], door: [11, 2], lever: [2, 0], weights: [[7, 2]],
        things: [["window", 54, 3], ["barrel", 50, 19], ["chain", 14, 13]],
    },
    {
        name: "22. ХОД ЧАСОВ.  МЕСТО НА КАРЕТКЕ ВАЖНО",
        map: ["#...........#", "#==.......==#", "#...........#"],
        start: [1, 1, 1], door: [11, 1], carriage: [18, 1, 18, 54], weights: [[5, 1], [8, 1]],
        things: [["window", 9, 3], ["chain", 62, 0], ["chain", 62, 6]],
    },
    {
        name: "23. ПОСЛЕДНИЙ СТРАЖ",
        map: ["#.====~~====#", "#==.........#", "#===........#"],
        start: [1, 2, 1], door: [11, 0], guard: [62, 0, 40], style: "duellist", blades: [[32, 0]],
        gears: [[42, 15], [54, 17]],
        things: [["pivot", 31, 0], ["chain", 26, 13], ["window", 24, 17]],
    },
    {
        name: "24. ЧАСЫ.  ОСТАНОВИ ИХ",
        map: ["#...........#", "#.........==#", "#===========#"],
        start: [1, 2, 1], lever: [11, 1], guard: [42, 2, 34], style: "guard", weights: [[4, 2], [8, 2]],
        things: [["face", 28, 1], ["window", 8, 4], ["window", 60, 4]],
    },
];
for (const { name, map } of rooms) for (const line of map) {
    if (!/^#[.=~#]{11}#$/.test(line)) throw new Error(`${name}: ${line}`);
}

// ------------------------------------------------------------ stamps ---

const stamp = (name: string, w: number, h: number, on: (x: number, y: number) => boolean | number): Frame => {
    const cells = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        let cell = 0;
        for (let dot = 0; dot < 4; dot++) if (on(x * 2 + (dot & 1), y * 2 + (dot >> 1))) cell |= 1 << dot;
        cells.push(cell);
    }
    return { name, x: 0, y: 0, w, h, cells };
};
// The title, 18 x 20 dots a letter; a dot is 3 x 4 pixels. The first О is a clock.
const ring = (x: number, y: number, thick: number) => {
    const [px, py] = [(x - 8.5) * 3, (y - 9.5) * 4];
    return Math.hypot(px / 27, py / 40) <= 1 && Math.hypot(px / (27 - thick), py / (40 - thick)) > 1;
};
const letters: ((x: number, y: number) => boolean)[] = [
    (x, y) => x < 4 || x > 13 || y < 3,
    (x, y) => ring(x, y, 7) || ((x === 8 || x === 9) && y > 4 && y < 11) || (y > 5 && y < 11 && x === 5 + Math.floor((y - 5) / 2)),
    (x, y) => x > 13 || (y < 3 && x > 4) || (x >= 5 - 5 * (y / 19) ** 2 && x < 9 - 5 * (y / 19) ** 2),
    (x, y) => x < 4 || x > 13 || (y > 7 && y < 11),
    (x, y) => ring(x, y, 12),
    (x, y) => x > 13 || (x < 4 && y < 10) || (y > 8 && y < 12 && x > 0),
    (x, y) => x < 4 || (y > 7 && y < 11 && x < 16) || (y > 16 && x < 16) || (x > 13 && y > 8 && y < 19),
];
const brick = (x: number, y: number, bx: number, by: number) => y === by && x >= bx && x < bx + 4 && x !== bx + 1;
export const stamps: Frame[] = [
    stamp("slab", 6, 1, (x, y) => y === 0 || x % 4 !== 3),
    stamp("crumb1", 6, 1, (x, y) => (y === 0 ? x % 6 !== 5 : (x * 5) % 7 < 3)),
    stamp("crumb2", 6, 1, (x, y) => (x * 3 + y * 5) % 7 < 4),
    stamp("spikes", 6, 2, (x, y) => (y < 2 ? x % 4 === 1 : y === 2 ? x % 4 !== 3 : true)),
    stamp("empty", 6, 3, () => 0),
    stamp("bracket_l", 2, 2, (x, y) => x >= 1 && y < 4 - x && (x + y) % 2 === 1),
    stamp("bracket_r", 2, 2, (x, y) => x <= 2 && y < x + 1 && (x + y) % 2 === 0),
    stamp("wall", 6, 11, (x, y) => y % 6 !== 5 && (x + (Math.floor(y / 6) & 1) * 6) % 12 !== 11 && (x + y) % 2),
    stamp("brick1", 6, 6, (x, y) => brick(x, y, 1, 1)),
    stamp("brick2", 6, 6, (x, y) => brick(x, y, 7, 7)),
    stamp("brick3", 6, 6, (x, y) => brick(x, y, 3, 11) || brick(x, y, 6, 3)),
    stamp("door", 6, 9, (x, y) => y >= 1 && x < 11 && (x === 0 || x === 10 || y === 1 || (y > 2 && x > 1 && x < 9 && x % 2 === 0))),
    // an arched window with the moon
    stamp("window", 10, 7, (dx, y) => {
        const x = dx - 9;
        if (y > 12) return false;
        const arch = y < 6 ? Math.sqrt(Math.max(0, 1 - ((6 - y) / 6.5) ** 2)) * 8 : 8;
        if (Math.abs(x) > arch) return false;
        if (Math.abs(x) > arch - 1.2 || y === 12) return true;
        return Math.hypot((x - 1) * 0.75, y - 6) < 3 && Math.hypot((x - 3) * 0.75, y - 5) > 2.6;
    }),
    stamp("weight", 6, 3, (x, y) => (y === 0 ? x > 3 && x < 8 : y === 1 ? x > 0 && x < 11 : y === 5 || x === 0 || x === 11 || (x + y) % 2 === 0)),
    stamp("rail", 2, 6, (x, y) => (x === 1 || x === 2) && y % 3 !== 2),
    // bars across the door
    stamp("door_shut", 6, 9, (x, y) => y >= 1 && x < 11 && (x === 0 || x === 10 || y === 1 || (y > 2 && x > 1 && x < 9 && x % 2 === 0) || (y > 6 && y < 10) || (y > 11 && y < 15))),
    stamp("lever", 4, 3, (x, y) => (y > 3 ? x > 0 && x < 7 : x === 6 - y || (y === 0 && x === 7))),
    stamp("lever_down", 4, 3, (x, y) => (y > 3 ? x > 0 && x < 7 : x === y || (y === 0 && x === 1))),
    // the great clock, three minutes to midnight
    stamp("face", 22, 14, (x, y) => {
        const px = (x + 0.5) * 3 - 66, py = (y + 0.5) * 4 - 56, r = Math.hypot(px, py);
        if (r > 50 && r < 55) return true;
        const hour = Math.abs((((Math.atan2(px, -py) * 6) / Math.PI + 12.5) % 1) - 0.5) * r * 0.52;
        if (r > 40 && r < 48 && hour < 2.2) return true;
        const hand = (degrees: number, length: number, wide: number) => {
            const a = (degrees * Math.PI) / 180, along = px * Math.sin(a) - py * Math.cos(a), across = px * Math.cos(a) + py * Math.sin(a);
            return along > -6 && along < length && Math.abs(across) < wide;
        };
        return r < 5 || hand(-18, 40, 1.8) || hand(-1.5, 27, 3.2);
    }),
    stamp("flask", 2, 2, (x, y) => (y === 0 ? x === 1 || x === 2 : y === 1 ? x === 1 : y === 2 ? x === 0 || x === 3 : true)),
    stamp("no_flask", 2, 2, () => 0),
    stamp("chain", 2, 6, (x, y) => x === ((y >> 1) & 1)),
    stamp("barrel", 6, 4, (x, y) => {
        const side = y < 2 || y > 5 ? 1 : 0;
        return x >= side && x < 11 - side && (y === 0 || y === 7 || y === 2 || y === 5 || x === side || x === 10 - side || x === 5);
    }),
    // the carriage: a plate with rivets on two rollers
    stamp("carriage", 6, 2, (x, y) => (y === 0 ? true : y === 1 ? x % 3 !== 1 : y === 2 ? x === 2 || x === 3 || x === 8 || x === 9 : false)),
    stamp("logo", 72, 10, (x, y) => {
        const n = Math.floor(x / 21), left = x - n * 21;
        return left < 18 && letters[n](left, y);
    }),
    stamp("pivot", 4, 1, (x, y) => Math.abs(x - 3) + y < 4),
];

// Gears: cells wide and high, teeth, direction.
export const GEARS = [
    { w: 12, h: 9, teeth: 10, turn: 1 },
    { w: 8, h: 6, teeth: 7, turn: -1 },
];
export const gearFrames: Frame[] = GEARS.flatMap((gear, n) => Array.from({ length: PHASES }, (_, phase): Frame => {
    const R = Math.min(gear.w * 6, gear.h * 8) / 2 - 1;
    return stamp(`gear${n}_${phase}`, gear.w, gear.h, (x, y) => {
        const px = (x + 0.5) * 3 - gear.w * 3, py = (y + 0.5) * 4 - gear.h * 4;
        const r = Math.hypot(px, py), a = Math.atan2(py, px) / (2 * Math.PI) - (gear.turn * phase) / PHASES / gear.teeth;
        const tooth = (((a * gear.teeth) % 1) + 1) % 1 < 0.5;
        return r < (tooth ? R : R - 6) && (r > R - 12 || r < 5) && (x + y) % 2 === 0;
    });
}));

// The pendulum: a crescent blade on a rod. It swings PENDULUM.swing degrees
// each way in 32 steps, and passes the bottom on every tick of the clock.
// Frames 0-8 are a quarter of the swing.
export const PENDULUM = { pivot: 4, length: 46, radius: 15, swing: 80 };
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

// The character generator's codes by cell bits.
export const CHARS = [0, 1, 2, 3, 0x10, 0x11, 0x12, 0x13, 4, 5, 6, 7, 0x14, 0x15, 0x16, 0x17];
