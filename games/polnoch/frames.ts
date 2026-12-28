// Hero animation for ПОЛНОЧЬ: poses of a small skeleton, drawn as silhouettes
// at the RK resolution (a dot is 3x4 pixels, a character cell is 2x2 dots).
//
// Units are pixels, x forward (the hero faces right), y up from the floor
// under the hero. The hero stands on cell 0, which spans x -3..3.

type Point = [number, number];
// Two angles in degrees from straight down, forward positive (hip/shoulder,
// then how much the knee bends back or the elbow bends forward), or the
// point where the foot or the hand is.
type Limb = [number, number] | { to: Point; flip?: boolean };

export interface Pose {
    lean?: number; // torso, degrees forward
    near: Limb; // legs
    far: Limb;
    armNear: Limb;
    armFar: Limb;
    hip?: Point; // default: x 0, the lowest foot on the floor
    lift?: number; // feet above the floor when `hip` is not given
    dx?: number;
    scarf?: number; // degrees from straight down, backwards
    head?: number; // extra tilt
    sword?: number; // in the near hand, degrees from straight down, forward
}

const THIGH = 17, SHIN = 17, TORSO = 21, UPPER = 11, FORE = 11, HEAD = 9;
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const from = ([x, y]: Point, angle: number, length: number): Point => [
    x + Math.sin(rad(angle)) * length,
    y - Math.cos(rad(angle)) * length,
];

