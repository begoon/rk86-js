import { i8080_opcode } from "./i8080_disasm.js";
import type { Machine } from "./rk86_machine.js";

export type BreakpointType = "exec" | "read" | "write" | "opcode";

export interface Breakpoint {
    id: number;
    type: BreakpointType;
    // For exec/read/write: memory address. For opcode: opcode value 0..0xFF.
    address: number;
    // Read/write range; ignored (forced to 1) for exec and opcode.
    length: number;
    // 0 = stop on every hit; N = stop on the Nth hit (hits resets to 0 after).
    count: number;
    hits: number;
    temp: boolean;
    active: boolean;
    // Exec only, set on step-over temporaries: fire only with this SP.
    sp?: number;
}

export interface BreakpointInput {
    type: BreakpointType;
    address: number;
    length?: number;
    count?: number;
    temp?: boolean;
    active?: boolean;
    sp?: number;
}

export type BreakpointsListener = (breakpoints: Breakpoint[]) => void;

const STORAGE_KEY = "rk86:debugger:breakpoints";
const STORAGE_VERSION = 1;

export default class Debugger {
    machine: Machine;
    breaks: Breakpoint[] = [];
    private nextId = 1;
    private listeners = new Set<BreakpointsListener>();

    // Fast-path flags so the per-instruction / per-memory-access tracer can
    // bail out cheaply when nothing of that kind is armed.
    hasActiveExec = false;
    hasActiveOpcode = false;
    hasActiveReadWrite = false;

    // Set when the debugger stops *before* the instruction at PC (an exec or
    // opcode breakpoint, the end of a step). On resume that instruction runs
    // once without breakpoint checks, otherwise it would stop again at once.
    // Holds that PC (-1 = none); cleared by the next tracer "before", and
    // ignored if PC was changed by hand meanwhile.
    private resumeGuard = -1;

    // Pending run commands. Each is cancelled by any stop and by cancel().
    // stepping: stop after the next instruction (step into).
    // stepOutSP: stop after a taken return that pops the frame which was on
    // top of the stack when step out started.
    private stepping = false;
    private stepOutSP: number | null = null;
    // Temporary breakpoints added by step over / run to cursor (not the
    // ones the user marked temporary in the editor).
    private pendingIds = new Set<number>();

    // The instruction being executed: its opcode fetch range (reads there are
    // instruction fetch, not data reads) and SP before it ran.
    private fetchStart = 0;
    private fetchLength = 0;
    private opcodeBefore = 0;
    private spBefore = 0;

    constructor(machine: Machine) {
        this.machine = machine;
        this.load();
        this.recomputeFlags();
    }

    // ---- Breakpoint store -----------------------------------------------

    list(): Breakpoint[] {
        return this.breaks;
    }

    subscribe(listener: BreakpointsListener): () => void {
        this.listeners.add(listener);
        listener(this.breaks);
        return () => this.listeners.delete(listener);
    }

    private notify() {
        for (const l of this.listeners) l(this.breaks);
    }

    add(input: BreakpointInput): Breakpoint {
        const bp: Breakpoint = {
            id: this.nextId++,
            type: input.type,
            address: input.address & 0xffff,
            length: this.normalizeLength(input.type, input.length ?? 1),
            count: input.count ?? 0,
            hits: 0,
            temp: input.temp ?? false,
            active: input.active ?? true,
        };
        if (input.sp !== undefined) bp.sp = input.sp & 0xffff;
        if (input.type === "opcode") bp.address &= 0xff;
        this.breaks.push(bp);
        this.afterMutation();
        return bp;
    }

    update(id: number, patch: Partial<Omit<Breakpoint, "id" | "hits">>): void {
        const bp = this.breaks.find((b) => b.id === id);
        if (!bp) return;
        if (patch.type !== undefined) bp.type = patch.type;
        if (patch.address !== undefined) {
            bp.address = bp.type === "opcode" ? patch.address & 0xff : patch.address & 0xffff;
        }
        if (patch.length !== undefined) bp.length = this.normalizeLength(bp.type, patch.length);
        if (patch.count !== undefined) {
            bp.count = patch.count;
            bp.hits = 0;
        }
        if (patch.temp !== undefined) bp.temp = patch.temp;
        if (patch.active !== undefined) bp.active = patch.active;
        // After a type change, re-clamp length and address width.
        bp.length = this.normalizeLength(bp.type, bp.length);
        if (bp.type === "opcode") bp.address &= 0xff;
        else bp.address &= 0xffff;
        this.afterMutation();
    }

