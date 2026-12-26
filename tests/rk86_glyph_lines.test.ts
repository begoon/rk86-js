import { expect, test } from "bun:test";

import { glyph_segments } from "../src/lib/core/rk86_glyph_lines.js";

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
