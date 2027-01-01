import { beforeEach, expect, test } from "bun:test";

import { I8080 } from "../src/lib/core/i8080.js";
import Debugger from "../src/lib/core/rk86_debugger.js";
import type { Machine } from "../src/lib/core/rk86_machine.js";

// A bare 64K machine: the debugger only needs cpu, memory (read/write with
// the tracer hook, read_raw), runner.paused/tracer, pause() and ui.
function buildMachine(program: Record<number, number[]>) {
    const buf = new Uint8Array(0x10000);
    for (const [addr, bytes] of Object.entries(program)) buf.set(bytes, Number(addr));
    const memory = {
        buf,
        tracer: null as ((op: "read" | "write", addr: number, value?: number) => void) | null,
        read(addr: number) {
            this.tracer?.("read", addr & 0xffff);
            return buf[addr & 0xffff];
        },
        write(addr: number, value: number) {
            this.tracer?.("write", addr & 0xffff, value & 0xff);
            buf[addr & 0xffff] = value & 0xff;
        },
        read_raw: (addr: number) => buf[addr & 0xffff],
        write_raw: (addr: number, value: number) => void (buf[addr & 0xffff] = value & 0xff),
    };
    const io = { input: () => 0, output: () => {}, interrupt: () => {} };
    const cpu = new I8080({ memory, io } as never);
    const runner = {
        paused: true,
        tracer: null as ((when: string) => void) | null,
        total_ticks: 0,
        dma_ticks: 0,
        get cpu_ticks(): number {
            return this.total_ticks - this.dma_ticks;
        },
        total_instructions: 0,
        FREQ: 1780000,
    };
    const machine = {
        cpu,
        memory,
        runner,
        ui: {},
        pause: (value: boolean) => (runner.paused = value),
    } as unknown as Machine;
    return { machine, cpu, memory, runner };
}

// Same loop shape as Runner.execute(): before → instruction → after,
// breaking out as soon as something paused the runner.
function run(machine: Machine, limit = 10000): number {
    const { runner, cpu } = machine;
    let n = 0;
    while (!runner.paused && n < limit) {
        runner.tracer!("before");
        if (runner.paused) break;
        runner.total_ticks += cpu.instruction();
        runner.total_instructions += 1;
        n++;
        runner.tracer!("after");
    }
    return n;
}

beforeEach(() => {
    globalThis.localStorage?.clear?.();
});

function setup(program: Record<number, number[]>, pc: number, sp = 0x7000) {
    const m = buildMachine(program);
    m.cpu.pc = pc;
    m.cpu.sp = sp;
    const dbg = new Debugger(m.machine);
    for (const bp of dbg.list().slice()) dbg.remove(bp.id);
    dbg.attach();
    return { ...m, dbg };
}

test("step over a CALL stops at the next instruction after the subroutine", () => {
    // 0000: CALL 0010 ; 0003: NOP ; 0010: MVI A,5 ; RET
    const { machine, cpu, dbg } = setup({ 0x0000: [0xcd, 0x10, 0x00, 0x00], 0x0010: [0x3e, 0x05, 0xc9] }, 0);
    dbg.stepOver();
    run(machine);
    expect(cpu.pc).toBe(0x0003);
    expect(cpu.a()).toBe(5);
    expect(dbg.list()).toHaveLength(0);
});

test("step over a taken JMP is a single step, not a run to pc+3", () => {
    // 0000: JMP 0010 ; 0010: JMP 0010 (would spin forever)
    const { machine, cpu, dbg, runner } = setup({ 0x0000: [0xc3, 0x10, 0x00], 0x0010: [0xc3, 0x10, 0x00] }, 0);
    dbg.stepOver();
    run(machine);
    expect(runner.paused).toBe(true);
    expect(cpu.pc).toBe(0x0010);
    expect(dbg.list()).toHaveLength(0);
});

