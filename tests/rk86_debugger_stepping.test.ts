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
        tracer: null as ((op: "read" | "write", addr: number) => void) | null,
        read(addr: number) {
            this.tracer?.("read", addr & 0xffff);
            return buf[addr & 0xffff];
        },
        write(addr: number, value: number) {
            this.tracer?.("write", addr & 0xffff);
            buf[addr & 0xffff] = value & 0xff;
        },
        read_raw: (addr: number) => buf[addr & 0xffff],
    };
    const io = { input: () => 0, output: () => {}, interrupt: () => {} };
    const cpu = new I8080({ memory, io } as never);
    const runner = { paused: true, tracer: null as ((when: string) => void) | null };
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
        cpu.instruction();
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
