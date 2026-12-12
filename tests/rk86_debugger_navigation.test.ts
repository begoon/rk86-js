import { expect, test } from "bun:test";

import { callStack } from "../src/lib/core/rk86_callstack.js";
import { evaluate, ExprError, type ExprContext } from "../src/lib/core/rk86_expr.js";
import { RK86_CLASSIC } from "../src/lib/core/rk86_profile.js";
import { parseAsmSource, parseSymbolList, Symbols } from "../src/lib/core/rk86_symbols.js";

function context(memory: Record<number, number> = {}): ExprContext {
    const regs: Record<string, number> = { A: 0x12, B: 0x34, C: 0x56, BC: 0x3456, DE: 0x789a, HL: 0x7600, H: 0x76, L: 0, SP: 0x76c0, PC: 0xf809 };
    const symbols = new Symbols(RK86_CLASSIC);
    return {
        register: (r) => regs[r],
        readWord: (a) => (memory[a] ?? 0) | ((memory[(a + 1) & 0xffff] ?? 0) << 8),
        symbol: (n) => symbols.lookup(n),
    };
}

test("expressions: hex numbers keep working as before", () => {
    const ctx = context();
    for (const [text, value] of [["F803", 0xf803], ["0f803h", 0xf803], ["0x76d0", 0x76d0], ["$12", 0x12], ["BC", 0xbc], ["de", 0xde], ["a", 0xa]] as const) {
        expect(evaluate(text, ctx)).toBe(value);
    }
});

test("expressions: registers, symbols, arithmetic and indirection", () => {
    const ctx = context({ 0x76c0: 0x03, 0x76c1: 0x00, 0x7600: 0x13, 0x7601: 0x78 });
    expect(evaluate("HL", ctx)).toBe(0x7600);
    expect(evaluate("sp+2", ctx)).toBe(0x76c2);
    expect(evaluate("%BC", ctx)).toBe(0x3456);
    expect(evaluate("%a", ctx)).toBe(0x12);
    expect(evaluate("[SP]", ctx)).toBe(0x0003);
    expect(evaluate("[cursor_addr]", ctx)).toBe(0x7813);
    expect(evaluate("putc", ctx)).toBe(0xf809);
    expect(evaluate("putc + 3", ctx)).toBe(0xf80c);
    expect(evaluate("(HL-10)+1", ctx)).toBe(0x75f1);
    expect(evaluate("0-1", ctx)).toBe(0xffff);
    expect(() => evaluate("nosuch", ctx)).toThrow(ExprError);
    expect(() => evaluate("[HL", ctx)).toThrow(ExprError);
    expect(() => evaluate("HL HL", ctx)).toThrow(ExprError);
    expect(() => evaluate("", ctx)).toThrow(ExprError);
});

test("built-in symbols: jump table with comments, implementations, variables, hardware", () => {
    const s = new Symbols(RK86_CLASSIC);
    expect(s.at(0xf809)).toMatchObject({ name: "putc", origin: "monitor" });
    expect(s.at(0xf809)!.comment).toContain("вывод символа");
    expect(s.at(0xfcba)?.name).toBe("putc_impl");
    expect(s.at(0x7600)?.name).toBe("cursor_addr");
    expect(s.at(0xc001)?.name).toBe("vg75_cmd");
    expect(s.lookup("PROMPT_LOOP")).toBe(0xf86c);
    expect(s.describe(0xf80b)).toBe("putc+2");
});

test("symbol lists: several line shapes", () => {
    const list = parseSymbolList(`
        ; comment
        START   EQU 0000h
        loop = 0x0006
        msg: 9
        7700 counter
        COUNTER2                 7701
        garbage line here
    `);
    expect(list.map((s) => [s.name, s.address])).toEqual([
        ["START", 0],
        ["loop", 6],
        ["msg", 9],
        ["counter", 0x7700],
        ["COUNTER2", 0x7701],
    ]);
});

test("asm source: labels, label comments and source lines", () => {
    const info = parseAsmSource(`  org 0
start: lxi h, msg   ; entry point
  call 0F818h
loop: jmp loop
msg: db "hi", 0
`);
    expect(info.symbols.map((s) => [s.name, s.address])).toEqual([
        ["LOOP", 6],
        ["MSG", 9],
        ["START", 0],
    ]);
    expect(info.symbols.find((s) => s.name === "START")?.comment).toBe("entry point");
    expect(info.lines.get(3)).toBe("call 0F818h");
    expect(info.lines.get(6)).toBe("loop: jmp loop");
});

test("user symbols override built-in ones and can be cleared", () => {
    const s = new Symbols(RK86_CLASSIC);
    s.load("prog.sym", "F809 myputc\n0100 main");
    expect(s.at(0xf809)?.name).toBe("myputc");
    expect(s.lookup("main")).toBe(0x100);
    s.clearUser();
    expect(s.at(0xf809)?.name).toBe("putc");
    expect(s.lookup("main")).toBeUndefined();
});

test("call stack keeps only words that follow a CALL or RST", () => {
    const mem = new Uint8Array(0x10000);
    // 0100: CALL 0200 → return 0103; 0203: RST 1 → return 0204; 0300: data
    mem.set([0xcd, 0x00, 0x02], 0x100);
    mem[0x203] = 0xcf;
    const sp = 0x7000;
    const push = (slot: number, w: number) => ((mem[slot] = w & 0xff), (mem[slot + 1] = w >> 8));
    push(sp, 0x0204); // innermost: RST 1 at 0203
    push(sp + 2, 0x1234); // a pushed register, not a return address
    push(sp + 4, 0x0103); // CALL 0200 at 0100
    mem[0xffff] = 0xff; // ROM end: RST 7; zero words must not read as its returns
    const frames = callStack((a) => mem[a], sp, { maxWords: 6 });
    expect(frames).toEqual([
        { slot: 0x7000, returnAddress: 0x0204, callAddress: 0x0203, target: 0x0008 },
        { slot: 0x7004, returnAddress: 0x0103, callAddress: 0x0100, target: 0x0200 },
    ]);
});

test("built-in names can be hidden from display but still resolve by name", () => {
    const s = new Symbols(RK86_CLASSIC);
    s.load("prog.sym", "start EQU 0100h");
    s.setBuiltinShown(false);
    expect(s.at(0xf809)).toBeUndefined();
    expect(s.describe(0xf80a)).toBe("");
    expect(s.lookup("putc")).toBe(0xf809);
    expect(s.at(0x0100)?.name).toBe("start");
    s.setBuiltinShown(true);
    expect(s.at(0xf809)?.name).toBe("putc");
});