test("step over a recursive CALL ignores the return address at deeper levels", () => {
    // 0000: CALL 0010 ; 0003: NOP
    // 0010: DCR B ; RZ ; CALL 0010 ; RET
    // The inner calls return to 0016 (inside the routine), but with
    // the routine recursing via 0013 the outer frame's next address
    // 0003 is only reached once at the original SP.
    const { machine, cpu, dbg } = setup(
        {
            0x0000: [0xcd, 0x10, 0x00, 0x00],
            0x0010: [0x05, 0xc8, 0xcd, 0x10, 0x00, 0xc9],
        },
        0,
    );
    cpu.set_b(3);
    // Step into the routine, then step over the recursive CALL at 0012.
    dbg.step();
    run(machine);
    dbg.step();
    run(machine);
    dbg.step();
    run(machine);
    expect(cpu.pc).toBe(0x0012);
    const sp = cpu.sp;
    dbg.stepOver();
    run(machine);
    expect(cpu.pc).toBe(0x0015);
    expect(cpu.sp).toBe(sp);
});

test("step out returns to the caller even after a PUSH in the routine", () => {
    // 0000: CALL 0010 ; 0003: NOP
    // 0010: PUSH B ; CALL 0020 ; POP B ; RET ; 0020: RET
    const { machine, cpu, dbg } = setup(
        {
            0x0000: [0xcd, 0x10, 0x00, 0x00],
            0x0010: [0xc5, 0xcd, 0x20, 0x00, 0xc1, 0xc9],
            0x0020: [0xc9],
        },
        0,
    );
    cpu.set_b(0x12);
    cpu.set_c(0x34); // [SP] after PUSH B would read as 1234
    dbg.step(); // CALL → 0010
    run(machine);
    dbg.step(); // PUSH B
    run(machine);
    expect(cpu.pc).toBe(0x0011);
    dbg.stepOut();
    run(machine);
    expect(cpu.pc).toBe(0x0003);
    expect(cpu.sp).toBe(0x7000);
});

test("a breakpoint hit first cancels a pending step over", () => {
    // 0000: CALL 0010 ; 0003: NOP ; 0010: NOP ; RET
    const { machine, cpu, dbg } = setup({ 0x0000: [0xcd, 0x10, 0x00, 0x00, 0x00], 0x0010: [0x00, 0xc9] }, 0);
    dbg.add({ type: "exec", address: 0x0010 });
    dbg.stepOver();
    run(machine);
    expect(cpu.pc).toBe(0x0010);
    // Only the user breakpoint is left; the step-over temporary is gone.
    expect(dbg.list().map((b) => b.address)).toEqual([0x0010]);
    dbg.go();
    run(machine, 10);
    expect(cpu.pc).not.toBe(0x0003);
});

test("cancel() drops pending step over after a manual pause", () => {
    const { machine, dbg } = setup({ 0x0000: [0xcd, 0x10, 0x00], 0x0010: [0xc3, 0x10, 0x00] }, 0);
    dbg.stepOver();
    run(machine, 50);
    machine.pause(true);
    expect(dbg.list()).toHaveLength(1);
    dbg.cancel();
    expect(dbg.list()).toHaveLength(0);
});

test("resuming from a breakpoint does not re-trigger it, but the next pass does", () => {
    // Loop: 0000: NOP ; JMP 0000
    const { machine, cpu, dbg } = setup({ 0x0000: [0x00, 0xc3, 0x00, 0x00] }, 0);
    dbg.add({ type: "exec", address: 0x0000 });
    dbg.go();
    expect(run(machine)).toBe(0);
    dbg.go();
    expect(run(machine)).toBe(2);
    expect(cpu.pc).toBe(0x0000);
});

test("continuing after a single step onto a breakpoint runs past it", () => {
    // 0000: NOP ; 0001: NOP ; 0002: HLT-free spin JMP 0002
    const { machine, cpu, dbg, runner } = setup({ 0x0000: [0x00, 0x00, 0xc3, 0x02, 0x00] }, 0);
    dbg.add({ type: "exec", address: 0x0001 });
    dbg.step();
    run(machine);
    expect(cpu.pc).toBe(0x0001);
    dbg.go();
    run(machine, 5);
    expect(runner.paused).toBe(false);
    expect(cpu.pc).toBe(0x0002);
});

