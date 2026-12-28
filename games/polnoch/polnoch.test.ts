// The room played by a bot with real keys: bun test games/polnoch
import { expect, test } from "bun:test";
import { frames, HERO_FRAMES } from "./frames.ts";
import { duel, policies } from "./duel.ts";
import { Game, symbols } from "./play.ts";
import { solve } from "./solve.ts";

const STEP = 0.02;
class Bot extends Game {
    log: string[] = [];
    onstep = () => { this.log.push(`${this.pose}@${this.get("hero_x")},${this.get("level")}`); };
    get pose() { return frames[this.get("frame")].name; }
    get x() { return this.get("hero_x"); }
    get at() { return [this.x, this.get("level")]; }
    get right() { return this.get("dir") === 1; }
    until(what: string, done: () => boolean, limit = 5) {
        const end = this.time + limit;
        while (!done()) {
            if (this.time > end) throw new Error(`no "${what}": ${this.log.slice(-12).join(" ")}`);
            this.run(STEP);
        }
    }
    noGuard() {
        this.put("foe_dead", 1); this.put("guard_next", 0); this.put("foe_frame", frames.length - 1);
        this.put("foe_script", symbols.S_CORPSE & 255); this.put("foe_script", symbols.S_CORPSE >> 8, 1);
    }
    // Lets go of a ledge first: the hero hangs there until a key is pressed.
    letGo() { this.keys(""); this.run(1.5); if (this.pose === "hang1") { this.keys("D"); this.run(0.3); } }
    stand() { this.keys(""); this.until("stand", () => this.pose.startsWith("stand"), 12); } // the bells at the door take a while
    // Puts the hero on a floor.
    place(x: number, level: number, dir: number) {
        this.stand();
        for (const [name, value] of [["hero_x", x], ["level", level], ["hero_y", 12 + 11 * level], ["dir", dir & 255], ["side_0", 0], ["side_1", 0]] as const) this.put(name, value);
        this.noGuard();
        this.run(0.2);
    }
}
const bot = () => { const b = new Bot(); b.run(0.5); return b; };

test("the whole way to the door", () => {
    const b = bot();
    b.keys("L"); b.until("under the left ledge", () => b.x <= 22);
    b.stand();
    b.keys("U"); b.until("climbed to the middle", () => b.get("level") === 1);
    b.stand();
    expect(b.at).toEqual([16, 1]);
    b.keys("L"); b.until("run-up", () => b.x <= 10); b.stand();
    b.keys("R"); b.until("run", () => b.pose.startsWith("run"));
    b.keys("RU"); b.until("long leap", () => b.x >= 36); b.keys("");
    expect(b.get("level")).toBe(1);
    // the guard stands in the way: parry and strike
    expect(b.get("foe_dead")).toBe(0);
    b.put("lives", 20);
    const seen: string[] = [];
    b.until("the guard is beaten", () => {
        const now = { hero: b.pose, guard: frames[b.get("foe_frame")].name, distance: Math.abs(b.get("foe_x") - b.x) };
        seen.push(now.guard);
        const late = (n: number) => ({ ...now, guard: seen[Math.max(0, seen.length - 1 - n)] });
        b.keys(policies.good[1](now, late(12), late(15), () => 0.5));
        return b.get("foe_dead") === 1;
    }, 90);
    b.stand();
    b.keys("R"); b.until("right end", () => b.x >= 53); b.stand();
    b.keys("AR"); b.run(1.5); b.stand();
    expect(b.at).toEqual([59, 1]); // careful steps end at the edge
    b.keys("L"); b.until("turned", () => !b.right); b.stand();
    b.until("the blade has passed", () => (b.get("ticks") & 31) === 24);
    b.keys("U"); b.until("climbed to the top", () => b.get("level") === 0);
    b.keys("L"); b.until("run-up", () => b.x <= 42); b.stand();
    b.keys("R"); b.until("turned", () => b.right); b.stand();
    b.until("the blade", () => (b.get("ticks") & 31) === 28);
    b.keys("R"); b.until("run", () => b.pose.startsWith("run"));
    b.keys("RU"); b.run(1.5); b.stand(); // held: does not enter the door by itself
    expect(b.at).toEqual([b.x, 0]);
    b.run(0.1); b.keys("U"); b.until("the door", () => b.get("room") === 6 && b.x === 9, 12);
    expect([...b.stray]).toEqual([]);
});

