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

export function glyph_segments(char_height: number, underline: number, line_offset: boolean): GlyphSegment[] {
    const segments: GlyphSegment[] = [];
    const last = char_height - 1;
    for (let line = 0; line < char_height; line++) {
        if (underline > 7 && (line === 0 || line === last)) continue;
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
