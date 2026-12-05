import { describe, expect, test } from "bun:test";
import { LEAD_S, SoundClock } from "../src/lib/web/sound";

const FREQ = 1_000_000;

describe("SoundClock", () => {
    test("first edge is scheduled LEAD_S ahead", () => {
        const c = new SoundClock(FREQ);
        expect(c.when(5000, 1.0)).toBeCloseTo(1.0 + LEAD_S, 9);
    });

    test("edges keep exact tick spacing when executed late in bursts", () => {
        const c = new SoundClock(FREQ);
        // Edges every 1000 ticks (1 ms). The CPU runs 5 ms bursts, each
        // executed 5 ms after the time it stands for.
        const times: number[] = [];
        for (let burst = 0; burst < 100; burst++) {
            const now = burst * 0.005 + 0.005;
            for (let i = 0; i < 5; i++) {
                times.push(c.when((burst * 5 + i) * 1000, now));
            }
        }
        for (let i = 1; i < times.length; i++) {
            expect(times[i] - times[i - 1]).toBeCloseTo(0.001, 9);
        }
        expect(c.resyncs).toBe(0);
    });

    test("resyncs after a pause", () => {
        const c = new SoundClock(FREQ);
        c.when(0, 0);
        // CPU paused for a second: ticks did not move, audio clock did.
        expect(c.when(1000, 1.0)).toBeCloseTo(1.0 + LEAD_S, 9);
        expect(c.resyncs).toBe(1);
    });

    test("resyncs when running too far ahead", () => {
        const c = new SoundClock(FREQ);
        c.when(0, 0);
        expect(c.when(500_000, 0.01)).toBeCloseTo(0.01 + LEAD_S, 9);
        expect(c.resyncs).toBe(1);
    });
});