test("a standing leap crosses two tiles from any place near the edge", () => {
    const b = bot();
    for (const x of [34, 33, 32, 31, 30]) {
        b.place(x, 0, -1);
        b.keys("LU"); b.run(0.5); b.keys("L"); b.run(0.5); b.stand();
        expect([x, b.get("level")]).toEqual([x, 0]);
        expect(b.x).toBeLessThanOrEqual(17);
    }
});

test("running off an edge falls, a short fall is soft, two storeys are hard", () => {
    const b = bot();
    b.place(42, 0, -1);
    b.keys("L"); b.until("fall", () => b.pose.startsWith("fall")); b.keys("");
    b.until("landed", () => b.get("level") >= 1 && !b.pose.startsWith("fall"));
    b.stand();
    expect(b.get("level")).toBe(2); // the middle floor is open there too
    expect(b.log.some((s) => s.startsWith("down@"))).toBe(true);
    b.place(56, 1, 1); b.log = [];
    b.keys("R"); b.until("fall", () => b.pose.startsWith("fall")); b.keys(""); b.run(0.5); b.stand();
    expect(b.get("level")).toBe(2);
    expect(b.log.some((s) => s.startsWith("down@"))).toBe(false);
});

test("a leap that is too short catches the ledge", () => {
    const b = bot();
    b.place(17, 1, 1);
    b.keys("RU"); b.until("hang", () => b.pose.startsWith("hang"), 2);
    b.until("climbed", () => b.get("level") === 1, 2); b.stand();
    expect(b.get("level")).toBe(1);
    expect(b.x).toBeGreaterThanOrEqual(37);
});

test("down climbs over the edge and hangs, down again drops", () => {
    for (const dir of [1, -1]) {
        const b = bot();
        b.place(58, 1, dir);
        b.keys("D"); b.until("hang", () => b.pose === "hang1"); b.run(0.5);
        expect(b.pose).toBe("hang1");
        b.keys(""); b.run(0.2); b.keys("D"); b.run(0.6); b.stand();
        expect(b.at).toEqual([61, 2]);
    }
});

test("up reaches the ledge from anywhere near it", () => {
    const b = bot();
    for (let x = 14; x <= 23; x++) {
        b.place(x, 2, -1);
        b.keys("U"); b.run(1.6); b.stand();
        expect([x, ...b.at]).toEqual([x, 16, 1]);
    }
});

test("up climbs back after down", () => {
    const b = bot();
    b.place(16, 1, -1);
    b.keys("D"); b.until("hang", () => b.pose === "hang1"); b.keys("U");
    b.until("back", () => b.get("level") === 1); b.stand();
    expect(b.at).toEqual([16, 1]);
});

const reborn = (b: Bot) => b.until("a new start", () => b.get("dead") === 0 && b.x === 28 && b.get("level") === 2, 4);

test("the blade kills on the floor, in a leap and on the ledge, then the room starts again", () => {
    const b = bot();
    b.place(52, 0, 1);
    b.until("hit", () => b.get("dead") === 1, 3);
    b.until("lying", () => b.pose === "die3");
    expect(b.at).toEqual([52, 0]);
    const died = b.time; reborn(b);
    expect(b.time - died).toBeLessThan(1.5);
    // in the air: the body falls to the floor two storeys below
    const floors = new Set<number>();
    for (let phase = 4; phase < 17; phase++) {
        b.place(45, 0, 1);
        b.until("a bad moment", () => (b.get("ticks") & 31) === phase);
        b.keys("RU"); b.until("hit", () => b.get("dead") === 1, 3); b.keys("");
        b.until("lying", () => b.pose === "die3");
        floors.add(b.get("level"));
        reborn(b);
    }
    expect([...floors].sort()).toEqual([0, 1, 2]);
    // on the ledge, half way up
    for (let phase = 0; phase < 32; phase += 2) {
        b.place(56, 1, -1);
        b.until("phase", () => (b.get("ticks") & 31) === phase);
        b.keys("U"); b.run(2.2); b.keys("");
        if (b.get("dead")) b.until("lying", () => b.pose === "die3" || b.get("dead") === 0);
        reborn(b); // the blade reaches the spot after the climb as well
    }
});