test("a memory breakpoint does not suppress an exec breakpoint on the next instruction", () => {
    // 0000: STA 7100 ; 0003: NOP
    const { machine, cpu, dbg } = setup({ 0x0000: [0x32, 0x00, 0x71, 0x00] }, 0);
    dbg.add({ type: "write", address: 0x7100 });
    dbg.add({ type: "exec", address: 0x0003 });
    dbg.go();
    run(machine);
    expect(cpu.pc).toBe(0x0003); // stopped by the write, after STA
    dbg.go();
    expect(run(machine)).toBe(0); // exec breakpoint at 0003 fires at once
});

test("read breakpoints ignore instruction fetch but catch data reads", () => {
    // 0000: LDA 0005 ; 0003: NOP ; 0004: NOP ; 0005: data
    const { machine, cpu, dbg, runner } = setup({ 0x0000: [0x3a, 0x05, 0x00, 0x00, 0x00, 0x42] }, 0);
    dbg.add({ type: "read", address: 0x0000, length: 5 }); // code only
    dbg.go();
    run(machine, 4);
    expect(runner.paused).toBe(false);

    cpu.pc = 0;
    runner.paused = true;
    dbg.add({ type: "read", address: 0x0005 });
    dbg.go();
    run(machine);
    expect(runner.paused).toBe(true);
    expect(cpu.pc).toBe(0x0003);
    expect(cpu.a()).toBe(0x42);
});

test("a temporary breakpoint set by the user is removed on hit", () => {
    const { machine, cpu, dbg } = setup({ 0x0000: [0x00, 0x00, 0x00] }, 0);
    dbg.add({ type: "exec", address: 0x0002, temp: true });
    dbg.go();
    run(machine);
    expect(cpu.pc).toBe(0x0002);
    expect(dbg.list()).toHaveLength(0);
});

test("stop reason: exec breakpoint, with ticks and instructions of the run", () => {
    // 0000: NOP ; NOP ; NOP (3 × 4 t)
    const { machine, dbg } = setup({ 0x0000: [0x00, 0x00, 0x00] }, 0);
    const bp = dbg.add({ type: "exec", address: 0x0002 });
    dbg.go();
    run(machine);
    expect(dbg.lastStop).toMatchObject({
        kind: "breakpoint",
        pc: 0x0002,
        breakpoint: { id: bp.id, type: "exec", address: 0x0002 },
        deltaTicks: 8,
        deltaInstructions: 2,
        stopwatch: 8,
    });
    expect(dbg.lastStop!.access).toBeUndefined();
});

test("stop reason: write breakpoint reports value, old value and the writing instruction", () => {
    // 0000: MVI A,42 ; 0002: STA 7100 ; 0005: NOP
    const { machine, dbg, memory } = setup({ 0x0000: [0x3e, 0x42, 0x32, 0x00, 0x71, 0x00] }, 0);
    memory.buf[0x7100] = 0x11;
    dbg.add({ type: "write", address: 0x7100 });
    dbg.go();
    run(machine);
    expect(dbg.lastStop).toMatchObject({
        kind: "breakpoint",
        pc: 0x0005,
        access: { operation: "write", address: 0x7100, value: 0x42, old: 0x11, pc: 0x0002 },
    });
});

test("a write breakpoint stop counts the writing instruction's ticks", () => {
    // 0000: STA 7100 (13 t) ; 0003: NOP (4 t)
    const { machine, dbg } = setup({ 0x0000: [0x32, 0x00, 0x71, 0x00] }, 0);
    dbg.add({ type: "write", address: 0x7100 });
    dbg.go();
    run(machine);
    expect(dbg.lastStop).toMatchObject({ deltaTicks: 13, deltaInstructions: 1, stopwatch: 13 });
    dbg.resetStopwatch();
    expect(dbg.lastStop!.stopwatch).toBe(0);
    dbg.step();
    run(machine);
    expect(dbg.lastStop).toMatchObject({ kind: "step", deltaTicks: 4, deltaInstructions: 1, stopwatch: 4 });
});

