// Duels with simulated players: bun games/polnoch/duel.ts [games] [policy...]
import { frames } from "./frames.ts";
import { Game } from "./play.ts";
import { rooms } from "./room.ts";

const name = (g: Game, what: string) => frames[g.get(what)].name;
export const setup = (seed: number, room = 5) => {
    const g = new Game(room);
    g.run(0.3);
    const level = rooms[room].guard![1];
    g.put("hero_x", { 11: 49, 12: 44, 13: 30, 15: 26, 16: 33, 17: 42, 22: 49, 23: 33 }[room] ?? 38); g.put("level", level); g.put("hero_y", 12 + 11 * level); g.put("dir", 1);
    g.put("seed", (seed * 37 + 1) & 255); g.put("seed", (seed * 101 + 7) & 255, 1);
    g.run(0.1);
    return g;
};
type Seen = { hero: string; guard: string; distance: number };
type Policy = (now: Seen, late: Seen, late2: Seen, random: () => number, at?: (n: number) => Seen) => string;
// Reaction in steps of 1/16 s: a parry is answered to what was seen REACTION ago.
const toward = (d: number) => (d > 11 ? "R" : "");
export const policies: Record<string, [number, Policy]> = {
    // just stands there
    passive: [0, () => ""],
    // walks up and hammers the strike key
    masher: [0, (now, _l, _k, random) => (now.distance > 11 ? "R" : random() < 0.5 ? "A" : "")],
    // parries what it notices, strikes when the guard is open
    good: [4, (now, late, before, random) =>
        late.guard === "g_lunge1" && before.guard !== "g_lunge1" ? "U" : late.guard === "g_hurt" && now.distance <= 11 ? "A" : late.guard === "g_hurt" ? "R" : random() < 0.02 && now.distance <= 11 ? "A" : toward(now.distance)],
    // waits a quarter of a second to see whether the blow is real; the one
    // after a feint always is
    patient: [4, (now, late, before, random, at) => {
        const lunge = (n: number) => at!(n).guard === "g_lunge1";
        const [begins, lasts] = [lunge(4) && !lunge(5), [4, 5, 6, 7].every(lunge) && !lunge(8)];
        const feint = [6, 7, 8, 9, 10, 11].some(lunge);
        return (begins && feint) || lasts ? "U" : late.guard === "g_lunge1" ? "" : policies.good[1](now, late, before, random);
    }],
    // keeps his place and lets the guard come
    waiting: [4, (now, late, before, random) => policies.good[1](now, late, before, random).replace("R", "")],
    slow: [6, (now, late, before, random) => policies.good[1](now, late, before, random)],
};
export function duel(policy: string, seed: number, limit = 60, room = 5) {
    const g = setup(seed, room), [reaction, play] = policies[policy];
    let r = seed * 7919 + 13;
    const random = () => (r = (r * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    const history: Seen[] = [];
    let result = "";
    g.onstep = () => {
        if (result) return;
        const now = { hero: name(g, "frame"), guard: name(g, "foe_frame"), distance: Math.abs(g.get("foe_x") - g.get("hero_x")) };
        history.push(now);
        if (g.get("dead")) result = "lost";
        else if (g.get("foe_dead") && !g.get("guard_next")) result = "won";
        else if (g.get("level") !== rooms[room].guard![1]) result = "fell";
        const at = (n: number) => history[Math.max(0, history.length - 1 - n)];
        g.keys(play(now, at(reaction), at(reaction + 1), random, at));
    };
    while (!result && g.time < limit) g.run(0.05);
    return { result: result || "none", time: g.time - 0.3, lives: g.get("lives"), x: g.get("hero_x"), stray: [...g.stray], work: Math.max(...g.gaps.slice(2)) };
}
if (import.meta.main) {
    const games = +(process.argv[2] ?? 30), names = process.argv.slice(3);
    for (const policy of names.length ? names : Object.keys(policies)) {
        const all = Array.from({ length: games }, (_, i) => duel(policy, i + 1, 60, +(process.env.ROOM ?? 6) - 1));
        const count = (r: string) => all.filter((d) => d.result === r).length;
        const times = all.map((d) => d.time).sort((a, b) => a - b);
        console.log(policy.padEnd(8), `won ${count("won")} lost ${count("lost")} fell ${count("fell")} none ${count("none")}`, `median ${times[games >> 1].toFixed(0)} s`,
            `lives left when won ${(all.filter((d) => d.result === "won").reduce((n, d) => n + d.lives, 0) / (count("won") || 1)).toFixed(1)}`, "work", Math.max(...all.map((d) => d.work)), all.flatMap((d) => d.stray).slice(0, 3));
    }
}