test("hanging by the blade is safe, climbing takes a good moment", () => {
    let alive = 0;
    for (let phase = 0; phase < 32; phase++) {
        const b = bot();
        b.place(55, 1, -1);
        b.keys("U"); b.until("jump", () => b.pose.startsWith("hang")); b.keys(""); b.run(2.4);
        expect([b.pose, b.get("dead")]).toEqual(["hang1", 0]);
        b.until("phase", () => (b.get("ticks") & 31) === phase);
        b.keys("U"); b.until("up", () => b.get("level") === 0 || b.get("dead") === 1); b.keys("L"); b.run(0.4);
        if (!b.get("dead")) alive++;
    }
    expect(alive).toBeGreaterThanOrEqual(14);
    expect(alive).toBeLessThanOrEqual(24);
}, 30000);

test("the leap under the blade is possible for a third of the swing", () => {
    const outcome = (x: number, phase: number) => {
        const b = bot();
        b.place(x, 0, 1);
        b.until("phase", () => (b.get("ticks") & 31) === phase);
        b.keys("RU"); b.run(0.5); b.keys("R"); b.run(0.8);
        return b.get("level") === 0 && b.get("dead") === 0 && b.x >= 66;
    };
    const ok = Array.from({ length: 32 }, (_, phase) => outcome(45, phase)).filter(Boolean).length;
    expect(ok).toBeGreaterThanOrEqual(8);
    expect(ok).toBeLessThanOrEqual(16);
}, 30000);

test("the blade passes over the platform by the door", () => {
    const b = bot();
    b.place(66, 0, 1); b.run(5);
    expect([b.get("dead"), ...b.at]).toEqual([0, 66, 0]);
});

test("doors lead from room to room, a death starts the same room again", () => {
    const b = new Bot(0);
    b.run(0.5);
    b.keys("RU"); b.until("over the pit", () => b.x > 30); b.stand();
    b.keys("R"); b.until("under the ledge", () => b.x >= 40); b.stand();
    b.keys("U"); b.until("climbed", () => b.get("level") === 1); b.stand();
    b.keys("R"); b.until("the door", () => b.x >= 67); b.stand();
    b.run(0.1); b.keys("U"); b.until("room 2", () => b.get("room") === 1, 6); b.run(0.5);
    expect(b.at).toEqual([9, 2]);
    b.keys(""); b.machine.keyboard.onkeydown("Digit1"); b.run(0.2); b.machine.keyboard.onkeyup("Digit1"); b.run(1);
    expect([b.get("room"), ...b.at]).toEqual([0, 9, 2]);
    b.keys("R"); b.until("spikes", () => b.get("dead") === 1); b.keys("");
    b.until("again", () => b.get("dead") === 0 && b.x === 9, 4);
    expect(b.get("room")).toBe(0);
    expect([...b.stray]).toEqual([]);
});

test("rotten boards hold for half a second, then fall", () => {
    const b = new Bot(2);
    b.run(0.5);
    const tile = (n: number) => b.vars[symbols.MAP - symbols.VARS + n];
    expect([1, 2, 3, 4, 5, 6].map(tile)).toEqual([1, 1, 3, 3, 3, 0]);
    b.place(27, 0, 1);
    b.until("cracks", () => tile(4) === 4, 1);
    const cracked = b.time;
    b.until("falls", () => tile(4) === 0, 2);
    expect(b.time - cracked).toBeGreaterThan(0.4);
    expect(b.time - cracked).toBeLessThan(0.8);
    b.until("the hero falls too", () => b.get("dead") === 1, 3); // to the spikes
    b.until("the boards are back", () => b.get("dead") === 0 && tile(4) === 3, 4);
    expect([...b.stray]).toEqual([]);
});

test("the carriage carries the hero, standing or hanging", () => {
    const b = new Bot(6);
    b.run(0.5);
    b.until("the carriage at the left", () => b.get("carriage_x") === 18 && b.get("carriage_wait") > 9, 8);
    b.keys("R"); b.until("aboard", () => b.x >= 19); b.stand();
    const place = b.x - b.get("carriage_x");
    expect(place).toBeGreaterThanOrEqual(0);
    expect(place).toBeLessThan(6);
    b.until("the other side", () => b.get("carriage_x") === 54, 6);
    expect([b.x - b.get("carriage_x"), b.get("level"), b.get("dead")]).toEqual([place, 1, 0]);
    // over the free edge, hanging
    b.put("hero_x", 55); b.run(0.1);
    b.keys("D"); b.until("hang", () => b.pose === "hang1", 3); b.keys("");
    const hanging = b.x - b.get("carriage_x");
    b.until("half way", () => b.get("carriage_x") === 36, 8);
    expect([b.pose, b.x - b.get("carriage_x")]).toEqual(["hang1", hanging]);
    b.run(0.1); b.keys("U"); b.until("up again", () => b.get("level") === 1, 3); b.stand();
    expect(b.get("dead")).toBe(0);
    expect([...b.stray]).toEqual([]);
});

