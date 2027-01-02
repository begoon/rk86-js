// The КР580ВИ53 (i8253) timer: three 16-bit counters on the CPU clock.
//
// Nothing runs per instruction. A counter keeps the tick at which its output
// changes next, and catches up when somebody reads, writes or listens to it.
// Every method takes the current tick; ticks must not go back.
//
// Modes 0, 2, 3 and 4 work as in the datasheet, and a new count in modes 2 and 3
// waits for the end of the current cycle or half cycle. Modes 1 and 5 (started by
// the gate) and BCD counting are not modelled, as in Emu80 and the 86rk.ru
// emulator: no known program for the RK family uses them.
//
// A counter that was never given a mode runs freely from the power-on. The
// reference emulators return a constant for it, but ten games of the Mikrosha
// read counter 1 without ever setting it up, as their random number.

const NEVER = Number.POSITIVE_INFINITY;

// A period shorter than this can't be heard (above 20 kHz): the output is given as
// its average level, not edge by edge.
const SHORTEST_PERIOD = 89;

const LOW_BYTE = 1;
const HIGH_BYTE = 2;
const LOW_THEN_HIGH = 3;

export interface TimerCounterSnapshot {
    mode: number;
    access: number;
    count: number;
    pending: number;
    low: number;
    high_next: number;
    latch: number;
    gate: number;
    out: number;
    // Ticks from now; -1 when nothing is going to change.
    next: number;
    zero: number;
}

class Counter {
    // -1: never programmed.
    mode = -1;
    access = LOW_THEN_HIGH;
    // The count that is running, 1-10000h; 0 until one is written.
    count = 0;
    // Written while counting, for the next (half) cycle; 0 when none.
    pending = 0;
    // The low byte of a count until its high byte comes.
    low = 0;
    // The next byte read or written is the high one. The chip shares this
    // between reads and writes, as both reference emulators do.
    high_next = false;
    // A latched value, -1 when none.
    latch = -1;
    gate = true;
    out = false;
    // The tick of the next change of the output.
    next = NEVER;
    // The tick at which the counter reaches zero (modes 0 and 4), or with the
    // gate closed the count that is left.
    zero = 0;

    private get periodic(): boolean {
        return this.mode === 2 || this.mode === 3;
    }

    private get running(): boolean {
        return this.next !== NEVER;
    }

    // Ticks the output stays as it is now.
    private stretch(): number {
        if (this.mode === 3) return this.out ? (this.count + 1) >> 1 : this.count >> 1;
        return this.out ? this.count - 1 : 1;
    }

    private start(time: number): void {
        this.out = true;
        // The count is loaded on the clock after the write. A count of 1 is
        // not allowed in these modes: the output stays high.
        this.next = this.count > 1 ? time + 1 + this.stretch() : NEVER;
    }

    private change(): void {
        if (!this.periodic) {
            // Mode 0 goes high and stays; mode 4 is low for one tick.
            this.out = this.mode === 0 || !this.out;
            this.next = this.mode === 4 && !this.out ? this.next + 1 : NEVER;
            return;
        }
        this.out = !this.out;
        if (this.pending && (this.out || this.mode === 3)) {
            this.count = this.pending;
            this.pending = 0;
            if (this.count === 1) {
                this.out = true;
                this.next = NEVER;
                return;
            }
        }
        this.next += this.stretch();
    }

    // Catches up to `time`. `changed` hears every change of the output.
    advance(time: number, changed?: (time: number) => void): void {
        if (this.next > time) return;
        while (this.next <= time) {
            if (this.periodic && !this.pending && (!changed || this.count < SHORTEST_PERIOD)) {
                // Whole periods change nothing.
                this.next += Math.floor((time - this.next) / this.count) * this.count;
                do this.change();
                while (this.next <= time);
                return;
            }
            const at = this.next;
            this.change();
            changed?.(at);
        }
    }

    // What a listener hears now: 0, 1 or, for a period too short to hear, between.
    get level(): number {
        if (this.periodic && this.running && this.count < SHORTEST_PERIOD) {
            return this.mode === 3 ? ((this.count + 1) >> 1) / this.count : (this.count - 1) / this.count;
        }
        return this.out ? 1 : 0;
    }

    private value(time: number): number {
        let value = 0;
        if (this.mode < 0) value = -time;
        else if (this.mode === 3) value = this.running ? 2 * (this.next - time) : this.count;
        else if (this.mode === 2) value = this.running ? this.next - time + (this.out ? 1 : 0) : this.count;
        else if (this.count) value = this.gate ? this.zero - time : this.zero;
        return value & 0xffff;
    }

    read(time: number): number {
        const value = this.latch >= 0 ? this.latch : this.value(time);
        const byte = this.high_next ? value >> 8 : value & 0xff;
        if (this.access !== LOW_THEN_HIGH || this.high_next) this.latch = -1;
        if (this.access === LOW_THEN_HIGH) this.high_next = !this.high_next;
        return byte;
    }