test("a PUSH over a write range stops once and counts one hit", () => {
    // 0000: PUSH B ; NOP
    const { machine, cpu, dbg } = setup({ 0x0000: [0xc5, 0x00] }, 0, 0x7002);
    const bp = dbg.add({ type: "write", address: 0x7000, length: 2, count: 2 });
    dbg.go();
    run(machine, 1);
    expect(dbg.list().find((b) => b.id === bp.id)!.hits).toBe(1);
    expect(cpu.pc).toBe(0x0001);
});

test("stop reasons for step, step over, step out and run to cursor", () => {
    // 0000: CALL 0010 ; 0003: NOP ; NOP ; 0010: NOP ; RET
    const { machine, dbg } = setup({ 0x0000: [0xcd, 0x10, 0x00, 0x00, 0x00], 0x0010: [0x00, 0xc9] }, 0);
    dbg.step();
    run(machine);
    expect(dbg.lastStop).toMatchObject({ kind: "step", pc: 0x0010, deltaInstructions: 1, deltaTicks: 17 });
    dbg.stepOut();
    run(machine);
    expect(dbg.lastStop).toMatchObject({ kind: "step-out", pc: 0x0003 });
    dbg.runToCursor(0x0004);
    run(machine);
    expect(dbg.lastStop).toMatchObject({ kind: "run-to-cursor", pc: 0x0004 });
    machine.cpu.pc = 0;
    dbg.stepOver();
    run(machine);
    expect(dbg.lastStop).toMatchObject({ kind: "step-over", pc: 0x0003 });
});

test("a user breakpoint at the step-over target is reported as the breakpoint", () => {
    const { machine, dbg } = setup({ 0x0000: [0xcd, 0x10, 0x00, 0x00], 0x0010: [0xc9] }, 0);
    dbg.add({ type: "exec", address: 0x0003 });
    dbg.stepOver();
    run(machine);
    expect(dbg.lastStop).toMatchObject({ kind: "breakpoint", pc: 0x0003 });
});

test("stopwatch keeps counting across stops until reset", () => {
    const { machine, dbg } = setup({ 0x0000: [0x00, 0x00, 0x00, 0x00] }, 0);
    dbg.step();
    run(machine);
    dbg.step();
    run(machine);
    expect(dbg.lastStop).toMatchObject({ deltaTicks: 4, stopwatch: 8 });
    dbg.resetStopwatch();
    expect(dbg.lastStop!.stopwatch).toBe(0);
    dbg.step();
    run(machine);
    expect(dbg.lastStop).toMatchObject({ deltaTicks: 4, stopwatch: 4 });
});

test("recordStop marks a manual pause and cancels a pending step over", () => {
    const { machine, dbg } = setup({ 0x0000: [0xcd, 0x10, 0x00], 0x0010: [0xc3, 0x10, 0x00] }, 0);
    const seen: (string | undefined)[] = [];
    dbg.subscribeStop((stop) => seen.push(stop?.kind));
    dbg.stepOver();
    run(machine, 30);
    machine.pause(true);
    dbg.recordStop("pause");
    expect(dbg.list()).toHaveLength(0);
    expect(dbg.lastStop).toMatchObject({ kind: "pause", pc: 0x0010, deltaInstructions: 30 });
    expect(seen).toEqual([undefined, "pause"]);
});