test("a duck lets the blade pass over, standing does not", () => {
    for (const [keys, dead] of [["D", 0], ["", 1]] as const) {
        const b = new Bot(7);
        b.run(0.5); b.place(25, 1, 1);
        b.until("the blade is away", () => (b.get("ticks") & 15) === 8);
        b.put("hero_x", 25);
        b.keys(keys);
        let died = 0;
        const watch = b.onstep;
        b.onstep = () => { watch(); died ||= b.get("dead"); };
        b.run(3);
        expect([keys, died]).toEqual([keys, dead]);
    }
});

test("the solver: the third room can be finished and has no dead ends", async () => {
    const result = await solve(2, 3);
    expect(result.solution).not.toBeNull();
    expect(result.stuck).toEqual([]);
}, 60000);

test("the guard of the fifth room can be beaten too", () => {
    const won = Array.from({ length: 16 }, (_, i) => duel("good", i + 1, 60, 4)).filter((d) => d.result === "won").length;
    expect(won).toBeGreaterThanOrEqual(7);
}, 60000);

test("the blade kills the guard too", () => {
    const b = new Bot(15);
    b.run(0.5); b.put("foe_x", 56);
    b.until("the guard is cut", () => b.get("foe_dead") === 1, 20);
    b.run(0.5);
    expect([frames[b.get("foe_frame")].name, b.get("foe_lives"), b.get("dead")]).toEqual(["g_die3", 0, 0]);
    expect([...b.stray]).toEqual([]);
});

test("a rotten board drops the guard, and he does not get up", () => {
    const b = new Bot(16);
    b.run(0.5); b.put("foe_x", 45); b.put("hero_x", 33); b.put("lives", 20);
    b.until("he falls", () => b.get("foe_level") === 2, 10);
    b.run(1);
    expect([frames[b.get("foe_frame")].name, b.get("foe_level"), b.get("foe_y"), b.get("foe_dead")]).toEqual(["g_die3", 2, 34, 1]);
    expect([b.get("level"), b.get("dead")]).toEqual([1, 0]);
    expect([...b.stray]).toEqual([]);
});

test("the hero falls through a board in the middle of a fight, alive", () => {
    const b = new Bot(16);
    b.run(0.5); b.put("hero_x", 45); b.put("foe_x", 62); b.put("lives", 20);
    b.until("he falls", () => b.get("level") === 2, 3);
    b.stand();
    expect([b.get("dead"), b.get("hero_y")]).toEqual([0, 34]);
});

test("the second guard comes through the door, which is shut until then", () => {
    const b = new Bot(14);
    b.run(0.5); b.put("hero_x", 68);
    b.put("foe_dead", 1); b.put("foe_lives", 0); b.put("foe_script", symbols.S_FALLEN & 255); b.put("foe_script", symbols.S_FALLEN >> 8, 1);
    b.run(0.2); b.keys("U"); b.run(0.5); b.keys("");
    expect(b.get("room")).toBe(14);
    b.put("hero_x", 30);
    b.until("the second one", () => b.get("foe_dead") === 0, 3);
    expect([b.get("foe_x"), b.get("foe_level"), b.get("foe_lives"), b.get("guard_next")]).toEqual([69, 2, 3, 0]);
    // the first one still lies where he fell
    const body = b.machine.memory.buf.slice(0x5400 + 33 * 78 + 48, 0x5400 + 33 * 78 + 60);
    expect([...body].some((c: number) => c)).toBe(true);
    b.noGuard(); b.run(0.2); b.stand(); b.put("hero_x", 68); b.run(0.2);
    b.keys("U"); b.until("the door", () => b.get("room") === 15, 6);
    expect([...b.stray]).toEqual([]);
});