// Joint and end of a limb. A leg bends its knee forward, an arm its elbow back.
function limb(start: Point, spec: Limb, a: number, b: number, isLeg: boolean): [Point, Point] {
    if (Array.isArray(spec)) {
        const joint = from(start, spec[0], a);
        return [joint, from(joint, spec[0] + (isLeg ? -spec[1] : spec[1]), b)];
    }
    const dx = spec.to[0] - start[0], dy = spec.to[1] - start[1];
    const distance = Math.min(Math.hypot(dx, dy), a + b - 0.01);
    const direction = (Math.atan2(dx, -dy) * 180) / Math.PI;
    const inner = (Math.acos((a * a + distance * distance - b * b) / (2 * a * Math.max(distance, 1))) * 180) / Math.PI;
    const joint = from(start, direction + (isLeg !== !!spec.flip ? inner : -inner), a);
    const end: Point = [start[0] + (dx * distance) / Math.hypot(dx, dy), start[1] + (dy * distance) / Math.hypot(dx, dy)];
    return [joint, end];
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export function mix(a: Pose, b: Pose, t: number): Pose {
    const pair = (p: Limb, q: Limb): Limb => {
        if (Array.isArray(p) && Array.isArray(q)) return [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
        if (!Array.isArray(p) && !Array.isArray(q)) {
            return { to: [lerp(p.to[0], q.to[0], t), lerp(p.to[1], q.to[1], t)], flip: p.flip };
        }
        return t < 0.5 ? p : q;
    };
    return {
        lean: lerp(a.lean ?? 0, b.lean ?? 0, t),
        near: pair(a.near, b.near), far: pair(a.far, b.far),
        armNear: pair(a.armNear, b.armNear), armFar: pair(a.armFar, b.armFar),
        hip: a.hip && b.hip ? [lerp(a.hip[0], b.hip[0], t), lerp(a.hip[1], b.hip[1], t)] : undefined,
        lift: lerp(a.lift ?? 0, b.lift ?? 0, t), dx: lerp(a.dx ?? 0, b.dx ?? 0, t),
        scarf: lerp(a.scarf ?? 12, b.scarf ?? 12, t), head: lerp(a.head ?? 0, b.head ?? 0, t),
    };
}

export interface Frame { name: string; x: number; y: number; w: number; h: number; cells: number[] }

// Cell bits: 1 top left, 2 top right, 4 bottom left, 8 bottom right.
export function draw(name: string, pose: Pose, guard = false): Frame {
    let hip: Point = pose.hip ?? [pose.dx ?? 0, 0];
    if (!pose.hip) {
        const feet = [pose.near, pose.far].map((leg) => limb(hip, leg, THIGH, SHIN, true)[1][1]);
        hip = [hip[0], -Math.min(...feet) + 1.5 + (pose.lift ?? 0)];
    }
    const lean = pose.lean ?? 0;
    const neck = from(hip, 180 - lean, TORSO);
    const shoulder = from(hip, 180 - lean, TORSO - 2);
    const head = from(neck, 180 - lean - (pose.head ?? 0), HEAD - 1);
    // Shapes in drawing order: [points, radius at each, value]
    type Shape = [Point, Point, number, number, 0 | 1];
    const shapes: Shape[] = [];
    const add = (start: Point, spec: Limb, isLeg: boolean, radius: number, gap: number) => {
        const [joint, end] = limb(start, spec, isLeg ? THIGH : UPPER, isLeg ? SHIN : FORE, isLeg);
        if (gap) {
            shapes.push([from(start, 0, 5), joint, radius + gap, radius + gap, 0]);
            shapes.push([joint, end, radius + gap, radius + gap, 0]);
        }
        shapes.push([start, joint, radius + (isLeg ? 0.8 : 0.2), radius, 1], [joint, end, radius, radius - 0.3, 1]);
        if (isLeg) {
            const dx = end[0] - joint[0], dy = end[1] - joint[1], length = Math.hypot(dx, dy);
            // the foot points forward, square to the shin
            const toe: Point = [end[0] + (-dy / length) * 4.5, end[1] + (dx / length) * 4.5];
            shapes.push([end, toe, 1.7, 1.5, 1]);
        }
    };
    add(shoulder, pose.armFar, false, 1.9, 0);
    add(hip, pose.far, true, 2.5, 0);
    const scarf = pose.scarf ?? 12;
    const back = from([neck[0] - 2, neck[1] + 1], -scarf, 8);
    if (guard) {
        // a helmet with a brim and a crest, a short cloak instead of the scarf
        const up = 180 - lean - (pose.head ?? 0);
        const crown = from(head, up, 5);
        shapes.push([from(crown, up + 90, 6), from(crown, up - 90, 7), 2, 2, 1]);
        shapes.push([crown, from(from(crown, up, 7), up - 90, -7), 3, 2.4, 1]);
        const hem = from(shoulder, -20 - lean, 30);
        shapes.push([shoulder, hem, 4, 7, 1]);
    } else shapes.push([[neck[0] - 1, neck[1] + 1], back, 2, 1.8, 1], [back, from(back, -scarf * 1.12, 7), 1.7, 1.4, 1]);
    shapes.push([hip, shoulder, 3.9, 5, 1]);
    shapes.push([neck, head, 1.8, 1.8, 1], [head, [head[0] + 0.6, head[1] + 0.5], 5.2, 5.2, 1]);
    add(hip, pose.near, true, 2.7, 0);
    const raised = !Array.isArray(pose.armNear) || pose.armNear[0] > 75;
    add(shoulder, pose.armNear, false, 2, raised ? 0 : 1.1);
    if (pose.sword !== undefined) {
        const hand = limb(shoulder, pose.armNear, UPPER, FORE, false)[1];
        shapes.push([from(hand, pose.sword, -3), from(hand, pose.sword, 25), 2, 1.6, 1]);
    }

    const floor = !pose.hip || pose.hip[1] < 30; // nothing goes through the floor
    const inside = (x: number, y: number) => {
        let value = 0;
        if (floor && y < 0) return 0;
        for (const [a, b, ra, rb, v] of shapes) {
            const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1;
            const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l2));
            if (Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t) <= lerp(ra, rb, t)) value = v;
        }
        return value;
    };
    const X = 16, UP = 24, DOWN = 4; // cells around the origin
    const grid: number[][] = [];
    let left = 99, right = -99, top = 99, bottom = -99;
    for (let row = -UP; row < DOWN; row++) {
        const line: number[] = [];
        for (let column = -X; column <= X; column++) {
            let cell = 0;
            for (let dot = 0; dot < 4; dot++) {
                const x0 = column * 6 - 3 + (dot & 1) * 3, y0 = -row * 8 - (dot >> 1) * 4;
                let hits = 0;
                for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) hits += inside(x0 + (i + 0.5) / 2, y0 - (j + 0.5) / 2);
                if (hits >= 22) cell |= 1 << dot;
            }
            if (cell) {
                left = Math.min(left, column); right = Math.max(right, column);
                top = Math.min(top, row); bottom = Math.max(bottom, row);
            }
            line.push(cell);
        }
        grid.push(line);
    }
    const cells = grid.slice(top + UP, bottom + UP + 1).flatMap((line) => line.slice(left + X, right + X + 1));
    return { name, x: left, y: top, w: right - left + 1, h: bottom - top + 1, cells };
}