test("conditional breakpoints: exec with registers, write with VAL", () => {
    // 0000: INR A ; JMP 0000
    const { machine, cpu, dbg } = setup({ 0x0000: [0x3c, 0xc3, 0x00, 0x00] }, 0);
    dbg.add({ type: "exec", address: 0x0000, condition: "%A==3" });
    dbg.go();
    run(machine);
    expect(cpu.a()).toBe(3);
    for (const bp of dbg.list().slice()) dbg.remove(bp.id);

    // 0100: INR A ; STA 7100 ; JMP 0100
    const m2 = setup({ 0x0100: [0x3c, 0x32, 0x00, 0x71, 0xc3, 0x00, 0x01] }, 0x100);
    m2.dbg.add({ type: "write", address: 0x7100, condition: "VAL==7" });
    m2.dbg.go();
    run(m2.machine);
    expect(m2.memory.buf[0x7100]).toBe(7);
    expect(m2.dbg.lastStop).toMatchObject({ access: { value: 7 } });
});

test("a broken condition stops and reports the error", () => {
    const { machine, dbg } = setup({ 0x0000: [0x00, 0x00] }, 0);
    const bp = dbg.add({ type: "exec", address: 0x0001, condition: "nosuch==1" });
    dbg.go();
    run(machine);
    expect(machine.cpu.pc).toBe(1);
    expect(dbg.conditionErrors.get(bp.id)).toContain("nosuch");
});

test("heatmap counts executed opcodes, data reads and writes (not fetch)", () => {
    // 0000: LDA 0010 ; STA 0011 ; NOP
    const { machine, dbg } = setup({ 0x0000: [0x3a, 0x10, 0x00, 0x32, 0x11, 0x00, 0x00] }, 0);
    dbg.setHeatmap(true);
    dbg.add({ type: "exec", address: 0x0006 });
    dbg.go();
    run(machine);
    const h = dbg.heat!;
    expect([h.exec[0], h.exec[3], h.exec[1]]).toEqual([1, 1, 0]);
    expect([h.read[0x10], h.read[0], h.read[1]]).toEqual([1, 0, 0]);
    expect(h.write[0x11]).toBe(1);
});

test("history records instructions and step back undoes registers, memory and ticks", () => {
    // 0000: MVI A,42 ; STA 7100 ; PUSH B ; NOP
    const { machine, cpu, dbg, memory, runner } = setup({ 0x0000: [0x3e, 0x42, 0x32, 0x00, 0x71, 0xc5, 0x00] }, 0);
    memory.buf[0x7100] = 0x11;
    cpu.set_b(0xab);
    cpu.set_c(0xcd);
    dbg.setRecording(true, 100);
    dbg.add({ type: "exec", address: 0x0006 });
    dbg.go();
    run(machine);
    expect(cpu.pc).toBe(6);
    expect(dbg.history!.size).toBe(3);
    expect(dbg.history!.get(0)).toMatchObject({ pc: 0x0005, bytes: [0xc5, 0x00, 0x00], writes: [{ address: 0x6fff, old: 0 }, { address: 0x6ffe, old: 0 }] });
    const ticks = runner.total_ticks;

    expect(dbg.stepBack()).toBe(true); // undo PUSH B
    expect(cpu.pc).toBe(5);
    expect(cpu.sp).toBe(0x7000);
    expect(runner.total_ticks).toBe(ticks - 11);
    expect(dbg.stepBack()).toBe(true); // undo STA
    expect(memory.buf[0x7100]).toBe(0x11);
    expect(dbg.stepBack()).toBe(true); // undo MVI
    expect(cpu.a()).toBe(0);
    expect(cpu.pc).toBe(0);
    expect(dbg.lastStop?.kind).toBe("step-back");
    expect(dbg.stepBack()).toBe(false);

    // Running forward again replays the same instructions.
    dbg.go();
    run(machine);
    expect(cpu.pc).toBe(6);
    expect(memory.buf[0x7100]).toBe(0x42);
});