test("the flask gives back one life, and waits while there are three", () => {
    const b = new Bot(14);
    b.run(0.5); b.place(14, 1, -1);
    b.keys("L"); b.until("at the flask", () => b.x <= 9); b.stand();
    expect([b.get("lives"), b.get("flask_x")]).toEqual([3, 8]);
    b.put("lives", 1); b.run(0.4);
    expect([b.get("lives"), b.get("flask_x")]).toEqual([2, 0]);
    b.put("lives", 1); b.run(0.4);
    expect(b.get("lives")).toBe(1);
    // erased from the room and from both screens
    b.keys("R"); b.run(1); b.stand();
    for (const at of [0x5400, 0x6000, 0x6b00]) expect([21, 22].flatMap((y) => [8, 9].map((x) => b.machine.memory.buf[at + y * 78 + x]))).toEqual([0, 0, 0, 0]);
    expect([...b.stray]).toEqual([]);
});

test("each guard asks for his own way of fighting", () => {
    const wins = (policy: string, room: number) => Array.from({ length: 16 }, (_, i) => duel(policy, i + 1, 60, room - 1)).filter((d) => d.result === "won").length / 16;
    expect(wins("good", 13)).toBeGreaterThan(0.85); // the recruit
    expect(wins("good", 14)).toBeGreaterThan(0.35); // the duellist
    expect(wins("masher", 14)).toBeLessThan(0.3);
    expect(wins("patient", 18)).toBeGreaterThan(wins("good", 18)); // the trickster
    expect(wins("patient", 19)).toBeGreaterThan(0.2); // the captain
    expect(wins("masher", 19)).toBe(0);
}, 90000);

test("a weight crushes on the tick, stops whoever walks into it, and lets pass in time", () => {
    // under it
    const under = new Bot(19);
    under.run(0.5); under.place(27, 1, 1);
    under.until("crushed", () => under.get("dead") === 1, 3);
    expect(under.get("ticks") & 31).toBe(0);
    // it stands on the floor: no way through
    const b = new Bot(19);
    b.run(0.5); b.place(15, 1, 1);
    b.until("it has just fallen", () => (b.get("ticks") & 31) === 1, 3);
    b.keys("R"); b.run(0.6);
    expect([b.get("dead"), b.get("level")]).toEqual([0, 1]);
    expect(b.x).toBeLessThanOrEqual(22);
    // it is up: run
    b.stand(); b.put("hero_x", 15);
    b.until("it is up", () => (b.get("ticks") & 31) === 17, 3);
    b.keys("R"); b.until("past it", () => b.x > 31, 1.5); b.stand();
    expect(b.get("dead")).toBe(0);
    expect([...b.stray]).toEqual([]);
});

test("a weight crushes the guard too", () => {
    const b = new Bot(23);
    b.run(0.5); b.put("foe_x", 27);
    b.until("crushed", () => b.get("foe_dead") === 1, 3);
    expect([b.get("foe_lives"), b.get("dead")]).toEqual([0, 0]);
});

test("the door is barred until the lever is pulled", () => {
    const b = new Bot(20);
    const door = () => Array.from({ length: 9 }, (_, y) => b.machine.memory.buf[0x5400 + (25 + y) * 78 + 68]).join();
    b.run(0.5);
    const barred = door();
    b.place(68, 2, 1);
    b.keys("U"); b.run(1); b.letGo(); b.stand();
    expect([b.get("room"), b.get("lever_x")]).toEqual([20, 15]);
    b.place(17, 0, -1);
    b.keys("U"); b.run(0.4); b.stand();
    expect(b.get("lever_x")).toBe(0);
    expect(door()).not.toBe(barred);
    for (const at of [0x6000, 0x6b00]) expect(Array.from({ length: 9 }, (_, y) => b.machine.memory.buf[at + (25 + y) * 78 + 68]).join()).toBe(door());
    b.place(68, 2, 1);
    b.keys("U"); b.until("the door", () => b.get("room") === 21, 6);
    // a new attempt bars it again
    const again = new Bot(20);
    again.run(0.5); again.put("lever_x", 0); again.place(45, 2, 1);
    again.until("crushed", () => again.get("dead") === 1, 3);
    again.until("a new start", () => again.get("dead") === 0, 4);
    expect(again.get("lever_x")).toBe(15);
    expect([...b.stray, ...again.stray]).toEqual([]);
});

