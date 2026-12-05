import { expect, test } from "bun:test";
import { AsmError } from "asm8080";

import { rk86_check_sum } from "../src/lib/core/rk86_check_sum.js";
import { parse_rk86_binary } from "../src/lib/core/rk86_file_parser.js";
import { asm_to_rk } from "../src/lib/terminal/asm_rk.js";

const PRIWET = `
org 0
lxi h, msg
call 0f818h
jmp 0f86ch
msg: db 'priwet', 13, 10, 0
`;

test("assembles into an .rk image the emulator parser reads back", () => {
    const { rk, start, end, entry } = asm_to_rk(PRIWET);
    const code = [0x21, 0x09, 0x00, 0xcd, 0x18, 0xf8, 0xc3, 0x6c, 0xf8];
    const text = [..."priwet"].map((c) => c.charCodeAt(0)).concat([13, 10, 0]);
    const payload = code.concat(text);
    expect([start, end, entry]).toEqual([0, payload.length - 1, 0]);
    const file = parse_rk86_binary("priwet.rk", [...rk]);
    expect([file.start, file.end, file.entry]).toEqual([0, payload.length - 1, 0]);
    expect(file.image).toEqual(payload);
    // Trailer: E6 and the big-endian checksum of the payload.
    const sum = rk86_check_sum(payload);
    expect([...rk.slice(-3)]).toEqual([0xe6, sum >> 8, sum & 0xff]);
});

test("fills gaps between sections with zeros", () => {
    const { rk, start, end } = asm_to_rk("org 100h\ndb 1\norg 104h\ndb 2");
    expect([start, end]).toEqual([0x100, 0x104]);
    expect(parse_rk86_binary("x.rk", [...rk]).image).toEqual([1, 0, 0, 0, 2]);
});

test("reports where the code starts when it is not the lowest address", () => {
    const { start, entry } = asm_to_rk("org 200h\nhlt\norg 100h\ndb 1");
    expect([start, entry]).toEqual([0x100, 0x200]);
});

test("rejects overlapping sections, empty programs and bad source", () => {
    expect(() => asm_to_rk("org 100h\ndb 1, 2\norg 101h\ndb 3")).toThrow(/перекрываются/);
    expect(() => asm_to_rk("; nothing")).toThrow();
    expect(() => asm_to_rk("org 0\nfoo a")).toThrow(AsmError);
});
