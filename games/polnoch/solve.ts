// Proves that every room can be finished and that a living hero can always
// still reach the door: bun games/polnoch/solve.ts [room...]
// Tries the moves of a player from every place they lead to. The guard is out
// of the way; the blade is only waited for by the moves that start late.
import { isMainThread, parentPort, Worker } from "node:worker_threads";
import { frames } from "./frames.ts";
import { Game, symbols } from "./play.ts";
import { rooms, STOREY, TILE, TOP } from "./room.ts";

// Each move: [seconds, keys] phases. F is the arrow of the direction.
export const moves: Record<string, string> = {
    tap: "0.08:F", walk: "0.35:F", run: "0.8:F", careful: "1.6:AF",
    leap: "0.3:FU", "leap and go": "0.9:FU;0.3:F", "run and leap": "0.3:F;0.9:FU", "long run and leap": "0.6:F;0.9:FU", "run all the way": "2.6:F",
    "run, leap, run": "0.35:F;1:FU;1.5:F",
    stay: "2.4:",
    duck: "1.2:D", "long duck": "2.6:D",
    up: "2.2:U", "up and away": "1.15:U;0.7:F", down: "1:D", "down and let go": "1:D;0.2:;0.3:D",
};
const FLOOR = (level: number) => TOP + STOREY * level + STOREY - 1;
// On the carriage a place is counted from its edge: waiting brings the hero
// to any point of the way. `ride` is where the carriage was: x, dir, wait.
export interface State { x: number; level: number; map: string; lever?: boolean; ride?: [number, number, number] }
const key = (s: State) => `${s.ride ? `carriage+${s.x - s.ride[0]}` : s.x},${s.level},${s.map}${s.lever ? ",lever" : ""}`;

export function start(room: number): State {
    const [tile, level, dir] = rooms[room].start;
    return { x: tile * TILE + (dir > 0 ? 3 : 4), level, map: rooms[room].map.join("").replace(/./g, (c) => String(".=#~".indexOf(c))) };
}

const ready: [Game, ReturnType<Game["save"]>][] = [];
// Plays a move from a state in both directions; null if the hero dies.
export function play(room: number, from: State, side: "L" | "R", move: string, wait = 0): State | null | typeof WON {
    if (!ready[room]) {
        const g = new Game(room);
        g.run(0.5);
        ready[room] = [g, g.save()];
    }
    const [g, begin] = ready[room];
    g.load(begin);
    for (const [name, value] of [["hero_x", from.x], ["level", from.level], ["hero_y", FLOOR(from.level)], ["dir", side === "R" ? 1 : 255], ["foe_dead", 1], ["guard_x", 0], ["guard_next", 0], ["side_0", 0], ["side_1", 0]] as const) g.put(name, value);
    [...from.map].forEach((c, i) => g.put("map", +c, i));
    if (from.ride) ["carriage_x", "carriage_dir", "carriage_wait"].forEach((name, i) => g.put(name, from.ride![i]));
    if (from.lever) g.put("lever_x", 0);
    let dead = false;
    g.onstep = () => { if (g.get("dead")) dead = true; };
    g.run(0.1 + wait);
    for (const phase of moves[move].split(";")) {
        const [seconds, keys] = phase.split(":");
        g.keys(keys.replace("F", side));
        g.run(+seconds);
        if (dead) return null;
        if (g.get("room") !== room) return WON;
    }
    g.keys("");
    for (let i = 0; i < 40; i++) {
        g.run(0.2);
        if (dead) return null;
        if (g.get("room") !== room) return WON;
        if (!frames[g.get("frame")]) throw new Error(`no pose ${g.get("frame")}: room ${g.get("room")} ${JSON.stringify(from)} ${side} ${move}, now ${g.get("hero_x")},${g.get("level")}`);
        const pose = frames[g.get("frame")].name;
        const busy = [0, 1, 2, 3, 4].some((n) => g.vars[symbols.CRUMBS - symbols.VARS + n * 5 + 4]);
        if (pose.startsWith("hang")) { g.keys("D"); g.run(0.15); g.keys(""); continue; }
        if (pose.startsWith("stand") && !busy) break;
    }
    if (g.get("level") > 2) throw new Error(`lost: ${JSON.stringify(from)} ${side} ${move}, now ${g.get("hero_x")},${g.get("level")} ${frames[g.get("frame")]?.name}`);
    const map = Array.from({ length: 39 }, (_, i) => String(g.vars[symbols.MAP - symbols.VARS + i])).join("");
    const x = g.get("hero_x"), level = g.get("level");
    const riding = map[level * 13 + Math.floor(x / TILE)] === "0";
    return { x, level, map, ...(rooms[room].lever && !g.get("lever_x") ? { lever: true } : {}), ...(riding ? { ride: [g.get("carriage_x"), g.get("carriage_dir"), g.get("carriage_wait")] as [number, number, number] } : {}) };
}

