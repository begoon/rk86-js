// Speakers that the VI53 timer drives.
//
// The speaker of the Mikrosha: counter 2 of the VI53, switched by port C of the
// keyboard PPI. Bit 2 is the gate of the counter, bit 1 lets its output through to
// the speaker. Programs make sounds by writing 6 and 0 there, the monitor by
// writing FF and FD.
//
// The timer doesn't stop for the DMA, so this sound runs on the real time
// (Runner.total_ticks), not on SoundClock, which is for sounds the CPU times.

import type { Timer } from "./rk86_timer.js";

const COUNTER = 2;
const SPEAKER = 0x02;
const GATE = 0x04;

export interface TimerSpeaker {
    // Hears the level of the speaker, 1 for the RK's own. null: nobody listens,
    // and the timer skips the edges.
    out: ((level: number, time: number) => void) | null;
    // Gives all the edges up to `time`. Must come before anything changes the
    // counters, so that they are heard in order.
    sync(time: number): void;
    // Port C of the keyboard PPI has a new value.
    port_c(byte: number, time: number): void;
    // Port C and the timer come from a snapshot.
    restore(byte: number): void;
    // The CPU wrote to the timer.
    changed(time: number): void;
}

export class TimerSound implements TimerSpeaker {
    out: TimerSpeaker["out"] = null;
    private speaker = false;
    private last = 0;

    constructor(private readonly timer: Timer) {}

    private emit = (time: number): void => {
        const level = this.speaker ? this.timer.level(COUNTER) : 0;
        if (level === this.last) return;
        this.last = level;
        this.out?.(level, time);
    };

    sync(time: number): void {
        this.timer.advance(COUNTER, time, this.speaker && this.out ? this.emit : undefined);
    }

    port_c(byte: number, time: number): void {
        this.sync(time);
        this.timer.set_gate(COUNTER, (byte & GATE) !== 0, time);
        this.speaker = (byte & SPEAKER) !== 0;
        this.emit(time);
    }

    restore(byte: number): void {
        this.speaker = (byte & SPEAKER) !== 0;
    }

    changed(time: number): void {
        this.emit(time);
    }
}

// The speaker of the Apogey BK-01: the three counters mixed. Their gates are always
// open, and port C has nothing to do with them.
export class TimerMix implements TimerSpeaker {
    out: TimerSpeaker["out"] = null;
    private readonly levels = [0, 0, 0];
    private last = 0;

    constructor(private readonly timer: Timer) {}

    private emit(time: number): void {
        // One counter alone is half as loud as the speaker of the RK, so that three
        // together aren't much louder.
        const level = (this.levels[0] + this.levels[1] + this.levels[2]) / 2;
        if (level === this.last) return;
        this.last = level;
        this.out?.(level, time);
    }

    sync(time: number): void {
        const edges: { at: number; counter: number; level: number }[] = [];
        for (let counter = 0; counter < 3; counter++) {
            const heard = (at: number) => edges.push({ at, counter, level: this.timer.level(counter) });
            this.timer.advance(counter, time, this.out ? heard : undefined);
        }
        edges.sort((a, b) => a.at - b.at);
        for (const { at, counter, level } of edges) {
            this.levels[counter] = level;
            this.emit(at);
        }
        this.changed(time);
    }

    changed(time: number): void {
        for (let counter = 0; counter < 3; counter++) this.levels[counter] = this.timer.level(counter);
        this.emit(time);
    }

    port_c(): void {}
    restore(): void {}
}