test("the last lever stops the clock, Space starts from the first room", () => {
    const b = new Bot(23);
    b.run(0.5); b.place(68, 1, 1);
    b.keys("U"); b.run(0.3); b.keys("");
    b.run(3);
    const steps = b.steps, ticks = b.get("ticks");
    b.run(2);
    expect([b.steps, b.get("ticks")]).toEqual([steps, ticks]); // time stands still
    const { screen, memory } = b.machine;
    expect([screen.width, screen.height]).toEqual([78, 36]);
    const line = [0x6000, 0x6b00].map((at) => String.fromCharCode(...memory.buf.slice(at + 35 * 78 + 6, at + 35 * 78 + 10)));
    expect(line).toContain("~asy");
    b.run(3); // the bells and the tune
    b.keys("A"); b.run(0.3); b.keys(""); b.until("the first room", () => b.steps > steps + 5, 3);
    expect([b.get("room"), b.x, b.get("level")]).toEqual([0, 9, 2]);
    expect([...b.stray]).toEqual([]);
});

// Ticks of every pulse of the two voices, by slices of the tune.
function listen(g: Game, slices: number) {
    const { cpu, memory, runner } = g.machine, from = symbols.PLAY_SLICE;
    const [high, low] = Array.from({ length: 120 }, (_, i) => from + i).filter((at) => memory.buf[at] === 0xfb);
    const heard: { begin: number; end: number; high: number[]; low: number[] }[] = [];
    const instruction = cpu.instruction;
    let inside = false;
    cpu.instruction = () => {
        const now = runner.total_ticks, last = heard.at(-1)!;
        if (cpu.pc === from) { heard.push({ begin: now, end: 0, high: [], low: [] }); inside = true; }
        else if (inside && cpu.pc === high) last.high.push(now);
        else if (inside && cpu.pc === low) last.low.push(now);
        else if (inside && memory.buf[cpu.pc] === 0xc9 && cpu.pc < from + 120) { last.end = now; inside = false; }
        return instruction();
    };
    while (heard.length <= slices) g.run(0.05);
    return heard.slice(0, slices);
}

test("the title plays in tune and in time, Space starts the game", () => {
    const g = new Game(0, true);
    const heard = listen(g, 256);
    const pitch = (at: number[]) => (g.machine.runner.FREQ * (at.length - 1)) / (at.at(-1)! - at[0]);
    const cents = (a: number, b: number) => Math.abs(1200 * Math.log2(a / b));
    // the first bar: E5 E5 E5 D5 C5 C5 B4 B4 over A2 E3 A3 E3
    const melody = [659.3, 659.3, 659.3, 587.3, 523.3, 523.3, 493.9, 493.9], bass = [110, 164.8, 220, 164.8];
    for (let i = 0; i < 16; i++) {
        expect(cents(pitch(heard[i].high), melody[i >> 1])).toBeLessThan(20);
        expect(cents(pitch(heard[i].low), bass[(i >> 1) & 3])).toBeLessThan(20);
    }
    // no slice is late, and the picture takes little of the time
    const gaps = heard.slice(1).map((h, i) => h.begin - heard[i].end), lengths = heard.map((h) => h.end - h.begin);
    expect(Math.max(...gaps) / g.machine.runner.FREQ).toBeLessThan(0.02);
    expect(Math.min(...lengths) / g.machine.runner.FREQ).toBeGreaterThan(0.115);
    expect(Math.max(...lengths) / g.machine.runner.FREQ).toBeLessThan(0.135);
    expect(g.steps).toBe(0);
    g.keys("A"); g.run(0.3); g.keys(""); g.run(0.5);
    expect(g.steps).toBeGreaterThan(3);
    expect([g.get("room"), g.get("hero_x"), g.get("dead")]).toEqual([0, 9, 0]);
    expect([...g.stray]).toEqual([]);
}, 30000);

test("АР2 leaves to the monitor", () => {
    const b = bot();
    b.machine.keyboard.onkeydown("F5"); b.run(0.2);
    b.machine.keyboard.onkeyup("F5"); b.run(1);
    expect(b.machine.cpu.pc).toBeGreaterThanOrEqual(0xf800);
    expect([b.machine.screen.width, b.machine.screen.height]).toEqual([78, 30]);
});