test("history does not record an instruction a breakpoint stopped before", () => {
    const { machine, dbg } = setup({ 0x0000: [0x00, 0x00, 0x00] }, 0);
    dbg.setRecording(true, 10);
    dbg.add({ type: "exec", address: 0x0002 });
    dbg.go();
    run(machine);
    expect(dbg.history!.size).toBe(2);
    expect(dbg.history!.get(0)!.pc).toBe(1);
});

test("history ring keeps the newest entries", () => {
    // Endless NOPs.
    const { machine, dbg } = setup({}, 0);
    dbg.setRecording(true, 4);
    dbg.go();
    run(machine, 10);
    expect(dbg.history!.size).toBe(4);
    expect([0, 1, 2, 3].map((n) => dbg.history!.get(n)!.pc)).toEqual([9, 8, 7, 6]);
});

test("breakpoints are kept per program", () => {
    const store = new Map<string, string>();
    const saved = globalThis.localStorage;
    globalThis.localStorage = {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => void store.set(k, v),
        removeItem: (k: string) => void store.delete(k),
    } as Storage;
    try {
        const { dbg } = setup({}, 0);
        dbg.add({ type: "exec", address: 0x1111 });
        dbg.setProgram("GAME.RK");
        expect(dbg.list()).toHaveLength(0);
        dbg.add({ type: "exec", address: 0x2222 });
        dbg.setProgram("");
        expect(dbg.list().map((b) => b.address)).toEqual([0x1111]);
        dbg.setProgram("GAME.RK");
        expect(dbg.list().map((b) => b.address)).toEqual([0x2222]);
        expect([...store.keys()].sort()).toEqual(["rk86:debugger:breakpoints", "rk86:debugger:breakpoints:GAME.RK"]);
    } finally {
        globalThis.localStorage = saved;
    }
});

test("an active breakpoint attaches the tracer with the panel closed and opens the panel on a hit", () => {
    // 0000: NOP ; NOP ; NOP ; JMP 0000
    const m = buildMachine({ 0x0000: [0x00, 0x00, 0x00, 0xc3, 0x00, 0x00] });
    let shown = 0;
    (m.machine.ui as { showDebugger?: () => void }).showDebugger = () => shown++;
    const dbg = new Debugger(m.machine);
    expect(m.runner.tracer).toBeNull();
    expect(m.memory.tracer).toBeNull();

    const bp = dbg.add({ type: "exec", address: 0x0002 });
    expect(m.runner.tracer).not.toBeNull();
    expect(m.memory.tracer).not.toBeNull();

    m.runner.paused = false;
    run(m.machine);
    expect(m.runner.paused).toBe(true);
    expect(m.cpu.pc).toBe(0x0002);
    expect(dbg.lastStop?.kind).toBe("breakpoint");
    expect(shown).toBe(1);

    // Resuming with the panel still closed runs the stopped instruction
    // once and goes on (the resume guard survives).
    m.runner.paused = false;
    run(m.machine, 3);
    expect(m.cpu.pc).not.toBe(0x0002);

    // A disabled breakpoint, with the panel closed, detaches the tracer.
    dbg.update(bp.id, { active: false });
    expect(m.runner.tracer).toBeNull();
    expect(m.memory.tracer).toBeNull();
});

test("with the panel open a stop does not ask to open it, and closing keeps breakpoints armed", () => {
    const m = buildMachine({ 0x0000: [0x00, 0x00, 0x00, 0xc3, 0x00, 0x00] });
    let shown = 0;
    (m.machine.ui as { showDebugger?: () => void }).showDebugger = () => shown++;
    const dbg = new Debugger(m.machine);
    dbg.attach();
    expect(m.runner.tracer).not.toBeNull();
    dbg.add({ type: "exec", address: 0x0001 });
    m.runner.paused = false;
    run(m.machine);
    expect(m.cpu.pc).toBe(0x0001);
    expect(shown).toBe(0);

    dbg.detach();
    expect(m.runner.tracer).not.toBeNull();
    m.runner.paused = false;
    run(m.machine);
    expect(m.cpu.pc).toBe(0x0001);
    expect(shown).toBe(1);
});
