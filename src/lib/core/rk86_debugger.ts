import { i8080_length } from "./i8080_disasm.js";
import { evaluate, machineContext } from "./rk86_expr.js";
import { History } from "./rk86_history.js";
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
    // Expression (rk86_expr) that must be non-zero for a hit to count; VAL
    // is the byte read or written. Empty or absent = always.
    condition?: string;
}

export interface BreakpointInput {
    type: BreakpointType;
    address: number;
    length?: number;
    count?: number;
    temp?: boolean;
    active?: boolean;
    sp?: number;
    condition?: string;
}

export type BreakpointsListener = (breakpoints: Breakpoint[]) => void;

export type StopKind =
    | "breakpoint"
    | "step"
    | "step-over"
    | "step-out"
    | "run-to-cursor"
    | "step-back"
    | "pause"
    | "halt";

// Why and when the machine last stopped under the debugger.
export interface StopInfo {
    kind: StopKind;
    pc: number;
    // The user breakpoint that stopped it (kind "breakpoint").
    breakpoint?: { id: number; type: BreakpointType; address: number; length: number };
    // For read/write breakpoints: the access and the instruction that made
    // it (PC has already moved past that instruction).
    access?: { operation: "read" | "write"; address: number; value: number; old?: number; pc: number };
    // Runner totals at the stop.
    ticks: number;
    instructions: number;
    // Since the previous stop (the length of the last run).
    deltaTicks: number;
    deltaInstructions: number;
    // Ticks since the stopwatch was last reset.
    stopwatch: number;
}

