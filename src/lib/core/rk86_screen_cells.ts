import type { Machine } from "./rk86_machine.js";

// One character cell as the i8275 delivers it to the video logic.
//   ch     — glyph code 0x00-0x7F (0 for blanked cells)
//   attrs  — latched field attribute byte (0x80-0xBF), 0 before the first
//            FA of the frame
//   blink  — the latched FA has D1 (blink) set
//   isFA   — the cell holds a field attribute byte itself
export interface ScreenCell {
    ch: number;
    attrs: number;
    blink: boolean;
    isFA: boolean;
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
    // DMA offset (from video_memory_base) where this frame's fetches
    // ended.
    end_offset: number;
    // The frame was ended by a stop-DMA end-of-screen code (F3, F7, FB,
    // FF): the DMA stopped there instead of running through its count.
    dma_stopped: boolean;
}

// Size of the DMA ring the VT57 feeds the VG75 from: the programmed
// channel count. Autoload reloads the address from the base when it runs
// out. Before the DMA is programmed the ring is just the screen.
export function dma_ring_size(machine: Machine): number {
    const { memory, screen } = machine;
    return memory.video_memory_size || screen.width * screen.height;
}

// Decodes one VG75 frame starting `start_offset` bytes after the DMA base
// (see Screen.tick_frame for where frames start). The address wraps to
// the base when it reaches the end of the programmed count, but a frame
// takes one count's worth of bytes at most: the cells after that are
// blank (SPYSDEM.RK's 38 rows over a 30-row buffer). The model follows
// the 86rk.ru emulator (Vital72, august.crt_8275.js) and Emu80:
//   $00-$7F  normal char
//   $80-$BF  field attribute: latches colour/blink. Visible mode (F=1)
//            blanks the FA cell; transparent mode (F=0) gives the FA no
//            cell, so its cell shows the next non-FA byte and a run of
//            FAs takes one cell (ATTACK.RK's thirty 80h after its FF).
//   $C0-$EF  character attribute (RK86 has no attribute ROM): blank cell
//   $F0-$FF  special code: bit 1 blanks the rest of the screen, else the
//            rest of the row. Without bit 0 the DMA keeps fetching (and
//            discarding) bytes; with bit 0 it stops until the end of the
//            row/screen, so the next row/frame starts right after the
//            code. A code in the last column doesn't stop the row
//            (Emu80).
// `build = false` only advances the DMA (no cells are allocated).
export function decode_frame(machine: Machine, start_offset: number, build = true): DecodedFrame {
    const { screen, memory } = machine;
    const width = screen.width;
    const base = screen.video_memory_base;
    const size = dma_ring_size(machine);
    const transparent = screen.transparent_attr;
    let offset = start_offset % size;
    // Bytes fetched in this frame: one DMA count's worth at most.
    let fetched = 0;
    const fetch = (): number => {
        if (fetched === size) return -1;
        fetched++;
        const value = memory.read_raw((base + offset) & 0xffff);
        offset = offset + 1 === size ? 0 : offset + 1;
        return value;
    };
    // Latched FA state (color + blink). Persists across rows; only
    // resets at frame start (VRTC). dizzy75 row 8 ends with F8D — the
    // "all attrs set" black color must persist into row 9.
    let latchedAttrs = 0;
    let blink = false;
    // Bit 0 — DMA stopped for the row, bit 1 — for the frame by a code,
    // bit 2 — for the frame because the count ran out.
    let stop = 0;
    // Bit 0 — rest of the row blanked, bit 1 — rest of the frame.
    let blanked = 0;
    const rows: ScreenCell[][] = [];
    for (let y = 0; y < screen.height; ++y) {
        stop &= ~1;
        blanked &= ~1;
        const cells: ScreenCell[] = build ? new Array(width) : [];
        for (let x = 0; x < width; ++x) {
            let ch = 0;
            let isFA = false;
            if (!stop) {
                const raw = fetch();
                if (raw < 0) {
                    // The count ran out: the rest of the frame is blank.
                    stop = 4;
                    blanked = 2;
                } else if (raw >= 0xf0) {
                    stop = vg75_stops_dma(raw) ? (raw & 0x03) : 0;
                    blanked = vg75_ends_screen(raw) ? 2 : 1;
                    // In the last cell the row buffer is full anyway: the
                    // row isn't stopped (Emu80).
                    if (x === width - 1) stop &= ~1;
                } else if (raw >= 0xc0) {
                    // Character attribute: no glyph.
                } else if (raw >= 0x80) {
                    latchedAttrs = raw;
                    blink = (raw & 0x02) !== 0;
                    isFA = true;
                    if (transparent) {
                        // Each transparent FA takes no cell of its own, so
                        // a run of them latches the last one and the cell
                        // shows the first byte after the run.
                        let next = fetch();
                        while (next >= 0x80 && next < 0xc0) {
                            latchedAttrs = next;
                            blink = (next & 0x02) !== 0;
                            next = fetch();
                        }
                        ch = next < 0 ? 0 : next & 0x7f;
                    }
                } else {
                    ch = raw;
                }
            }
            if (blanked) ch = 0;
            if (build) cells[x] = { ch, attrs: latchedAttrs, blink, isFA };
        }
        if (build) rows.push(cells);
    }
    return { rows, end_offset: offset, dma_stopped: (stop & 2) !== 0 };
}

// The frame currently on screen: it starts at screen.dma_offset, which
// the runner advances once per emulated frame (Screen.tick_frame).
// Shared by the canvas renderer, the terminal and the screenshot tests'
// text dumps, so all see the same screen content. Colour offset, blink
// phase and reverse/underline painting are the renderer's business.
export function decode_screen(machine: Machine): ScreenCell[][] {
    return decode_frame(machine, machine.screen.dma_offset).rows;
}