// A move that ends in the next room has gone through the door.
const WON = "won";
type Job = { id: number; room: number; from: State; side: "L" | "R"; move: string; wait: number };
type Answer = { id: number; next: State | null | typeof WON };

if (!isMainThread) {
    parentPort!.on("message", (jobs: Job[]) => {
        parentPort!.postMessage(jobs.map(({ id, room, from, side, move, wait }): Answer => ({ id, next: play(room, from, side, move, wait) })));
    });
}

export async function solve(room: number, workers = 3) {
    const pool = Array.from({ length: workers }, () => new Worker(new URL(import.meta.url), { env: { ...process.env, NO_BUILD: "1" } }));
    const run = async (jobs: Job[]) => {
        const answers: Answer[] = [];
        let at = 0;
        await Promise.all(pool.map((worker) => new Promise<void>((done, fail) => {
            const next = () => {
                if (at >= jobs.length) { worker.removeAllListeners(); return done(); }
                worker.postMessage(jobs.slice(at, at += 20));
            };
            worker.on("message", (list: Answer[]) => { answers.push(...list); next(); });
            worker.on("error", fail);
            next();
        })));
        return answers.sort((a, b) => a.id - b.id);
    };
    const first = start(room), states = new Map([[key(first), first]]), from = new Map<string, string[]>();
    const way = new Map<string, string[]>([[key(first), []]]);
    const { carriage } = rooms[room], blades = rooms[room].blades ?? rooms[room].weights;
    const waits = carriage ? [0, 0.7, 1.4, 2.1, 2.8, 3.5, 4.2, 4.9, 5.6] : blades ? [0, 0.35, 0.7, 1.05, 1.4, 1.75] : [0];
    let deaths = 0, layer = [first];
    while (layer.length) {
        const jobs: Job[] = [];
        for (const s of layer) for (const side of ["L", "R"] as const) for (const move of Object.keys(moves)) {
            if (move === "stay") continue;
            // another moment of the swing, or of the carriage's way, may do
            for (const wait of waits) jobs.push({ id: jobs.length, room, from: s, side, move, wait });
        }
        layer = [];
        for (const { id, next } of await run(jobs)) {
            if (!next) { deaths++; continue; }
            const { from: s, side, move } = jobs[id], k = key(s), n = next === WON ? WON : key(next);
            from.set(n, [...(from.get(n) ?? []), k]);
            if (!way.has(n)) {
                way.set(n, [...way.get(k)!, `${side} ${move}`]);
                if (next !== WON) { states.set(n, next); layer.push(next); }
            }
        }
        if (states.size > 3000) throw new Error("too many places");
    }
    const good = new Set([WON]), stack = [WON];
    while (stack.length) for (const p of from.get(stack.pop()!) ?? []) if (!good.has(p)) { good.add(p); stack.push(p); }
    // Where the blade kills whoever stays, nobody is stuck.
    const doubtful = [...states.keys()].filter((k) => !good.has(k));
    const stay = await run(doubtful.map((k, id) => ({ id, room, from: states.get(k)!, side: "R", move: "stay", wait: 0 })));
    for (const worker of pool) worker.terminate();
    const stuck = doubtful.filter((_, id) => stay[id].next !== null);
    return { room, reached: [...states.values()], places: states.size, deaths, solution: way.get(WON) ?? null, stuck: stuck.map((k) => ({ at: k, way: way.get(k)! })) };
}
if (isMainThread && import.meta.main) {
    for (const n of process.argv.slice(2).map(Number)) {
        const begin = Date.now(), r = await solve(n - 1, +(process.env.WORKERS ?? 3));
        console.log(`${rooms[n - 1].name.split(".  ")[0]}: ${r.places} places, ${r.deaths} deaths, way: ${r.solution?.join(" > ") ?? "NONE"}; stuck: ${r.stuck.length} (${((Date.now() - begin) / 1000).toFixed(0)} s)`);
        for (const s of r.stuck.slice(0, 4)) console.log("   ", s.at, "<-", s.way.join(" > "));
    }
}
