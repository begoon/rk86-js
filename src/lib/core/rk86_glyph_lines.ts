// Which charROM line the i8275 puts on each scan line of a character row,
// as runs of consecutive lines the renderer can copy at once. The rules are
// the chip's, the same as in Emu80 (Crt8275.cpp, Crt8275Renderer.cpp):
//
//   - line counter mode (SCN4 bit 7, M): 0 = scan line n shows line n;
//     1 = line 0 shows the last line of the row, line n shows n - 1;
//   - the RK86 charROM gets only the three low bits of the line counter,
//     so a line above 7 wraps to the top of the glyph;
//   - an underline position above 7 blanks the first and the last scan line
//     of the row. With the monitor's 10-line rows (0x99, 0x93) this leaves
//     a blank line, the whole glyph and a blank line.

export const GLYPH_LINES = 8;

export interface GlyphSegment {
    // First scan line of the run in the character row.
    line: number;
    // charROM line shown there.
    glyph: number;
    count: number;
}

// Character attribute codes C0-EF (11CCCCBH): the glyph of the code's low
// seven bits goes to the charROM as usual, and CCCC decides where the chip
// blanks it (VSP) and whether it draws the underline (LTEN). From the
// datasheet's table, as in Emu80: blanked above the underline line, blanked
// below it, underlined.
const CHARACTER_ATTRIBUTES: readonly (readonly [boolean, boolean, boolean])[] = [
    [true, false, false],
    [true, false, false],
    [false, true, false],
    [false, true, false],
    [true, false, true],
    [false, false, false],
    [false, false, false],
    [false, true, true],
    [true, true, true],
    [false, false, false],
    [false, false, true],
    [false, false, false],
];

// CCCC of a character attribute code.
export function character_attribute(code: number): number {
    return (code >> 2) & 0x0f;
}

export function character_attribute_blanks_glyph(code: number): boolean {
    return CHARACTER_ATTRIBUTES[character_attribute(code)][0];
}

export function character_attribute_underlined(code: number): boolean {
    return CHARACTER_ATTRIBUTES[character_attribute(code)][2];
}

// `code` is the character attribute code of the cell, 0 for an ordinary
// character. The blank first and last lines are for ordinary characters
// only: a character attribute shows a piece of the glyph there, e.g. the
// two dots above the «О» of code CF (the monster of CHUDOV.RK).
export function glyph_segments(
    char_height: number,
    underline: number,
    line_offset: boolean,
    code = 0,
): GlyphSegment[] {
    const attribute = code ? CHARACTER_ATTRIBUTES[character_attribute(code)] : undefined;
    const segments: GlyphSegment[] = [];
    const last = char_height - 1;
    for (let line = 0; line < char_height; line++) {
        if (attribute) {
            if ((line < underline && attribute[0]) || (line > underline && attribute[1])) continue;
        } else if (underline > 7 && (line === 0 || line === last)) {
            continue;
        }
        const counter = line_offset ? (line === 0 ? last : line - 1) : line;
        const glyph = counter % GLYPH_LINES;
        const previous = segments.at(-1);
        if (previous && previous.line + previous.count === line && previous.glyph + previous.count === glyph) {
            previous.count++;
        } else {
            segments.push({ line, glyph, count: 1 });
        }
    }
    return segments;
}
