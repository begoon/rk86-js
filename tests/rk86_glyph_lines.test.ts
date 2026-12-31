import { expect, test } from "bun:test";

import { character_attribute_underlined, glyph_segments } from "../src/lib/core/rk86_glyph_lines.js";

// The charROM line on every scan line of a row, "." for a blanked one.
function lines(char_height: number, underline: number, line_offset: boolean): string {
    const row = Array(char_height).fill(".");
    for (const { line, glyph, count } of glyph_segments(char_height, underline, line_offset)) {
        for (let i = 0; i < count; i++) row[line + i] = String(glyph + i);
    }
    return row.join("");
}

test("the monitor's 10-line rows show the glyph between two blank lines", () => {
    expect(lines(10, 9, true)).toBe(".01234567.");
    expect(glyph_segments(10, 9, true)).toEqual([{ line: 1, glyph: 0, count: 8 }]);
});

test("8-line rows without the offset show the glyph as is", () => {
    expect(lines(8, 7, false)).toBe("01234567");
});

test("8-line rows with the offset put the last glyph line on top", () => {
    expect(lines(8, 7, true)).toBe("70123456");
});

test("lines above 7 wrap to the top of the glyph", () => {
    expect(lines(9, 6, false)).toBe("012345670");
    expect(lines(9, 6, true)).toBe("001234567");
    expect(lines(10, 7, false)).toBe("0123456701");
});

test("an underline below the glyph blanks the first and last lines", () => {
    expect(lines(10, 9, false)).toBe(".12345670.");
    expect(lines(9, 8, true)).toBe(".0123456.");
});

// The same with a character attribute code in the cell.
function attributeLines(code: number, char_height = 10, underline = 9): string {
    const row = Array(char_height).fill(".");
    for (const { line, glyph, count } of glyph_segments(char_height, underline, true, code)) {
        for (let i = 0; i < count; i++) row[line + i] = String(glyph + i);
    }
    return row.join("");
}

test("character attributes show the glyph above or below the underline", () => {
    // CF is CCCC = 3. With the monitor's rows the first line isn't blanked:
    // it shows line 1 of the glyph (the horns of the monster in CHUDOV.RK).
    expect(attributeLines(0xcf)).toBe("1012345670");
    expect(attributeLines(0xc0)).toBe(".........0");
    expect(attributeLines(0xe0)).toBe(".........0");
    expect(attributeLines(0xcf, 10, 5)).toBe("101234....");
    expect(attributeLines(0xc0, 10, 5)).toBe(".....45670");
    expect(attributeLines(0xd4, 10, 5)).toBe("1012345670");
});

test("character attributes that draw the underline", () => {
    const codes = Array.from({ length: 12 }, (_, cccc) => 0xc0 + cccc * 4);
    expect(codes.filter(character_attribute_underlined)).toEqual([0xd0, 0xdc, 0xe0, 0xe8]);
});
