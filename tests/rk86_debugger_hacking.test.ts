import { expect, test } from "bun:test";

import { evaluate, type ExprContext } from "../src/lib/core/rk86_expr.js";
import { assembleAt, CheatFinder, parsePattern, searchMemory } from "../src/lib/core/rk86_search.js";

const ctx = (names: Record<string, number> = {}, mem: Record<number, number> = {}): ExprContext => ({
    register: (r) => ({ A: 0x20, HL: 0x76d0, SP: 0x7000 })[r],
    readWord: (a) => (mem[a] ?? 0) | ((mem[a + 1] ?? 0) << 8),
    readByte: (a) => mem[a] ?? 0,
    symbol: () => undefined,
    names,
});

test("conditions: comparisons, logic, bitwise, byte reads and VAL", () => {
    expect(evaluate("%A==20", ctx())).toBe(1);
    expect(evaluate("%A!=20", ctx())).toBe(0);
    expect(evaluate("%A==20 && HL>=76D0", ctx())).toBe(1);
    expect(evaluate("%A==21 || HL<76D0", ctx())).toBe(0);
    expect(evaluate("!(%A==21)", ctx())).toBe(1);
    expect(evaluate("%A&F0", ctx())).toBe(0x20);
    expect(evaluate("{7600}==5", ctx({}, { 0x7600: 5, 0x7601: 9 }))).toBe(1);
    expect(evaluate("[7600]", ctx({}, { 0x7600: 5, 0x7601: 9 }))).toBe(0x905);
    expect(evaluate("VAL>80", ctx({ VAL: 0x90 }))).toBe(1);
});

test("search patterns: hex, wildcards, text, mixed", () => {
    expect(parsePattern("3E 05 ?? f8")).toEqual([0x3e, 0x05, null, 0xf8]);
    expect(parsePattern("3E05CD")).toEqual([0x3e, 0x05, 0xcd]);
    expect(parsePattern('"Hi!" 00')).toEqual([0x48, 0x49, 0x21, 0x00]);
    // Cyrillic letters map to 0x60-0x7F.
    const ru = parsePattern("'ДА'");
    expect(ru.every((b) => b !== null && b >= 0x60 && b <= 0x7f)).toBe(true);
    expect(parsePattern("'да'")).toEqual(ru);
    expect(() => parsePattern("")).toThrow();
    expect(() => parsePattern("XYZ")).toThrow();
});

test("searchMemory finds all matches with wildcards", () => {
    const mem = new Uint8Array(0x100);
    mem.set([0xcd, 0x09, 0xf8], 0x10);
    mem.set([0xcd, 0x18, 0xf8], 0x40);
    expect(searchMemory((a) => mem[a & 0xff], [0xcd, null, 0xf8], 0, 0xff)).toEqual([0x10, 0x40]);
});

test("cheat finder narrows to the changed counter", () => {
    const mem = new Uint8Array(0x10);
    mem[3] = 5; // lives
    mem[7] = 5;
    const read = (a: number) => mem[a];
    const finder = new CheatFinder();
    expect(finder.start(read, 0, 0xf)).toBe(16);
    expect(finder.filter(read, "equal", 5)).toBe(2);
    mem[3] = 4; // lost a life
    expect(finder.filter(read, "decreased")).toBe(1);
    expect([...finder.candidates!.keys()]).toEqual([3]);
});

test("inline assembler", () => {
    expect(assembleAt(0x1234, "mvi a, 5")).toEqual([0x3e, 0x05]);
    expect(assembleAt(0x0000, "call putc_x; ret".replace("putc_x", "0F809h"))).toEqual([0xcd, 0x09, 0xf8, 0xc9]);
    expect(assembleAt(0x0100, "jmp $")).toEqual([0xc3, 0x00, 0x01]);
    expect(() => assembleAt(0, "mvx a, 5")).toThrow();
});