// ------------------------------------------------------------- poses ---

const poses: Record<string, Pose> = {};
const put = (name: string, ...list: Pose[]) => list.forEach((pose, i) => (poses[`${name}${list.length > 1 ? i + 1 : ""}`] = pose));

const stand: Pose = { lean: 2, near: [7, 6], far: [-7, 4], armNear: [-6, 18], armFar: [12, 20], scarf: 10 };
put("stand", stand, { ...stand, lean: 3, near: [9, 12], far: [-6, 9], scarf: 14 });

// The run: one leg through its cycle, the other half a cycle behind.
const THIGHS = [32, 18, -4, -26, -34, -8, 28, 44], KNEES = [8, 26, 18, 8, 48, 100, 104, 52];
const LIFT = [1, 0, 0, 3, 1, 0, 0, 3];
const run = [0, 1, 2, 3, 4, 5, 6, 7].map((i): Pose => {
    const j = (i + 4) % 8, swing = Math.cos(((i + 0.3) / 8) * 2 * Math.PI);
    return {
        lean: 16, near: [THIGHS[i], KNEES[i]], far: [THIGHS[j], KNEES[j]], lift: LIFT[i],
        armNear: [-8 - 46 * swing, 75 + 10 * swing], armFar: [-8 + 46 * swing, 75 - 10 * swing],
        scarf: [78, 88, 96, 88, 78, 88, 96, 88][i],
    };
});
put("run", ...run);
put("start",
    { lean: 12, near: [22, 34], far: [-16, 12], armNear: [-25, 45], armFar: [25, 50], scarf: 25 },
    { lean: 20, near: [40, 58], far: [-26, 8], armNear: [-48, 65], armFar: [38, 70], scarf: 50 });
put("stop",
    { lean: -4, near: [36, 6], far: [-4, 40], armNear: [28, 40], armFar: [-20, 40], scarf: 60 },
    { lean: -12, near: [38, 10], far: [8, 62], armNear: [40, 30], armFar: [30, 30], scarf: -30 },
    { lean: -2, near: [18, 18], far: [-4, 24], armNear: [10, 26], armFar: [16, 24], scarf: -8 });
// Turning: seen from the back or the front, narrow, the scarf swings over.
put("turn",
    { lean: 0, near: [5, 14], far: [-3, 14], armNear: [2, 14], armFar: [4, 14], scarf: -14 },
    { lean: 4, near: [12, 22], far: [-10, 12], armNear: [-14, 26], armFar: [18, 24], scarf: 34 });

// Low enough for the blade to pass over.
const crouch: Pose = { lean: 66, near: [108, 146], far: [74, 138], armNear: [30, 30], armFar: [48, 30], scarf: 40, dx: -7 };
put("crouch", mix(stand, crouch, 0.35), mix(stand, crouch, 0.72), crouch);

// A careful step of one cell at a time ends where it began.
put("step",
    { lean: 3, near: [24, 32], far: [-6, 4], armNear: [-10, 20], armFar: [14, 20], scarf: 14 },
    { lean: 3, near: [24, 8], far: [-14, 6], armNear: [-14, 20], armFar: [18, 20], scarf: 20 },
    { lean: 4, near: [8, 8], far: [-22, 20], armNear: [-8, 20], armFar: [12, 20], scarf: 18 },
    { lean: 3, near: [2, 2], far: [2, 30], armNear: [-4, 18], armFar: [10, 18], scarf: 14 });