    remove(id: number): void {
        const i = this.breaks.findIndex((b) => b.id === id);
        if (i < 0) return;
        this.breaks.splice(i, 1);
        this.afterMutation();
    }

    resetHits(): void {
        for (const b of this.breaks) b.hits = 0;
        this.notify();
    }

    private normalizeLength(type: BreakpointType, length: number): number {
        if (type === "exec" || type === "opcode") return 1;
        return Math.max(1, Math.min(0x10000, length | 0));
    }

    private afterMutation() {
        this.recomputeFlags();
        this.save();
        this.notify();
    }

    private recomputeFlags() {
        this.hasActiveExec = false;
        this.hasActiveOpcode = false;
        this.hasActiveReadWrite = false;
        for (const b of this.breaks) {
            if (!b.active) continue;
            if (b.type === "exec") this.hasActiveExec = true;
            else if (b.type === "opcode") this.hasActiveOpcode = true;
            else this.hasActiveReadWrite = true;
        }
    }

    // ---- Persistence ----------------------------------------------------

    private save(): void {
        if (typeof localStorage === "undefined") return;
        const persistable = this.breaks
            .filter((b) => !b.temp)
            .map(({ hits: _hits, ...rest }) => rest);
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({ version: STORAGE_VERSION, breakpoints: persistable }),
            );
        } catch {
            // Storage full or unavailable — ignore.
        }
    }

    private load(): void {
        if (typeof localStorage === "undefined") return;
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        try {
            const parsed = JSON.parse(raw) as { version: number; breakpoints: Omit<Breakpoint, "hits">[] };
            if (parsed.version !== STORAGE_VERSION || !Array.isArray(parsed.breakpoints)) return;
            for (const b of parsed.breakpoints) {
                this.breaks.push({
                    id: this.nextId++,
                    type: b.type,
                    address: b.address & 0xffff,
                    length: this.normalizeLength(b.type, b.length ?? 1),
                    count: b.count ?? 0,
                    hits: 0,
                    temp: false,
                    active: b.active ?? true,
                });
            }
        } catch {
            // Corrupt storage — drop it.
            localStorage.removeItem(STORAGE_KEY);
        }
    }

    // ---- Tracer hooks ---------------------------------------------------

    // Called from the runner before and after every instruction.
    onInstruction(when: "before" | "after"): void {
        const { cpu, memory } = this.machine;
        if (when === "before") {
            const op = memory.read_raw(cpu.pc);
            this.opcodeBefore = op;
            this.spBefore = cpu.sp;
            this.fetchStart = cpu.pc;
            this.fetchLength = i8080_opcode(op, 0, 0).length;

            const guarded = this.resumeGuard === cpu.pc;
            this.resumeGuard = -1;
            if (guarded) return;
            let hits: Breakpoint[] | null = null;
            if (this.hasActiveExec) {
                for (const bp of this.breaks) {
                    if (!bp.active || bp.type !== "exec" || bp.address !== cpu.pc) continue;
                    if (bp.sp !== undefined && bp.sp !== cpu.sp) continue;
                    (hits ??= []).push(bp);
                }
            }
            if (this.hasActiveOpcode) {
                for (const bp of this.breaks) {
                    if (bp.active && bp.type === "opcode" && bp.address === op) (hits ??= []).push(bp);
                }
            }
            if (hits && this.fireAll(hits)) this.resumeGuard = cpu.pc;
            return;
        }

        this.fetchLength = 0;
        if (this.stepping) {
            this.stop();
            this.resumeGuard = cpu.pc;
            return;
        }
        if (this.stepOutSP !== null && isReturn(this.opcodeBefore)) {
            // A taken return pops two bytes; a frame at or above the one
            // step out started in has returned.
            const taken = cpu.sp === ((this.spBefore + 2) & 0xffff);
            if (taken && this.spBefore >= this.stepOutSP) {
                this.stop();
                this.resumeGuard = cpu.pc;
            }
        }
    }

    // Called from memory.read/write on every access while attached. Reads of
    // the current instruction's own bytes are instruction fetch and do not
    // trip read breakpoints (exec breakpoints cover execution). A hit pauses
    // the runner, which stops after the current instruction completes.
    onMemoryAccess(operation: "read" | "write", address: number): void {
        if (!this.hasActiveReadWrite) return;
        const addr = address & 0xffff;
        if (operation === "read" && ((addr - this.fetchStart) & 0xffff) < this.fetchLength) return;
        let hits: Breakpoint[] | null = null;
        for (const bp of this.breaks) {
            if (!bp.active || bp.type !== operation) continue;
            if (addr >= bp.address && addr < bp.address + bp.length) (hits ??= []).push(bp);
        }
        if (hits) this.fireAll(hits);
    }

    // Counts a hit on each breakpoint; stops if any of them reached its
    // count. Returns true if it stopped.
    private fireAll(hits: Breakpoint[]): boolean {
        let stop = false;
        for (const bp of hits) {
            if (bp.count > 0) {
                bp.hits += 1;
                if (bp.hits < bp.count) continue;
                bp.hits = 0;
            }
            stop = true;
            if (bp.temp) {
                const i = this.breaks.indexOf(bp);
                if (i >= 0) this.breaks.splice(i, 1);
                this.pendingIds.delete(bp.id);
                this.recomputeFlags();
                this.save();
            }
        }
        if (stop) this.stop();
        else this.notify();
        return stop;
    }

    // Stops the machine and cancels every pending run command, including
    // temporary breakpoints left by step over / step out / run to cursor
    // when something else stopped first.
    private stop(): void {
        this.clearPending();
        if (!this.machine.runner.paused) this.machine.pause(true);
        this.machine.ui.refreshDebugger?.();
        this.notify();
    }

    private clearPending(): void {
        this.stepping = false;
        this.stepOutSP = null;
        if (this.pendingIds.size === 0) return;
        this.breaks = this.breaks.filter((b) => !this.pendingIds.has(b.id));
        this.pendingIds.clear();
        this.recomputeFlags();
    }

    // Cancels pending step over / step out / run to cursor, e.g. when the
    // user pauses by hand.
    cancel(): void {
        const before = this.breaks.length;
        this.clearPending();
        if (this.breaks.length !== before) this.notify();
    }

    // ---- Visibility / activation ---------------------------------------

    // Wire the tracer into the runner. Called when the debugger panel
    // opens. While the tracer is attached, the per-instruction hook runs
    // for every instruction; the per-access memory hook runs only when
    // hasActiveReadWrite is true.
    attach(): void {
        this.machine.runner.tracer = (when) => this.onInstruction(when as "before" | "after");
        this.machine.memory.tracer = (op, addr) => this.onMemoryAccess(op, addr);
    }

    detach(): void {
        this.machine.runner.tracer = null;
        this.machine.memory.tracer = null;
        this.cancel();
        this.resumeGuard = -1;
    }

    // ---- Stepping ------------------------------------------------------

    step(): void {
        this.clearPending();
        this.stepping = true;
        this.resume();
    }

    // Steps over a call (CALL, Ccc, RST): runs until the instruction after
    // it is reached with the same SP, so recursion deeper down does not stop
    // early. Any other instruction is a plain step.
    stepOver(): void {
        const { cpu, memory } = this.machine;
        const op = memory.read_raw(cpu.pc);
        if (!isCall(op)) {
            this.step();
            return;
        }
        this.clearPending();
        const next = (cpu.pc + i8080_opcode(op, 0, 0).length) & 0xffff;
        this.pendingIds.add(this.add({ type: "exec", address: next, temp: true, sp: cpu.sp }).id);
        this.resume();
    }

    // Runs until the current subroutine returns: the first taken return
    // that pops the frame on top of the stack now (pushes and pops inside
    // the routine do not confuse it, unlike reading the word at [SP]).
    stepOut(): void {
        this.clearPending();
        this.stepOutSP = this.machine.cpu.sp;
        this.resume();
    }

    runToCursor(addr: number): void {
        this.clearPending();
        this.pendingIds.add(this.add({ type: "exec", address: addr & 0xffff, temp: true }).id);
        this.resume();
    }

    go(): void {
        this.clearPending();
        this.resume();
    }

    private resume(): void {
        this.notify();
        this.machine.pause(false);
    }

    // ---- Convenience: toggle exec bp at an address --------------------

    toggleExecAt(addr: number): void {
        const a = addr & 0xffff;
        const existing = this.breaks.find((b) => b.type === "exec" && b.address === a && !b.temp);
        if (existing) {
            this.remove(existing.id);
        } else {
            this.add({ type: "exec", address: a });
        }
    }
}

// CALL, the undocumented CALL aliases DD/ED/FD, Ccc and RST.
function isCall(op: number): boolean {
    return op === 0xcd || op === 0xdd || op === 0xed || op === 0xfd || (op & 0xc7) === 0xc4 || (op & 0xc7) === 0xc7;
}

// RET, its undocumented alias D9 and Rcc.
function isReturn(op: number): boolean {
    return op === 0xc9 || op === 0xd9 || (op & 0xc7) === 0xc0;
}
