import { character_attribute_blanks_glyph, character_attribute_underlined } from "./rk86_glyph_lines.js";
import type { Machine } from "./rk86_machine.js";

// One character cell as the i8275 delivers it to the video logic.
//   ch     — glyph code 0x00-0x7F (0 for blanked cells)
//   attrs  — latched field attribute byte (0x80-0xBF), 0 before the first
//            FA of the frame
//   blink  — the latched FA has D1 (blink) set
//   isFA   — the cell holds a field attribute byte itself
//   code   — the character attribute code C0-EF the cell holds, else 0.
//            `ch` is its glyph, `attrs` has its own H and B bits and
//            the latched colour and reverse; glyph_segments() tells which
//            lines of the glyph show
export interface ScreenCell {
    ch: number;
    attrs: number;
    blink: boolean;
    isFA: boolean;
    code: number;
}

// The glyph of a cell for text output, which can't show parts of a glyph:
// a character attribute that blanks the glyph above the underline is blank.
export function cell_glyph(cell: ScreenCell): number {
    return cell.code && character_attribute_blanks_glyph(cell.code) ? 0 : cell.ch;
}

// The underline comes from the latched field attribute (not on the FA cell
// itself) or from the character attribute code.
export function cell_underlined(cell: ScreenCell): boolean {
    if (cell.code) return character_attribute_underlined(cell.code);
    return !cell.isFA && (cell.attrs & 0x20) !== 0;
}

// Special control codes F0-FF of the VG75 (i8275). The datasheet defines
// F0 end of row, F1 end of row + stop DMA, F2 end of screen and F3 end of
// screen + stop DMA. F4-FF are not defined there; like Emu80 and the
// 86rk.ru emulator the chip is taken to decode only the two low bits:
// bit 1 ends the screen (else the row), bit 0 stops DMA.
export function vg75_ends_screen(code: number): boolean {
    return (code & 0x02) !== 0;
}

export function vg75_stops_dma(code: number): boolean {
    return (code & 0x01) !== 0;
}

export interface DecodedFrame {
    rows: ScreenCell[][];
    // Bytes the DMA fetched for each row.
    row_bytes: number[];
    // Where the DMA is when the frame ends, so where the next frame
    // starts: `end_offset` bytes into the channel 2 block at `end_base` of
    // `end_size` bytes (a block reloaded from channel 3 if the count ran
    // out during the frame).
    end_offset: number;
    end_base: number;
    end_size: number;
}

// State of the VT57 DMA feeding the VG75: `offset` bytes into the
// channel 2 block of `size` bytes at `base`, and the channel 3 values
// channel 2 reloads when its count runs out (autoload).
export interface DmaState {
    base: number;
    size: number;
    offset: number;
    reload_base: number;
    reload_size: number;
}

// Where the VG75 is in a frame: it has asked for the first `bytes` bytes of
// row `row`.
export interface FramePosition {
    row: number;
    bytes: number;
}

// A CPU write to the DMA while the frame was being fetched: from `at` on
// the DMA goes on from `dma`. With `enabled` false channel 2 is off.
export interface DmaChange {
    at: FramePosition;
    dma: DmaState;
    enabled: boolean;
}

// The DMA as the CPU has left it: the channel 2 block at
// screen.video_memory_base, screen.dma_offset bytes in, and channel 3.
// Before the DMA is programmed the block is just the screen.
export function live_dma(machine: Machine): DmaState {
    const { memory, screen } = machine;
    const size = memory.video_memory_size || screen.width * screen.height;
    return {
        base: screen.video_memory_base,
        size,
        offset: screen.dma_offset,
        // Not programmed yet (an old snapshot): reload the same block.
        reload_base: memory.dma_reload_size ? memory.dma_reload_base : screen.video_memory_base,
        reload_size: memory.dma_reload_size || size,
    };
}