    control(byte: number, time: number): void {
        const access = (byte >> 4) & 0x03;
        if (access === 0) {
            if (this.latch < 0) this.latch = this.value(time);
            this.high_next = this.access === HIGH_BYTE;
            return;
        }
        const mode = (byte >> 1) & 0x07;
        this.mode = mode > 5 ? mode & 0x03 : mode;
        this.access = access;
        this.high_next = access === HIGH_BYTE;
        this.latch = -1;
        this.count = this.pending = this.low = 0;
        this.out = this.mode !== 0;
        this.next = NEVER;
    }

    write(byte: number, time: number): void {
        if (this.access === LOW_THEN_HIGH) {
            this.high_next = !this.high_next;
            if (this.high_next) {
                this.low = byte;
                // The first byte stops a count in mode 0.
                if (this.mode === 0) {
                    this.out = false;
                    this.next = NEVER;
                }
                return;
            }
            this.load((byte << 8) | this.low, time);
        } else this.load(this.access === LOW_BYTE ? byte : byte << 8, time);
    }

    private load(value: number, time: number): void {
        if (this.mode < 0) return;
        const count = value || 0x10000;
        if (this.periodic) {
            if (this.running) this.pending = count;
            else {
                this.count = count;
                if (this.gate) this.start(time);
            }
            return;
        }
        this.count = count;
        this.out = this.mode !== 0;
        this.zero = this.gate ? time + 1 + count : count;
        this.next = this.gate && (this.mode === 0 || this.mode === 4) ? this.zero : NEVER;
    }

    set_gate(open: boolean, time: number): void {
        if (open === this.gate) return;
        this.gate = open;
        if (this.periodic) {
            if (this.pending) {
                this.count = this.pending;
                this.pending = 0;
            }
            if (open && this.count) this.start(time);
            else {
                this.out = true;
                this.next = NEVER;
            }
        } else if (this.count && (this.mode === 0 || this.mode === 4)) {
            const waiting = this.mode === 0 ? !this.out : this.running || open;
            this.zero = open ? time + this.zero : this.zero - time;
            this.next = open && waiting && this.zero > time ? this.zero : NEVER;
        }
    }

    export(now: number): TimerCounterSnapshot {
        return {
            mode: this.mode,
            access: this.access,
            count: this.count,
            pending: this.pending,
            low: this.low,
            high_next: this.high_next ? 1 : 0,
            latch: this.latch,
            gate: this.gate ? 1 : 0,
            out: this.out ? 1 : 0,
            next: this.running ? this.next - now : -1,
            zero: this.gate ? this.zero - now : this.zero,
        };
    }

    import(from: TimerCounterSnapshot, now: number): void {
        this.mode = from.mode;
        this.access = from.access;
        this.count = from.count;
        this.pending = from.pending;
        this.low = from.low;
        this.high_next = from.high_next !== 0;
        this.latch = from.latch;
        this.gate = from.gate !== 0;
        this.out = from.out !== 0;
        this.next = from.next < 0 ? NEVER : now + from.next;
        this.zero = this.gate ? now + from.zero : from.zero;
    }
}

export class Timer {
    private readonly counters = [new Counter(), new Counter(), new Counter()];

    write(register: number, byte: number, time: number): void {
        if (register === 3) {
            const number = byte >> 6;
            if (number === 3) return;
            this.counters[number].advance(time);
            this.counters[number].control(byte, time);
            return;
        }
        this.counters[register].advance(time);
        this.counters[register].write(byte, time);
    }

    read(register: number, time: number): number {
        // The control register can't be read.
        if (register === 3) return 0xff;
        this.counters[register].advance(time);
        return this.counters[register].read(time);
    }

    set_gate(number: number, open: boolean, time: number): void {
        this.counters[number].advance(time);
        this.counters[number].set_gate(open, time);
    }

    advance(number: number, time: number, changed?: (time: number) => void): void {
        this.counters[number].advance(time, changed);
    }

    level(number: number): number {
        return this.counters[number].level;
    }

    // For the debugger.
    state(number: number, time: number): { mode: number; count: number; out: boolean; gate: boolean } {
        const counter = this.counters[number];
        counter.advance(time);
        return { mode: counter.mode, count: counter.count, out: counter.out, gate: counter.gate };
    }

    // Times are kept relative to `now`: a snapshot has no clock.
    export(now: number): TimerCounterSnapshot[] {
        return this.counters.map((counter) => {
            counter.advance(now);
            return counter.export(now);
        });
    }

    import(snapshot: TimerCounterSnapshot[], now: number): void {
        this.counters.forEach((counter, i) => counter.import(snapshot[i], now));
    }
}
