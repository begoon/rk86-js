// Debugger options of the terminal emulator, for headless runs (CI, agents):
//   --break <expr,...>   stop at these exec addresses
//   --watch <expr,...>   stop on a write to these addresses
//   --trace <file>       write one line per executed instruction
//   --trace-from <expr>  start tracing when PC first reaches this address
//   --trace-limit <n>    stop tracing after n lines (default 1 000 000)
// Addresses are rk86_expr expressions: hex (0x1234, 1234h, 1234), Monitor
// symbols (putc, prompt_loop) and, for an .asm program, its labels.
// On a stop the report (reason, registers, instruction, call stack) is
// handed to onStop, which exits.

import type { AsmOptions } from "asm8080";
import { closeSync, openSync, writeSync } from "node:fs";
import { i8080_opcode } from "../core/i8080_disasm.js";
import { callStack } from "../core/rk86_callstack.js";
import Debugger, { type StopInfo } from "../core/rk86_debugger.js";
import { evaluate, machineContext } from "../core/rk86_expr.js";
import type { Machine } from "../core/rk86_machine.js";
import { Symbols } from "../core/rk86_symbols.js";

export interface TerminalDebugOptions {
    breaks?: string;
    watches?: string;
    trace?: string;
    traceFrom?: string;
    traceLimit?: number;
    // An .asm program's source, for its labels, and the options to read the
    // files it includes.
    asmSource?: { name: string; text: string; options?: AsmOptions };
}

const h2 = (v: number) => v.toString(16).toUpperCase().padStart(2, "0");
const h4 = (v: number) => v.toString(16).toUpperCase().padStart(4, "0");

export function terminalDebugWanted(o: TerminalDebugOptions): boolean {
    return Boolean(o.breaks || o.watches || o.trace);
}

function instruction(machine: Machine, symbols: Symbols, pc: number): string {
    const b = [0, 1, 2].map((k) => machine.memory.read_raw((pc + k) & 0xffff));
    const d = i8080_opcode(b[0], b[1], b[2]);
    const ops = [d.arg1, d.arg2].filter(Boolean).join(", ");
    const target = d.arg1 && (d.code || d.data1) ? symbols.at(parseInt(d.arg1, 16))?.name : undefined;
    return `${h4(pc)}  ${b.slice(0, d.length).map(h2).join(" ").padEnd(8)}  ${d.cmd} ${ops}${target ? ` (${target})` : ""}`.trimEnd();
}

function registers(machine: Machine): string {
    const c = machine.cpu;
    const r = c.regs;
    const f = (c.sf << 7) | (c.zf << 6) | (c.hf << 4) | (c.pf << 2) | 0x02 | c.cf;
    return (
        `A=${h2(r[7])} F=${h2(f)} BC=${h4((r[0] << 8) | r[1])} DE=${h4((r[2] << 8) | r[3])} ` +
        `HL=${h4((r[4] << 8) | r[5])} SP=${h4(c.sp)} PC=${h4(c.pc)}`
    );
}

function reason(stop: StopInfo, symbols: Symbols): string {
    const where = symbols.describe(stop.pc);
    const at = `${h4(stop.pc)}${where ? ` (${where})` : ""}`;
    const a = stop.access;
    if (a?.operation === "write") {
        return `запись ${h4(a.address)} ← ${h2(a.value)} (было ${h2(a.old ?? 0)}) командой на ${h4(a.pc)}, PC=${at}`;
    }
    if (a?.operation === "read") return `чтение ${h4(a.address)} → ${h2(a.value)} командой на ${h4(a.pc)}, PC=${at}`;
    return `точка останова на ${at}`;
}

export function setupTerminalDebug(machine: Machine, o: TerminalDebugOptions, onStop: (report: string) => void): void {
    machine.pause ??= (value: boolean) => {
        machine.runner.paused = value;
    };
    const symbols = new Symbols(machine.memory.profile);
    symbols.setProfile(machine.memory.profile, machine.memory.computer);
    if (o.asmSource) symbols.load(o.asmSource.name, o.asmSource.text, o.asmSource.options);
    const dbg = new Debugger(machine);
    dbg.symbolLookup = (n) => symbols.lookup(n);
    const ctx = () =>
        machineContext(
            machine.cpu,
            (a) => machine.memory.read_raw(a),
            (n) => symbols.lookup(n),
        );
    const parseList = (text: string | undefined) =>
        (text ?? "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
            .map((s) => {
                try {
                    return evaluate(s, ctx());
                } catch (e) {
                    throw new Error(`адрес «${s}»: ${(e as Error).message}`);
                }
            });
    for (const address of parseList(o.breaks)) dbg.add({ type: "exec", address });
    for (const address of parseList(o.watches)) dbg.add({ type: "write", address });
    dbg.attach();

    machine.ui.refreshDebugger = () => {
        const stop = dbg.lastStop;
        if (!stop) return;
        const frames = callStack((a) => machine.memory.read_raw(a), machine.cpu.sp, { maxWords: 16 });
        const lines = [
            `останов: ${reason(stop, symbols)}`,
            registers(machine),
            instruction(machine, symbols, machine.cpu.pc),
            `такт ${stop.ticks}, команд ${stop.instructions}`,
        ];
        if (frames.length) {
            lines.push(
                "стек вызовов: " +
                    frames
                        .map(
                            (f) =>
                                `${h4(f.returnAddress)}${symbols.describe(f.returnAddress) ? ` (${symbols.describe(f.returnAddress)})` : ""}`,
                        )
                        .join(" ← "),
            );
        }
        flushTrace();
        onStop(lines.join("\n"));
    };

    // ---- Trace --------------------------------------------------------------

    let fd: number | null = null;
    let buffer = "";
    let written = 0;
    const limit = o.traceLimit ?? 1_000_000;
    const flushTrace = () => {
        if (fd === null) return;
        if (buffer) writeSync(fd, buffer);
        buffer = "";
    };
    if (o.trace) {
        fd = openSync(o.trace, "w");
        let active = o.traceFrom === undefined;
        const from = o.traceFrom === undefined ? -1 : evaluate(o.traceFrom, ctx());
        const inner = machine.runner.tracer;
        machine.runner.tracer = (when: string) => {
            if (when === "before" && fd !== null) {
                if (!active && machine.cpu.pc === from) active = true;
                if (active) {
                    buffer += `${instruction(machine, symbols, machine.cpu.pc).padEnd(34)} ${registers(machine)}\n`;
                    if (buffer.length > 1 << 16) flushTrace();
                    if (++written >= limit) {
                        flushTrace();
                        closeSync(fd);
                        fd = null;
                    }
                }
            }
            inner?.(when);
        };
        process.on("exit", () => {
            if (fd !== null) {
                flushTrace();
                closeSync(fd);
            }
        });
    }
}