test("in a duel the skill decides", () => {
    const wins = (policy: string, n: number) => Array.from({ length: n }, (_, i) => duel(policy, i + 1)).filter((d) => d.result === "won").length / n;
    expect(wins("passive", 6)).toBe(0);
    const masher = wins("masher", 30), good = wins("good", 30);
    expect(good).toBeGreaterThan(0.55);
    expect(masher).toBeLessThan(0.45);
}, 60000);

test("the guard keeps to his floor, and a new attempt brings him back", () => {
    const b = bot();
    b.run(3);
    expect([b.get("foe_x"), b.get("foe_level"), frames[b.get("foe_frame")].name]).toEqual([54, 1, "g_ready"]);
    b.put("hero_x", 40); b.put("level", 1); b.put("hero_y", 23); b.put("dir", 1);
    b.until("killed", () => b.get("dead") === 1, 30);
    b.until("a new start", () => b.get("dead") === 0 && b.get("level") === 2, 4); b.run(0.2);
    expect([b.get("foe_x"), b.get("foe_lives"), b.get("lives")]).toEqual([54, 3, 3]);
});

test("random duels never break the rules", () => {
    const b = bot();
    let seed = 3;
    const random = (n: number) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff, (seed >> 12) % n);
    const seen = new Set<string>();
    b.onstep = () => {
        const x = b.x, foe = b.get("foe_x"), level = b.get("level");
        seen.add(b.pose); seen.add(frames[b.get("foe_frame")].name);
        const fighting = b.get("frame") >= HERO_FRAMES - 11;
        if (foe < 36 || foe > 59 || b.get("foe_level") !== 1 || b.get("foe_y") !== 23) throw new Error(`the guard is lost: ${foe}`);
        if (b.get("lives") > 3 || b.get("foe_lives") > 3) throw new Error("lives");
        if (x < 9 || x > 68 || (fighting && !b.get("dead") && b.get("hero_y") !== 12 + 11 * level)) throw new Error(`lost: ${b.pose} ${x} ${level}`);
    };
    for (let i = 0; i < 60; i++) {
        b.letGo();
        b.until("standing", () => b.pose.startsWith("stand") || b.pose.startsWith("ready") || b.pose === "fight", 12);
        b.put("hero_x", [37, 44, 58][random(3)]); b.put("level", 1); b.put("hero_y", 23);
        b.run(0.1);
        for (let j = 0; j < 14; j++) { b.keys(["A", "A", "U", "R", "L", "", "RU", "D"][random(8)]); b.run(0.1 + random(5) / 10); }
    }
    expect(frames.slice(HERO_FRAMES - 11).map((f) => f.name).filter((n) => !seen.has(n))).toEqual([]);
    expect([...b.stray]).toEqual([]);
}, 60000);

test("random keys never lose the hero", () => {
    const b = bot();
    let seed = 7;
    const random = (n: number) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff, (seed >> 12) % n);
    const visited = new Set<number>();
    const seen = new Set<string>();
    b.onstep = () => {
        const [x, level] = b.at, y = b.get("hero_y"), floor = 12 + 11 * level, pose = b.pose;
        visited.add(level); seen.add(pose);
        const falling = pose.startsWith("fall") || pose.startsWith("hang");
        if (x < 9 || x > 68 || level > 2 || (falling ? y < floor || y >= floor + 11 : y !== floor)) throw new Error(`lost: ${pose} ${x},${y} level ${level}`);
    };
    const watch = b.onstep;
    for (let i = 0; i < 700; i++) {
        b.noGuard();
        if (i % 50 === 0) {
            b.onstep = () => {};
            b.letGo();
            const [x, level] = [[42, 0], [15, 0], [56, 1], [14, 1], [68, 0]][random(5)];
            b.place(x, level, random(2) ? 1 : -1);
            b.onstep = watch;
        }
        b.keys(["L", "R", "LU", "RU", "U", "D", "", "AL", "AR", "R", "L", "U"][random(12)]);
        b.run(0.05 + random(12) / 12);
    }
    b.letGo(); b.stand();
    expect([...visited].sort()).toEqual([0, 1, 2]);
    expect(frames.slice(0, HERO_FRAMES - 11).map((f) => f.name).filter((n) => n !== "down" && !seen.has(n))).toEqual([]);
    expect([...b.stray]).toEqual([]);
}, 60000);
