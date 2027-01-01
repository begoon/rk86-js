// Execution history for the debugger: a ring buffer with one entry per
// executed instruction — PC, SP, registers, flags, IFF, its opcode bytes,
// its tick count (without the DMA stops) and the bytes it overwrote (an i8080 instruction writes at
// most two: PUSH, CALL, RST, SHLD, XTHL). It backs the trace view and
// reverse stepping: undoing an entry restores the registers and the
// overwritten bytes. Peripheral side effects (screen timing, DMA, sound)
// are not undone.

export interface HistoryEntry {
    pc: number;
    sp: number;
    // B C D E H L (unused) A, as in I8080.regs.
    regs: number[];
    // S Z H P C flag bits as 0/1, and IFF.
    sf: number;
    zf: number;
    hf: number;
    pf: number;
    cf: number;
    iff: number;
    bytes: [number, number, number];
    ticks: number;
    writes: { address: number; old: number }[];
}

export interface HistoryCpu {
    regs: number[];
    sp: number;
    pc: number;
    sf: number;
    zf: number;
    hf: number;
    pf: number;
    cf: number;
    iff: number;
}

export class History {
    readonly capacity: number;
    // Number of committed entries (≤ capacity) and the next write slot.
    size = 0;
    private head = 0;
    // Total instructions recorded since the last clear (for numbering).
    recorded = 0;

    private pc: Uint16Array;
    private sp: Uint16Array;
    private regs: Uint8Array;
    private flags: Uint8Array;
    private bytes: Uint8Array;
    private ticks: Uint32Array;
    private writeCount: Uint8Array;
    private writeAddress: Uint16Array;
    private writeOld: Uint8Array;

    // The entry being filled between begin() and commit().
    private open = false;
    private openTicks = 0;

    constructor(capacity = 50000) {
        this.capacity = capacity;
        this.pc = new Uint16Array(capacity);
        this.sp = new Uint16Array(capacity);
        this.regs = new Uint8Array(capacity * 8);
        this.flags = new Uint8Array(capacity);
        this.bytes = new Uint8Array(capacity * 3);
        this.ticks = new Uint32Array(capacity);
        this.writeCount = new Uint8Array(capacity);
        this.writeAddress = new Uint16Array(capacity * 2);
        this.writeOld = new Uint8Array(capacity * 2);
    }

    clear(): void {
        this.size = 0;
        this.head = 0;
        this.recorded = 0;
        this.open = false;
    }

    // Starts an entry with the CPU state before an instruction.
    begin(cpu: HistoryCpu, readByte: (address: number) => number, totalTicks: number): void {
        const i = this.head;
        this.pc[i] = cpu.pc;
        this.sp[i] = cpu.sp;
        for (let r = 0; r < 8; r++) this.regs[i * 8 + r] = cpu.regs[r];
        this.flags[i] = (cpu.sf << 7) | (cpu.zf << 6) | (cpu.hf << 4) | (cpu.pf << 2) | (cpu.iff << 1) | cpu.cf;
        for (let j = 0; j < 3; j++) this.bytes[i * 3 + j] = readByte((cpu.pc + j) & 0xffff);
        this.writeCount[i] = 0;
        this.openTicks = totalTicks;
        this.open = true;
    }

    // Notes a byte the open entry is about to overwrite.
    write(address: number, old: number): void {
        if (!this.open) return;
        const i = this.head;
        const n = this.writeCount[i];
        if (n >= 2) return;
        this.writeAddress[i * 2 + n] = address;
        this.writeOld[i * 2 + n] = old;
        this.writeCount[i] = n + 1;
    }

    // Commits the open entry once the instruction has run.
    commit(totalTicks: number): void {
        if (!this.open) return;
        this.ticks[this.head] = totalTicks - this.openTicks;
        this.open = false;
        this.head = (this.head + 1) % this.capacity;
        if (this.size < this.capacity) this.size++;
        this.recorded++;
    }

    // Drops an entry begun for an instruction that did not run (stopped
    // before it).
    discard(): void {
        this.open = false;
    }

    // n = 0 is the newest entry.
    get(n: number): HistoryEntry | undefined {
        if (n < 0 || n >= this.size) return undefined;
        const i = (this.head - 1 - n + this.capacity) % this.capacity;
        const f = this.flags[i];
        const writes: HistoryEntry["writes"] = [];
        for (let k = 0; k < this.writeCount[i]; k++) {
            writes.push({ address: this.writeAddress[i * 2 + k], old: this.writeOld[i * 2 + k] });
        }
        return {
            pc: this.pc[i],
            sp: this.sp[i],
            regs: [...this.regs.subarray(i * 8, i * 8 + 8)],
            sf: (f >> 7) & 1,
            zf: (f >> 6) & 1,
            hf: (f >> 4) & 1,
            pf: (f >> 2) & 1,
            iff: (f >> 1) & 1,
            cf: f & 1,
            bytes: [this.bytes[i * 3], this.bytes[i * 3 + 1], this.bytes[i * 3 + 2]],
            ticks: this.ticks[i],
            writes,
        };
    }

    // Removes the newest entry and returns it, for reverse stepping.
    pop(): HistoryEntry | undefined {
        const e = this.get(0);
        if (!e) return undefined;
        this.head = (this.head - 1 + this.capacity) % this.capacity;
        this.size--;
        this.recorded--;
        return e;
    }
}
