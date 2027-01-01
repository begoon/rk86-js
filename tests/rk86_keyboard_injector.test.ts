import { expect, test } from "bun:test";

import { type SequenceAction, KeyboardInjector, convert_keyboard_sequence, monitor_go_sequence } from "../src/lib/core/rk86_keyboard_injector.js";

const sequence: SequenceAction[] = [
    { keys: [68, 188, 70, 70, 70], duration: 100, action: "press" },
    { keys: [13], duration: 100, action: "press" },
    { keys: 0, duration: 300, action: "pause" },
    { keys: [17, 67], duration: 100, action: "down" },
    { keys: [67, 17], duration: 100, action: "up" },
];

test("convert_keyboard_sequence", () => {
    const expected: SequenceAction[] = [
        { keys: [68], duration: 100, action: "down" },
        { keys: [68], duration: 100, action: "up" },
        { keys: [188], duration: 100, action: "down" },
        { keys: [188], duration: 100, action: "up" },
        { keys: [70], duration: 100, action: "down" },
        { keys: [70], duration: 100, action: "up" },
        { keys: [70], duration: 100, action: "down" },
        { keys: [70], duration: 100, action: "up" },
        { keys: [70], duration: 100, action: "down" },
        { keys: [70], duration: 100, action: "up" },
        { keys: [13], duration: 100, action: "down" },
        { keys: [13], duration: 100, action: "up" },
        { keys: [0], duration: 300, action: "pause" },
        { keys: [17, 67], duration: 100, action: "down" },
        { keys: [67, 17], duration: 100, action: "up" },
    ];
    expect(convert_keyboard_sequence(sequence)).toEqual(expected);
});

test("string keys", () => {
    const result = convert_keyboard_sequence([
        { keys: "KeyG Enter", duration: 100, action: "press" },
    ]);
    expect(result).toEqual([
        { keys: ["KeyG"], duration: 100, action: "down" },
        { keys: ["KeyG"], duration: 100, action: "up" },
        { keys: ["Enter"], duration: 100, action: "down" },
        { keys: ["Enter"], duration: 100, action: "up" },
    ]);
});

test("comma-separated string keys", () => {
    const result = convert_keyboard_sequence([
        { keys: "KeyA, KeyB", duration: 50, action: "down" },
    ]);
    expect(result).toEqual([
        { keys: ["KeyA", "KeyB"], duration: 50, action: "down" },
    ]);
});

test("string array keys", () => {
    const result = convert_keyboard_sequence([
        { keys: ["KeyG", "Enter"], duration: 100, action: "press" },
    ]);
    expect(result).toEqual([
        { keys: ["KeyG"], duration: 100, action: "down" },
        { keys: ["KeyG"], duration: 100, action: "up" },
        { keys: ["Enter"], duration: 100, action: "down" },
        { keys: ["Enter"], duration: 100, action: "up" },
    ]);
});

function recorder() {
    const log: string[] = [];
    const clock = { total_ticks: 0, TICKS_PER_WALL_MS: 1000 };
    const keyboard = {
        onkeydown: (code: string) => void log.push(`${clock.total_ticks / 1000} +${code}`),
        onkeyup: (code: string) => void log.push(`${clock.total_ticks / 1000} -${code}`),
        reset: () => void log.push(`${clock.total_ticks / 1000} reset`),
    };
    const injector = new KeyboardInjector(keyboard, clock);
    const run_to = (ms: number) => {
        clock.total_ticks = ms * 1000;
        injector.tick();
    };
    return { log, injector, run_to };
}

test("KeyboardInjector types on the CPU clock, not on the wall clock", async () => {
    const { log, injector, run_to } = recorder();
    injector.inject([{ keys: [], duration: 500, action: "pause" }, ...monitor_go_sequence(0)]);
    await Bun.sleep(20);
    run_to(499);
    expect(log).toEqual([]);
    for (const ms of [500, 600, 700, 800, 900]) run_to(ms);
    expect(injector.pending).toBe(true);
    run_to(1000);
    expect(injector.pending).toBe(false);
    const order = log.filter((line, i) => log.findIndex((l) => l.split(" ")[1] === line.split(" ")[1]) === i);
    expect(order).toEqual(["500 +KeyG", "600 -KeyG", "700 +Digit0", "800 -Digit0", "900 +Enter", "1000 -Enter"]);
});

test("KeyboardInjector holds a key down through a keyboard reset", () => {
    const { log, injector, run_to } = recorder();
    injector.inject([{ keys: "KeyG", duration: 100, action: "press" }]);
    run_to(0);
    run_to(50);
    expect(log).toEqual(["0 +KeyG", "50 +KeyG"]);
});

test("KeyboardInjector: a new sequence replaces the one being typed", () => {
    const { log, injector, run_to } = recorder();
    injector.inject([{ keys: "KeyA", duration: 100, action: "press" }]);
    run_to(0);
    injector.inject([{ keys: "KeyB", duration: 100, action: "press" }]);
    run_to(0);
    run_to(100);
    expect(log).toEqual(["0 +KeyA", "0 reset", "0 +KeyB", "100 +KeyB", "100 -KeyB"]);
    injector.cancel();
    expect(log.length).toBe(5);
});
