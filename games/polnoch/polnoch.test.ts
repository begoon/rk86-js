// The room played by a bot with real keys: bun test games/polnoch
import { expect, test } from "bun:test";
import { frames } from "./frames.ts";
import { Game, symbols } from "./play.ts";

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
    // Lets go of a ledge first: the hero hangs there until a key is pressed.
    letGo() { this.keys(""); this.run(1.5); if (this.pose === "hang1") { this.keys("D"); this.run(0.3); } }
    stand() { this.keys(""); this.until("stand", () => this.pose.startsWith("stand"), 12); } // the bells at the door take a while
    // Puts the hero on a floor.
    place(x: number, level: number, dir: number) {
        this.stand();
        const memory = this.machine.memory;
        for (const [name, value] of [["HERO_X", x], ["LEVEL", level], ["HERO_Y", 12 + 11 * level], ["DIR", dir & 255]] as const) memory.write_raw(addressOf(name), value);
        this.run(0.2);
    }
}
const addressOf = (name: string) => symbols[name];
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
    b.keys("RU"); b.until("long leap", () => b.x >= 36); b.stand();
    expect(b.get("level")).toBe(1);
    b.keys("R"); b.until("right end", () => b.x >= 53); b.stand();
    b.keys("AR"); b.run(1.5); b.stand();
    expect(b.at).toEqual([59, 1]); // careful steps end at the edge
    b.keys("L"); b.until("turned", () => !b.right); b.stand();
    b.keys("U"); b.until("climbed to the top", () => b.get("level") === 0); b.stand();
    b.keys("L"); b.until("run-up", () => b.x <= 42); b.stand();
    b.keys("R"); b.until("run", () => b.pose.startsWith("run"));
    b.keys("RU"); b.until("leap to the door", () => b.x >= 66); b.stand();
    expect(b.at).toEqual([b.x, 0]);
    b.keys("U"); b.until("the door", () => b.get("level") === 2 && b.x === 28, 12);
    expect([...b.stray]).toEqual([]);
});

test("a standing leap crosses two tiles from any place near the edge", () => {
    const b = bot();
    for (const x of [49, 50, 51, 52, 53]) {
        b.place(x, 0, 1);
        b.keys("RU"); b.run(0.5); b.keys("R"); b.run(0.5); b.stand();
        expect([x, b.get("level")]).toEqual([x, 0]);
        expect(b.x).toBeGreaterThanOrEqual(66);
    }
});

test("running off an edge falls, a short fall is soft, two storeys are hard", () => {
    const b = bot();
    b.place(48, 0, -1);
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
    expect(b.at).toEqual([37, 1]);
});

test("down climbs over the edge and hangs, down again drops", () => {
    for (const dir of [1, -1]) {
        const b = bot();
        b.place(52, 0, dir);
        b.keys("D"); b.until("hang", () => b.pose === "hang1"); b.run(0.5);
        expect(b.pose).toBe("hang1");
        b.keys(""); b.run(0.2); b.keys("D"); b.run(0.6); b.stand();
        expect(b.at).toEqual([55, 1]);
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

test("АР2 leaves to the monitor", () => {
    const b = bot();
    b.machine.keyboard.onkeydown("F5"); b.run(0.2);
    b.machine.keyboard.onkeyup("F5"); b.run(1);
    expect(b.machine.cpu.pc).toBeGreaterThanOrEqual(0xf800);
    expect([b.machine.screen.width, b.machine.screen.height]).toEqual([78, 30]);
});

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
        if (i % 50 === 0) {
            b.onstep = () => {};
            b.letGo();
            const [x, level] = [[48, 0], [15, 0], [56, 1], [14, 1], [68, 0]][random(5)];
            b.place(x, level, random(2) ? 1 : -1);
            b.onstep = watch;
        }
        b.keys(["L", "R", "LU", "RU", "U", "D", "", "AL", "AR", "R", "L", "U"][random(12)]);
        b.run(0.05 + random(12) / 12);
    }
    b.letGo(); b.stand();
    expect([...visited].sort()).toEqual([0, 1, 2]);
    expect(frames.map((f) => f.name).filter((n) => !seen.has(n))).toEqual([]);
    expect([...b.stray]).toEqual([]);
}, 60000);
