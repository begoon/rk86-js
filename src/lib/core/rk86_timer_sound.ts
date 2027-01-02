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

export class TimerSound {
    // Hears the level of the speaker, 0 to 1. null: nobody listens, and the
    // timer skips the edges.
    out: ((level: number, time: number) => void) | null = null;
    private speaker = false;
    private last = 0;

    constructor(private readonly timer: Timer) {}

    private emit = (time: number): void => {
        const level = this.speaker ? this.timer.level(COUNTER) : 0;
        if (level === this.last) return;
        this.last = level;
        this.out?.(level, time);
    };

    // Gives all the edges up to `time`. Must come before anything changes the
    // counter, so that they are heard in order.
    sync(time: number): void {
        this.timer.advance(COUNTER, time, this.speaker && this.out ? this.emit : undefined);
    }

    // Port C of the keyboard PPI has a new value.
    port_c(byte: number, time: number): void {
        this.sync(time);
        this.timer.set_gate(COUNTER, (byte & GATE) !== 0, time);
        this.speaker = (byte & SPEAKER) !== 0;
        this.emit(time);
    }

    // Port C and the timer come from a snapshot.
    restore(byte: number): void {
        this.speaker = (byte & SPEAKER) !== 0;
    }

    // The CPU wrote to the timer.
    changed(time: number): void {
        this.emit(time);
    }
}