// Straight up: arms go over the head.
put("reach",
    { lean: -2, near: [16, 34], far: [4, 34], armNear: [80, 50], armFar: [95, 50], scarf: 4 },
    { lean: 0, near: [6, 10], far: [-8, 12], armNear: [158, 8], armFar: [168, 8], lift: 5, scarf: 2 },
    { lean: 0, near: [2, 12], far: [-10, 26], armNear: [172, 4], armFar: [178, 4], lift: 11, scarf: 4 });

// The ledge: a corner at x 9, one storey (88 pixels) up. Hands stay on it.
const EDGE = 9, STOREY = 88;
const hand: Limb = { to: [EDGE + 2, STOREY + 1] }, hand2: Limb = { to: [EDGE + 4, STOREY + 1] };
put("hang",
    { lean: 4, hip: [1, 45], near: [-4, 10], far: [-12, 20], armNear: hand, armFar: hand2, scarf: 6 },
    { lean: 10, hip: [-3, 45], near: [14, 14], far: [4, 20], armNear: hand, armFar: hand2, scarf: 14 });
const step1: Limb = { to: [EDGE + 6, STOREY + 2] };
put("climb",
    { lean: 4, hip: [1, 52], near: [34, 50], far: [2, 34], armNear: hand, armFar: hand2, scarf: 8 },
    { lean: 10, hip: [1, 61], near: [52, 74], far: [6, 30], armNear: hand, armFar: hand2, scarf: 12 },
    { lean: 22, hip: [2, 71], near: [64, 90], far: [-4, 20], armNear: { to: [EDGE + 6, STOREY + 1] }, armFar: { to: [EDGE + 8, STOREY + 1] }, scarf: 14 },
    { lean: 38, hip: [4, 81], near: [96, 110], far: [-12, 14], armNear: { to: [EDGE + 9, STOREY + 1] }, armFar: { to: [EDGE + 11, STOREY + 1] }, scarf: 20 },
    { lean: 50, hip: [9, 93], near: step1, far: [-26, 30], armNear: { to: [EDGE + 13, STOREY + 2] }, armFar: { to: [EDGE + 15, STOREY + 2] }, scarf: 26 },
    { lean: 42, hip: [15, 102], near: { to: [EDGE + 9, STOREY + 2] }, far: [10, 96], armNear: [20, 20], armFar: [34, 20], scarf: 22 },
    { lean: 24, hip: [19, 111], near: { to: [EDGE + 13, STOREY + 2] }, far: { to: [EDGE + 6, STOREY + 2] }, armNear: [4, 26], armFar: [18, 26], scarf: 16 });

// Leaps.
put("leap",
    { lean: 24, near: [48, 80], far: [6, 60], armNear: [-52, 20], armFar: [-40, 20], scarf: 30 },
    { lean: 26, near: [50, 50], far: [-34, 4], armNear: [40, 40], armFar: [60, 40], lift: 2, scarf: 40 },
    { lean: 20, near: [72, 34], far: [-46, 14], armNear: [84, 16], armFar: [100, 16], lift: 14, scarf: 64 },
    { lean: 14, near: [76, 20], far: [-52, 26], armNear: [70, 20], armFar: [96, 14], lift: 17, scarf: 92 },
    { lean: 12, near: [62, 22], far: [-30, 60], armNear: [40, 24], armFar: [70, 20], lift: 12, scarf: 110 },
    { lean: 18, near: [44, 24], far: [6, 70], armNear: [-10, 40], armFar: [40, 40], lift: 3, scarf: 100 });

put("fall",
    { lean: 4, near: [28, 44], far: [-6, 40], armNear: [104, 26], armFar: [124, 26], scarf: 140 },
    { lean: 8, near: [18, 30], far: [-16, 46], armNear: [128, 26], armFar: [110, 30], scarf: 160 });
// After a long fall.
put("down", { lean: 72, near: [112, 146], far: [76, 138], armNear: [24, 20], armFar: [44, 20], scarf: 40, dx: -8 });

