import { expect, test } from "bun:test";
import { codeRows, operandPreview } from "../src/lib/hexview/listing";
import { i8080_opcode } from "../src/lib/core/i8080_disasm";
import { decode, character } from "../src/lib/hexview/decode";
import { sample, uniqueName, rkHeader } from "../src/lib/hexview/library";

test("every 8080 opcode agrees with the emulator decoder", () => {
    for (let op = 0; op < 256; op++) {
        const ref = i8080_opcode(op, 0x34, 0x12);
        const result = decode("8080", Uint8Array.of(op, 0x34, 0x12), 0, 0);
        expect(result.length).toBe(ref.length);
        expect(result.tokens.map(t => t.text).join("").replace(/\s/g,"")).toBe(ref.instr!.replace(/\s/g,""));
    }
});
test("prefixed, relative, indirect and truncated instructions", () => {
    const asm = (cpu: "Z80" | "6502", ...bytes: number[]) => decode(cpu, Uint8Array.from(bytes), 0, 0x2000);
    expect(asm("Z80", 0xfd,0xcb,0xfe,0x46).tokens.map(t=>t.text).join("")).toBe("BIT 0,(IY-02)");
    expect(asm("Z80", 0xdd,0x36,0xfe,0xab).tokens.map(t=>t.text).join("")).toBe("LD (IX-02),AB");
    expect(asm("6502", 0xd0,0xfc).tokens.at(-1)?.target).toBe(0x1ffe);
    expect(asm("6502", 0x6c,0x34,0x12).tokens.some(t=>t.target===0x1234)).toBe(true);
    expect(asm("6502",0x6c,0x34).length).toBe(1);
});
test("file names, header mapping and character modes", () => {
    const entries = ["test.rk","test_1.rk"].map(name=>({...sample(),name}));
    expect(uniqueName("test.rk",entries)).toBe("test_2.rk");
    expect(rkHeader(Uint8Array.of(0xe6,0x20,0,0x20,0,42))).toEqual({base:0x2000,offset:5});
    expect(character(0x61,"RK")).toBe("А");
    expect(character(0x61,"ASCII")).toBe("a");
});

test("6800 big-endian operands, indexed offsets, and relative branches", () => {
    const asm = (...bytes: number[]) => decode("6800", Uint8Array.from(bytes), 0, 0x2000);
    expect(asm(0xce, 0x12, 0x34).tokens).toEqual([{text: "LDX #"}, {text: "1234", target: 0x1234, operandBytes: 2}]);
    expect(asm(0xbd, 0xab, 0xcd).tokens.at(-1)?.target).toBe(0xabcd);
    expect(asm(0xa6, 0xfe).tokens.map(t => t.text).join("")).toBe("LDAA FE,X");
    expect(asm(0x8d, 0xfc).tokens.at(-1)?.target).toBe(0x1ffe);
    expect(asm(0xbd, 0xab).length).toBe(1);
    expect(asm(0x02).tokens).toEqual([{text: "DB 02"}]);
});

test("data boundaries split truncated code, wrap at 16 bytes, and survive remapping", () => {
    const file = {...sample(), bytes: new Uint8Array(32), regions: [{start: 2, end: 20}, {start: 21, end: 22}]};
    file.bytes.set([0x21, 0x34, 0x12]);
    file.bytes.set([0x21, 0x78, 0x56], 23);
    const rows = codeRows(file, 26, 0);
    expect(rows.map(row => [row.pos, row.length])).toEqual([[0,2], [2,16], [18,3], [21,2], [23,3]]);
    const asmRows = codeRows({...file, mode: "Asm", base: 0xABCB}, 26, 0);
    expect(asmRows.map(row => [row.pos, row.length])).toEqual([[0,2], [2,0], [2,8], [10,8], [18,3], [21,0], [21,2], [23,3]]);
    expect(asmRows.filter(row => !row.length).map(row => row.tokens[0].text)).toEqual(["ABCD:", "ABE0:"]);
    expect(rows[0].tokens[0].text).toBe("DB 21, 34");
    expect(rows[4].tokens.map(token => token.text).join("")).toBe("LXI H, 5678");
    expect(codeRows({...file, offset: 17, base: 0xABCD}, 20, 18)[0]).toMatchObject({
        pos: 17, length: 3, region: file.regions[0], tokens: [],
    });
});

test("operand previews show up to six instructions or sixteen bytes at the mapped address", () => {
    const file = {...sample(), base: 0x2000, offset: 1, bytes: Uint8Array.of(0xff, 0x3e, 0x41, 0xc9, 0, 0xff, 0, 0, 0, 0, 0, 0, 0, 0xc9, 0x42, 0x43, 0x44, 0xc9)};
    const preview = (op: number, low = 0) => operandPreview(file, file.bytes.length,
        decode("8080", Uint8Array.of(op, low, 0x20), 0, 0).tokens).text;
    expect(preview(0xc2)).toBe("; MVI A, 41, RET, NOP, RST 7, NOP, NOP");
    expect(preview(0xcc, 16)).toBe("; RET");
    expect(preview(0xcd, 17)).toBe("");
    expect(preview(0x21)).toBe("; 3E 41 C9 00 FF 00 00 00 00 00 00 00 C9 42 43 44 - >A...........BCD");
});

test("monitor comments apply to 8080 word branches even outside the file", () => {
    const preview = (cpu: "8080" | "Z80", op: number, base: number) => {
        const file = {...sample(), cpu, base, bytes: Uint8Array.of(0)};
        const {tokens} = decode(cpu, Uint8Array.of(op, 0x09, 0xf8), 0, 0);
        return operandPreview(file, file.bytes.length, tokens);
    };
    expect(preview("8080", 0xcd, 0)).toEqual({kind: "system", text: "; вывод символа на экран (C - символ)", href: "https://rk86.ru/monitor/#FCBA"});
    expect(preview("8080", 0xc2, 0xf809).text).toBe("; вывод символа на экран (C - символ)");
    expect(preview("8080", 0x21, 0xf809)).toEqual({kind: "data", text: "; 00 - ."});
    expect(preview("Z80", 0xcd, 0xf809)).toEqual({kind: "code", text: "; NOP"});
});
