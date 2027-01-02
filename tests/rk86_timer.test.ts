import { expect, test } from "bun:test";
import { Timer } from "../src/lib/core/rk86_timer.js";
import { TimerSound } from "../src/lib/core/rk86_timer_sound.js";

const MODE_0 = 0xb0;
const MODE_2 = 0xb4;
const MODE_3 = 0xb6;

function load(timer: Timer, control: number, count: number, time: number): void {
    timer.write(3, control, time);
    timer.write(2, count & 0xff, time);
    timer.write(2, count >> 8, time);
}

// Changes of counter 2 as [tick, level].
function changes(timer: Timer, until: number): [number, number][] {
    const out: [number, number][] = [];
    timer.advance(2, until, (time) => out.push([time, timer.level(2)]));
    return out;
}

const word = (timer: Timer, counter: number, time: number) => timer.read(counter, time) | (timer.read(counter, time) << 8);

test("mode 3 is a square wave, with the odd tick in its high half", () => {
    const timer = new Timer();
    load(timer, MODE_3, 101, 0);
    expect(changes(timer, 260)).toEqual([[52, 0], [102, 1], [153, 0], [203, 1], [254, 0]]);
});

test("a new count in mode 3 waits for the end of the half cycle", () => {
    const timer = new Timer();
    load(timer, MODE_3, 200, 0);
    timer.write(2, 100, 30);
    timer.write(2, 0, 30);
    expect(changes(timer, 210)).toEqual([[101, 0], [151, 1], [201, 0]]);
});

test("mode 2 is low for one tick of every period", () => {
    const timer = new Timer();
    load(timer, MODE_2, 100, 0);
    expect(changes(timer, 205)).toEqual([[100, 0], [101, 1], [200, 0], [201, 1]]);
});

test("mode 0 goes high when the count runs out, and the gate holds it", () => {
    const timer = new Timer();
    load(timer, MODE_0, 1000, 0);
    expect(timer.level(2)).toBe(0);
    timer.set_gate(2, false, 401);
    expect(word(timer, 2, 5000)).toBe(600);
    timer.set_gate(2, true, 10_000);
    expect(changes(timer, 20_000)).toEqual([[10_600, 1]]);
});

test("the gate stops mode 3 high and starts it anew", () => {
    const timer = new Timer();
    load(timer, MODE_3, 200, 0);
    timer.set_gate(2, false, 150);
    expect(timer.level(2)).toBe(1);
    expect(changes(timer, 1000)).toEqual([]);
    timer.set_gate(2, true, 1000);
    expect(changes(timer, 1210)).toEqual([[1101, 0], [1201, 1]]);
});

test("a latched value stays until both bytes are read", () => {
    const timer = new Timer();
    load(timer, MODE_2, 0x1234, 0);
    timer.write(3, 0x80, 0x35);
    expect(word(timer, 2, 900)).toBe(0x1200);
    expect(word(timer, 2, 0x35)).toBe(0x1200);
});

test("nobody listening gives the same state as listening to every change", () => {
    for (const count of [89, 200, 1285, 0x10000 - 1]) {
        const [quiet, heard] = [new Timer(), new Timer()];
        for (const timer of [quiet, heard]) load(timer, MODE_3, count, 0);
        for (const time of [77, 5000, 5001, 123_456, 1_000_000]) {
            changes(heard, time);
            expect(quiet.export(time)).toEqual(heard.export(time));
        }
    }
});

test("a period too short to hear is its average level", () => {
    const timer = new Timer();
    load(timer, MODE_3, 5, 0);
    expect(changes(timer, 100_000)).toEqual([]);
    expect(timer.level(2)).toBe(0.6);
});

test("a counter nobody programmed runs, so games take random numbers from it", () => {
    const timer = new Timer();
    const seen = new Set<number>();
    for (let time = 1000; time < 200_000; time += 777) seen.add(timer.read(1, time) ^ timer.read(1, time + 24));
    expect(seen.size).toBeGreaterThan(100);
});

test("a snapshot goes on from another time", () => {
    const timer = new Timer();
    load(timer, MODE_3, 200, 0);
    const copy = new Timer();
    copy.import(JSON.parse(JSON.stringify(timer.export(130))), 50_000);
    expect(changes(copy, 50_200)).toEqual(changes(timer, 330).map(([time, level]) => [time + 49_870, level]));
});

test("the speaker sounds only with bits 1 and 2 of port C", () => {
    const timer = new Timer();
    const sound = new TimerSound(timer);
    const edges: [number, number][] = [];
    sound.out = (level, time) => edges.push([time, level]);
    load(timer, MODE_3, 200, 0);
    sound.port_c(0, 10);
    sound.sync(1000);
    expect(edges).toEqual([]);
    sound.port_c(6, 1000);
    sound.sync(1310);
    sound.port_c(0, 1310);
    sound.sync(5000);
    expect(edges).toEqual([[1000, 1], [1101, 0], [1201, 1], [1301, 0]]);
});