// The sword. The same poses, up to the last "die", are drawn for the guard.
const garde: Pose = { lean: 3, near: [34, 34], far: [-22, 14], armNear: [48, 38], armFar: [-50, 50], sword: 98, scarf: 20 };
put("fight", garde);
put("advance",
    { ...garde, near: [44, 32], far: [-28, 10], sword: 100 },
    { ...garde, near: [20, 26], far: [-10, 20], sword: 106 });
put("lunge",
    { ...garde, lean: -8, near: [30, 40], far: [-14, 26], armNear: [-30, 110], armFar: [-60, 40], sword: 118 },
    { ...garde, lean: 26, near: [66, 62], far: [-48, 2], armNear: [84, 4], armFar: [-70, 20], sword: 90, scarf: 60 });
put("parry", { ...garde, lean: -6, near: [28, 34], far: [-24, 18], armNear: [62, 50], sword: 176 });
put("hurt", { ...garde, lean: -22, near: [26, 10], far: [-6, 40], armNear: [70, 40], armFar: [40, 60], sword: 150, scarf: -30 });
put("ready", { ...stand, near: [10, 6], far: [-12, 4], armNear: [18, 20], sword: 60 });

// Struck: thrown on the back.
put("die",
    { lean: -28, near: [34, 20], far: [8, 30], armNear: [70, 20], armFar: [100, 20], scarf: -60 },
    { lean: -62, hip: [-2, 14], near: [78, 10], far: [66, 6], armNear: [60, 20], armFar: [120, 20], scarf: -100 },
    { lean: -86, hip: [0, 5], near: [88, 4], far: [84, 20], armNear: [-60, -10], armFar: [70, 10], scarf: -92 });

const heroFrames = Object.entries(poses).map(([name, pose]) => draw(name, pose));
const first = heroFrames.findIndex((f) => f.name === "fight");
export const HERO_FRAMES = heroFrames.length;
export const GUARD_LOOK = heroFrames.length - first; // from a hero's frame to the guard's
export const frames = [...heroFrames, ...Object.entries(poses).slice(first).map(([name, pose]) => draw(`g_${name}`, pose, true))];

if (import.meta.main) {
    const { encodePng } = await import("../../tools/screens/png.ts");
    const COLUMNS = 12, W = 19 * 6, H = 25 * 8, SCALE = 2;
    const rows = Math.ceil(frames.length / COLUMNS);
    const width = COLUMNS * W * SCALE, height = rows * H * SCALE;
    const data = new Uint8ClampedArray(width * height * 4);
    for (let i = 3; i < data.length; i += 4) data[i] = 255;
    const box = (x: number, y: number, w: number, h: number, v: number) => {
        for (let j = y * SCALE; j < (y + h) * SCALE; j++) for (let i = x * SCALE; i < (x + w) * SCALE; i++) {
            data.fill(v, (j * width + i) * 4, (j * width + i) * 4 + 3);
        }
    };
    frames.forEach((frame, n) => {
        const ox = (n % COLUMNS) * W + 8 * 6, oy = Math.floor(n / COLUMNS) * H + 23 * 8;
        box(ox - 48, oy, W - 6, 2, 90);
        if (/hang|climb/.test(frame.name)) box(ox + 12, oy - 88, 48, 3, 90);
        frame.cells.forEach((cell, i) => {
            const x = ox + (frame.x + (i % frame.w)) * 6, y = oy + (frame.y + Math.floor(i / frame.w)) * 8;
            for (let dot = 0; dot < 4; dot++) if (cell & (1 << dot)) box(x + (dot & 1) * 3, y + (dot >> 1) * 4, 3, 4, 215);
        });
    });
    await Bun.write(process.argv[2] ?? "strip.png", encodePng({ width, height, data }));
    console.log(frames.length, "frames,", frames.reduce((n, f) => n + 4 + Math.ceil(f.cells.length / 2), 0), "bytes,",
        "largest", Math.max(...frames.map((f) => f.w)), "x", Math.max(...frames.map((f) => f.h)));
    console.log(frames.map((f) => f.name).join(" "));
}
