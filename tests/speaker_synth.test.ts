import { describe, expect, test } from "bun:test";
import { SpeakerSynth } from "../src/lib/web/speaker_synth";

// 100 CPU ticks per sample, 0.5 s (500 ticks) of lead.
const make = (maxLagS = 2) => new SpeakerSynth({ sampleRate: 10, cpuFreq: 1000, leadS: 0.5, maxLagS, raw: true });

const render = (synth: SpeakerSynth, n: number) => {
    const out = new Float32Array(n);
    synth.render(out);
    return [...out];
};

describe("SpeakerSynth", () => {
    test("waits until the lead is buffered", () => {
        const synth = make();
        synth.push([10, 1], 0);
        synth.push([], 400);
        expect(render(synth, 2)).toEqual([0, 0]);
        synth.push([], 5000);
        // The step comes out KERNEL_HALF (16) samples later and settles.
        const out = render(synth, 40);
        expect(Math.abs(out[5])).toBeLessThan(0.01);
        expect(out[39]).toBeCloseTo(1, 2);
    });

    test("a step is centred on the edge's fractional position", () => {
        const at = (edgeTick: number) => {
            const synth = make(10);
            synth.push([edgeTick, 1], 0);
            synth.push([], 5000);
            return render(synth, 40);
        };
        // An edge at the start of sample 2 is centred 16 samples (the
        // kernel delay) later, between output samples 17 and 18; half a
        // sample later it is centred on sample 18.
        const early = at(200);
        const late = at(250);
        expect(early[17]).toBeLessThan(0.5);
        expect(early[18]).toBeGreaterThan(0.5);
        expect(late[18]).toBeCloseTo(0.5, 1);
        expect(late[39]).toBeCloseTo(1, 2);
    });

    test("PWM far above Nyquist plays as a steady middle level", () => {
        const synth = make(10);
        const edges: number[] = [];
        for (let t = 0; t < 5000; t += 10) edges.push(t, (t / 10) % 2);
        synth.push(edges, 0);
        synth.push([], 3000);
        const out = render(synth, 25);
        for (const v of out.slice(20)) expect(v).toBeCloseTo(0.5, 1);
    });

    test("edges keep their spacing when pushed in late, uneven bursts", () => {
        const synth = make();
        // A square wave with a 300-tick (3-sample) half-period, pushed in
        // bursts of varying size, each after the ticks it covers.
        const bursts = [130, 410, 90, 600, 250, 380, 520, 160, 700, 340, 450, 220];
        let level = 0;
        let next = 300;
        let now = 0;
        const out: number[] = [];
        synth.push([], 0);
        for (const burst of [...bursts, ...bursts, ...bursts]) {
            const edges: number[] = [];
            now += burst;
            while (next <= now) {
                level ^= 1;
                edges.push(next, level);
                next += 300;
            }
            synth.push(edges, now);
            // Render exactly as many samples as wall-clock time has passed.
            out.push(...render(synth, Math.floor(now / 100) - out.length));
        }
        const crossings: number[] = [];
        for (let i = 21; i < out.length; i++) {
            if (out[i] >= 0.5 !== out[i - 1] >= 0.5) crossings.push(i);
        }
        const gaps = crossings.slice(1).map((c, i) => c - crossings[i]);
        expect(gaps.length).toBeGreaterThan(20);
        for (const gap of gaps) expect(gap).toBe(3);
        expect(synth.stats.underruns).toBe(0);
        expect(synth.stats.skips).toBe(0);
    });

    test("an empty buffer holds playback instead of skipping ticks", () => {
        const synth = make();
        synth.push([], 0);
        synth.push([], 600);
        render(synth, 5);
        expect(synth.stats.underruns).toBe(0);
        render(synth, 5);
        expect(synth.stats.underruns).toBe(1);
    });

    test("skips ahead when the CPU runs far ahead", () => {
        const synth = make();
        synth.push([], 0);
        synth.push([100, 1], 10_000);
        expect(render(synth, 40)[39]).toBeCloseTo(1, 2);
        expect(synth.stats.skips).toBe(1);
    });
});