// Decodes one VG75 frame fetched by the DMA from state `dma` (see
// Screen.tick_frame for where frames start). The DMA runs free, as on the
// hardware and in Emu80: when the count runs out (terminal count),
// autoload reloads channel 2 from channel 3 and the frame goes on
// fetching from there. split_screen_scroll shows two independently
// scrolled halves this way: a 15-row channel 2 block, then channel 3. A frame that takes more or fewer bytes than the count makes
// the next one start elsewhere in the buffer, so the picture rolls:
// pikachu_scroll_test scrolls by setting the channel 3 count to the frame
// size ± 1 or ± 78 bytes. The codes follow the 86rk.ru emulator (Vital72,
// august.crt_8275.js) and Emu80:
//   $00-$7F  normal char
//   $80-$BF  field attribute: latches colour/blink. Visible mode (F=1)
//            blanks the FA cell; transparent mode (F=0) gives the FA no
//            cell, so its cell shows the next non-FA byte and a run of
//            FAs takes one cell (ATTACK.RK's thirty 80h after its FF).
//   $C0-$EF  character attribute: the glyph of the low seven bits, partly
//            blanked and underlined by the code (glyph_segments), with
//            the code's own blink and highlight. Latches nothing.
//   $F0-$FF  special code: bit 1 blanks the rest of the screen, else the
//            rest of the row. Without bit 0 the DMA keeps fetching (and
//            discarding) bytes; with bit 0 it stops until the end of the
//            row/screen, so the next row/frame starts right after the
//            code. A code in the last column doesn't stop the row
//            (Emu80).
// `changes` are the CPU's writes to the DMA during the frame, in order: each
// takes effect at its place, even in the middle of a row, as on the
// hardware. If the VG75 asks for a byte while channel 2 is off (DMA
// underrun), that row and the rest of the frame are blank and no more
// bytes are fetched until the next frame.
// `build = false` only advances the DMA (no cells are allocated), and
// `until` stops it at that place of the frame.
export function decode_frame(
    machine: Machine,
    dma: DmaState,
    build = true,
    changes: DmaChange[] = [],
    until?: FramePosition,
): DecodedFrame {
    const { screen, memory } = machine;
    const width = screen.width;
    let { base, size, offset } = dma;
    const transparent = screen.transparent_attr;
    let { reload_base, reload_size } = dma;
    let enabled = true;
    let underrun = false;
    let next_change = 0;
    const apply = (change: DmaChange): void => {
        ({ base, size, offset, reload_base, reload_size } = change.dma);
        enabled = change.enabled;
    };
    const fetch = (): number => {
        for (; next_change < changes.length; ++next_change) {
            const { at } = changes[next_change];
            if (at.row > y || (at.row === y && at.bytes > fetched)) break;
            apply(changes[next_change]);
        }
        if (!enabled) {
            underrun = true;
            return 0;
        }
        if (offset >= size) {
            // Terminal count: autoload reloads channel 2 from channel 3.
            base = reload_base;
            size = reload_size;
            offset = 0;
        }
        const value = memory.read_raw((base + offset) & 0xffff);
        offset++;
        fetched++;
        return value;
    };
    // Latched FA state (color + blink). Persists across rows; only
    // resets at frame start (VRTC). dizzy75 row 8 ends with F8D — the
    // "all attrs set" black color must persist into row 9.
    let latchedAttrs = 0;
    let blink = false;
    // Bit 0 — DMA stopped for the row, bit 1 — for the frame.
    let stop = 0;
    // Bit 0 — rest of the row blanked, bit 1 — rest of the frame.
    let blanked = 0;
    const rows: ScreenCell[][] = [];
    const row_bytes: number[] = [];
    let fetched = 0;
    let y = 0;
    for (; y < screen.height; ++y) {
        if (until && y > until.row) break;
        stop &= ~1;
        blanked &= ~1;
        fetched = 0;
        const cells: ScreenCell[] = build ? new Array(width) : [];
        for (let x = 0; x < width; ++x) {
            let ch = 0;
            let isFA = false;
            let code = 0;
            if (until && y === until.row && fetched >= until.bytes) break;
            if (!stop && !underrun) {
                const raw = fetch();
                if (raw >= 0xf0) {
                    stop = vg75_stops_dma(raw) ? (raw & 0x03) : 0;
                    blanked = vg75_ends_screen(raw) ? 2 : 1;
                    // In the last cell the row buffer is full anyway: the
                    // row isn't stopped (Emu80).
                    if (x === width - 1) stop &= ~1;
                } else if (raw >= 0xc0) {
                    code = raw;
                    ch = raw & 0x7f;
                } else if (raw >= 0x80) {
                    latchedAttrs = raw;
                    blink = (raw & 0x02) !== 0;
                    isFA = true;
                    if (transparent) {
                        // Each transparent FA takes no cell of its own, so
                        // a run of them latches the last one and the cell
                        // shows the first byte after the run. The run is
                        // cut at a row's worth of bytes, so memory full of
                        // FAs can't keep the free-running DMA going forever.
                        let next = fetch();
                        for (let run = 1; next >= 0x80 && next < 0xc0 && run < width; ++run) {
                            latchedAttrs = next;
                            blink = (next & 0x02) !== 0;
                            next = fetch();
                        }
                        ch = next & 0x7f;
                    }
                } else {
                    ch = raw;
                }
            }
            if (blanked) ch = code = 0;
            if (!build) continue;
            cells[x] = code
                ? { ch, attrs: (latchedAttrs & 0x9c) | (code & 0x03), blink: (code & 0x02) !== 0, isFA, code }
                : { ch, attrs: latchedAttrs, blink, isFA, code };
        }
        row_bytes.push(fetched);
        if (build) rows.push(underrun ? blank_row(width) : cells);
    }
    // The ones after the last fetch: the next frame starts from them.
    for (; next_change < changes.length; ++next_change) apply(changes[next_change]);
    return { rows, row_bytes, end_offset: offset, end_base: base, end_size: size };
}

function blank_row(width: number): ScreenCell[] {
    return Array.from({ length: width }, () => ({ ch: 0, attrs: 0, blink: false, isFA: false, code: 0 }));
}

// The frame currently on screen: fetched from the DMA state recorded when
// it started (screen.frame_dma, see Screen.tick_frame), against memory as
// it is now, with the CPU's DMA writes during the frame (screen.dma_changes)
// at their places. Shared by the canvas renderer, the
// terminal and the screenshot tests' text dumps, so all see the same
// screen content. Colour offset, blink phase and reverse/underline
// painting are the renderer's business. All cells are blank while the
// VG75 display is off.
export function decode_screen(machine: Machine): ScreenCell[][] {
    const { screen } = machine;
    if (screen.display_off) {
        return Array.from({ length: screen.height }, () => blank_row(screen.width));
    }
    return decode_frame(machine, screen.frame_dma, true, screen.dma_changes).rows;
}