export type StopListener = (stop: StopInfo | null) => void;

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
    private pendingIds = new Map<number, "step-over" | "run-to-cursor">();

    // Resolves symbol names in breakpoint conditions (set by the page).
    symbolLookup: (name: string) => number | undefined = () => undefined;

    // Access heatmap: per-address counts of executed opcodes, data reads and
    // writes while enabled (and the tracer is attached).
    heat: { exec: Uint32Array; read: Uint32Array; write: Uint32Array } | null = null;

    // Execution history (trace and reverse step) while recording.
    history: History | null = null;

    // Breakpoints are kept per program: "" = no program loaded.
    program = "";

    lastStop: StopInfo | null = null;
    private stopListeners = new Set<StopListener>();
    private stopwatchOrigin = 0;
    private lastStopTicks = 0;
    private lastStopInstructions = 0;

    // The instruction being executed: its opcode fetch range (reads there are
    // instruction fetch, not data reads) and SP before it ran.
    private fetchStart = 0;
    private fetchLength = 0;
    private opcodeBefore = 0;
    private spBefore = 0;
    // Read/write breakpoints already counted during this instruction, so a
    // two-byte access (PUSH, SHLD, ...) counts as one hit.
    private accessHits = new Set<number>();
    // A read/write breakpoint stop, recorded in the "after" hook once the
    // instruction has finished (so its ticks count in the stop totals).
    private accessStop: Parameters<Debugger["stop"]>[0] | null = null;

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
        if (input.condition?.trim()) bp.condition = input.condition.trim();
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
        if (patch.condition !== undefined) {
            if (patch.condition.trim()) bp.condition = patch.condition.trim();
            else delete bp.condition;
        }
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
        this.syncTracer();
    }

    // ---- Persistence ----------------------------------------------------

    private save(): void {
        if (typeof localStorage === "undefined") return;
        const persistable = this.breaks
            .filter((b) => !b.temp)
            .map(({ hits: _hits, ...rest }) => rest);
        try {
            localStorage.setItem(
                this.storageKey(),
                JSON.stringify({ version: STORAGE_VERSION, breakpoints: persistable }),
            );
        } catch {
            // Storage full or unavailable — ignore.
        }
    }

    private load(): void {
        if (typeof localStorage === "undefined") return;
        const raw = localStorage.getItem(this.storageKey());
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
                    ...(typeof b.condition === "string" && b.condition ? { condition: b.condition } : {}),
                });
            }
        } catch {
            // Corrupt storage — drop it.
            localStorage.removeItem(this.storageKey());
        }
    }

    // ---- Tracer hooks ---------------------------------------------------

    // Called from the runner before and after every instruction.
    onInstruction(when: "before" | "after"): void {
        const { cpu, memory } = this.machine;
        if (when === "before") {
            const op = memory.read_raw(cpu.pc);
            this.opcodeBefore = op;
            if (this.heat) this.heat.exec[cpu.pc]++;
            this.history?.begin(cpu, (a) => memory.read_raw(a), this.machine.runner.total_ticks);
            this.spBefore = cpu.sp;
            this.fetchStart = cpu.pc;
            this.fetchLength = i8080_length(op);
            if (this.accessHits.size) this.accessHits.clear();

            const guarded = this.resumeGuard === cpu.pc;
            this.resumeGuard = -1;
            if (guarded) return;
            let hits: Breakpoint[] | null = null;
            if (this.hasActiveExec) {
                for (const bp of this.breaks) {
                    if (!bp.active || bp.type !== "exec" || bp.address !== cpu.pc) continue;
                    if (bp.sp !== undefined && bp.sp !== cpu.sp) continue;
                    if (bp.condition && !this.conditionHolds(bp)) continue;
                    (hits ??= []).push(bp);
                }
            }
            if (this.hasActiveOpcode) {
                for (const bp of this.breaks) {
                    if (!bp.active || bp.type !== "opcode" || bp.address !== op) continue;
                    if (bp.condition && !this.conditionHolds(bp)) continue;
                    (hits ??= []).push(bp);
                }
            }
            if (hits && this.fireAll(hits)) {
                this.resumeGuard = cpu.pc;
                this.history?.discard();
            }
            return;
        }

        this.fetchLength = 0;
        this.history?.commit(this.machine.runner.total_ticks);
        if (this.accessStop) {
            const reason = this.accessStop;
            this.accessStop = null;
            this.stop(reason);
            return;
        }
        if (this.stepping) {
            this.stop({ kind: "step" });
            this.resumeGuard = cpu.pc;
            return;
        }
        if (this.stepOutSP !== null && isReturn(this.opcodeBefore)) {
            // A taken return pops two bytes; a frame at or above the one
            // step out started in has returned.
            const taken = cpu.sp === ((this.spBefore + 2) & 0xffff);
            if (taken && this.spBefore >= this.stepOutSP) {
                this.stop({ kind: "step-out" });
                this.resumeGuard = cpu.pc;
            }
        }
    }

    // Called from memory.read/write on every access while attached. Reads of
    // the current instruction's own bytes are instruction fetch and do not
    // trip read breakpoints (exec breakpoints cover execution). A hit pauses
    // the runner, which stops after the current instruction completes.
    onMemoryAccess(operation: "read" | "write", address: number, value?: number): void {
        // Already stopped by an earlier access of this instruction (PUSH,
        // SHLD and others touch two bytes): one stop, one count.
        const addr = address & 0xffff;
        if (operation === "read" && ((addr - this.fetchStart) & 0xffff) < this.fetchLength) return;
        if (this.heat) this.heat[operation][addr]++;
        if (operation === "write" && this.history) this.history.write(addr, this.machine.memory.read_raw(addr));
        if (!this.hasActiveReadWrite || this.machine.runner.paused) return;
        let hits: Breakpoint[] | null = null;
        for (const bp of this.breaks) {
            if (!bp.active || bp.type !== operation) continue;
            if (addr < bp.address || addr >= bp.address + bp.length || this.accessHits.has(bp.id)) continue;
            if (bp.condition && !this.conditionHolds(bp, operation === "write" ? (value ?? 0) : this.machine.memory.read_raw(addr))) {
                continue;
            }
            this.accessHits.add(bp.id);
            (hits ??= []).push(bp);
        }
        if (!hits) return;
        const old = this.machine.memory.read_raw(addr);
        const access =
            operation === "write"
                ? { operation, address: addr, value: (value ?? old) & 0xff, old, pc: this.fetchStart }
                : { operation, address: addr, value: old, pc: this.fetchStart };
        this.fireAll(hits, access);
    }

    // A condition that fails to evaluate counts as true, so the stop shows
    // the breakpoint and its error (conditionError).
    conditionErrors = new Map<number, string>();

    private conditionHolds(bp: Breakpoint, value?: number): boolean {
        const { cpu, memory } = this.machine;
        try {
            const ctx = machineContext(cpu, (a) => memory.read_raw(a), this.symbolLookup);
            if (value !== undefined) ctx.names = { VAL: value };
            const ok = evaluate(bp.condition!, ctx) !== 0;
            if (this.conditionErrors.delete(bp.id)) this.notify();
            return ok;
        } catch (e) {
            this.conditionErrors.set(bp.id, (e as Error).message);
            return true;
        }
    }

    // Recording on/off; turning it on starts an empty history.
    setRecording(on: boolean, capacity = 50000): void {
        this.history = on ? new History(capacity) : null;
        this.notifyStop();
    }

    // Undoes the last recorded instruction: registers, flags, PC, SP, IFF,
    // the bytes it wrote and its ticks. Returns false with no history.
    stepBack(): boolean {
        const e = this.history?.pop();
        if (!e) return false;
        const { cpu, memory, runner } = this.machine;
        if (!runner.paused) this.machine.pause(true);
        for (let k = e.writes.length - 1; k >= 0; k--) memory.write_raw(e.writes[k].address, e.writes[k].old);
        for (let r = 0; r < 8; r++) cpu.regs[r] = e.regs[r];
        cpu.sp = e.sp;
        cpu.pc = e.pc;
        cpu.sf = e.sf;
        cpu.zf = e.zf;
        cpu.hf = e.hf;
        cpu.pf = e.pf;
        cpu.cf = e.cf;
        cpu.iff = e.iff;
        runner.total_ticks -= e.ticks;
        runner.total_instructions -= 1;
        this.clearPending();
        this.resumeGuard = cpu.pc;
        this.record({ kind: "step-back" });
        this.machine.ui.refreshDebugger?.();
        this.notify();
        return true;
    }

    // Switches the breakpoint set to another program's (kept separately in
    // localStorage). Temporary breakpoints are dropped.
    setProgram(name: string): void {
        if (name === this.program) return;
        this.clearPending();
        this.program = name;
        this.breaks = [];
        this.load();
        this.recomputeFlags();
        this.notify();
    }

    private storageKey(): string {
        return this.program ? `${STORAGE_KEY}:${this.program}` : STORAGE_KEY;
    }

    // Heatmap on/off; turning it on starts from zero.
    setHeatmap(on: boolean): void {
        this.heat = on
            ? { exec: new Uint32Array(0x10000), read: new Uint32Array(0x10000), write: new Uint32Array(0x10000) }
            : null;
    }

    resetHeatmap(): void {
        if (this.heat) this.setHeatmap(true);
    }

    // Counts a hit on each breakpoint; stops if any of them reached its
    // count. Returns true if it stopped.
    private fireAll(hits: Breakpoint[], access?: StopInfo["access"]): boolean {
        let stop = false;
        let reason: Omit<StopInfo, "pc" | "ticks" | "instructions" | "deltaTicks" | "deltaInstructions" | "stopwatch"> | null =
            null;
        for (const bp of hits) {
            if (bp.count > 0) {
                bp.hits += 1;
                if (bp.hits < bp.count) continue;
                bp.hits = 0;
            }
            stop = true;
            const pending = this.pendingIds.get(bp.id);
            if (!reason || (reason.kind !== "breakpoint" && !pending)) {
                // A user breakpoint wins over a step-over / run-to-cursor
                // temporary at the same place.
                reason = pending
                    ? { kind: pending }
                    : {
                          kind: "breakpoint",
                          breakpoint: { id: bp.id, type: bp.type, address: bp.address, length: bp.length },
                          access,
                      };
            }
            if (bp.temp) {
                const i = this.breaks.indexOf(bp);
                if (i >= 0) this.breaks.splice(i, 1);
                this.pendingIds.delete(bp.id);
                this.recomputeFlags();
                this.save();
            }
        }
        if (!reason) this.notify();
        else if (access) {
            // Mid-instruction: pause now, so the runner stops after this
            // instruction, and record the stop when it has finished.
            this.accessStop = reason;
            if (!this.machine.runner.paused) this.machine.pause(true);
        } else this.stop(reason);
        return stop;
    }

    // Stops the machine and cancels every pending run command, including
    // temporary breakpoints left by step over / step out / run to cursor
    // when something else stopped first.
    private stop(reason: Pick<StopInfo, "kind" | "breakpoint" | "access">): void {
        this.clearPending();
        this.record(reason);
        if (!this.machine.runner.paused) this.machine.pause(true);
        // A breakpoint hit with the panel closed opens it.
        if (!this.panelAttached) this.machine.ui.showDebugger?.();
        this.machine.ui.refreshDebugger?.();
        this.notify();
    }

    private record(reason: Pick<StopInfo, "kind" | "breakpoint" | "access">): void {
        const { cpu, runner } = this.machine;
        const ticks = runner.total_ticks;
        const instructions = runner.total_instructions;
        this.lastStop = {
            ...reason,
            pc: cpu.pc,
            ticks,
            instructions,
            deltaTicks: ticks - this.lastStopTicks,
            deltaInstructions: instructions - this.lastStopInstructions,
            stopwatch: ticks - this.stopwatchOrigin,
        };
        this.lastStopTicks = ticks;
        this.lastStopInstructions = instructions;
        this.notifyStop();
    }

    // Records a stop the debugger did not cause: a manual pause or a HLT
    // trap. Cancels pending step / step over / step out / run to cursor.
    recordStop(kind: "pause" | "halt"): void {
        this.cancel();
        this.record({ kind });
    }

    // Restarts the stopwatch from the current tick.
    resetStopwatch(): void {
        this.stopwatchOrigin = this.machine.runner.total_ticks;
        if (this.lastStop) this.lastStop = { ...this.lastStop, stopwatch: this.lastStop.ticks - this.stopwatchOrigin };
        this.notifyStop();
    }

    subscribeStop(listener: StopListener): () => void {
        this.stopListeners.add(listener);
        listener(this.lastStop);
        return () => this.stopListeners.delete(listener);
    }

    private notifyStop(): void {
        for (const l of this.stopListeners) l(this.lastStop);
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

    // The tracer hooks into the runner (per instruction) and memory (per
    // access) while the debugger panel is open (attach) or any breakpoint
    // is active, so breakpoints stop the machine with the panel closed too.
    // With neither, nothing is hooked and emulation runs at full speed.
    private panelAttached = false;
    private tracing = false;

    // Called when the debugger panel opens (and by the terminal debugger).
    attach(): void {
        this.panelAttached = true;
        this.syncTracer();
    }

    // Called when the panel closes: pending step / run commands are
    // dropped; active breakpoints keep the tracer attached.
    detach(): void {
        this.panelAttached = false;
        this.cancel();
        this.syncTracer();
    }

    private syncTracer(): void {
        const on = this.panelAttached || this.hasActiveExec || this.hasActiveOpcode || this.hasActiveReadWrite;
        if (on === this.tracing) return;
        this.tracing = on;
        const { runner, memory } = this.machine;
        if (on) {
            runner.tracer = (when) => this.onInstruction(when as "before" | "after");
            memory.tracer = (op, addr, value) => this.onMemoryAccess(op, addr, value);
        } else {
            runner.tracer = null;
            memory.tracer = null;
            this.resumeGuard = -1;
            this.accessStop = null;
            this.history?.discard();
        }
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
        const next = (cpu.pc + i8080_length(op)) & 0xffff;
        this.pendingIds.set(this.add({ type: "exec", address: next, temp: true, sp: cpu.sp }).id, "step-over");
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
        this.pendingIds.set(this.add({ type: "exec", address: addr & 0xffff, temp: true }).id, "run-to-cursor");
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
export function isCall(op: number): boolean {
    return op === 0xcd || op === 0xdd || op === 0xed || op === 0xfd || (op & 0xc7) === 0xc4 || (op & 0xc7) === 0xc7;
}

// RET, its undocumented alias D9 and Rcc.
export function isReturn(op: number): boolean {
    return op === 0xc9 || op === 0xd9 || (op & 0xc7) === 0xc0;
}
