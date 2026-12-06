import type { Machine } from "./rk86_machine.js";
import { vg75_ends_screen } from "./rk86_screen.js";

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

// Decodes video memory into rows of cells following the i8275 rules:
//   $00-$7F  normal char
//   $80-$BF  field attribute (latches color/blink; FA cell blanked or
//            replaced by FIFO byte depending on the chip's F-bit)
//   $C0-$EF  character attribute (RK86 doesn't emit; rendered blank)
//   $F0-$FF  special control — end of row; F2/F3 and F8-FF also end
//            the frame (vg75_ends_screen)
// Shared by the canvas renderer and the screenshot tests' text dumps,
// so both see the same screen content. Colour offset, blink phase and
// reverse/underline painting are the renderer's business.
export function decode_screen(machine: Machine): ScreenCell[][] {
    const { screen, memory } = machine;
    // Latched FA state (color + blink). Persists across rows; only
    // resets at frame start (VRTC). dizzy75 row 8 ends with F8D — the
    // "all attrs set" black color must persist into row 9.
    let latchedAttrs = 0;
    let blink = false;
    let addr = screen.video_memory_base;
    let frameStopped = false;
    const transparent = screen.transparent_attr;
    const FA_PENDING = -1;
    const rows: ScreenCell[][] = [];
    for (let y = 0; y < screen.height; ++y) {
        const cells: ScreenCell[] = new Array(screen.width);
        if (transparent) {
            // Fetch up to `width + K` source bytes per row (FA bytes
            // pull a second byte into a FIFO that fills the FA cells
            // at the end). F1+ stops DMA early.
            const fifo: number[] = [];
            let fifoFlag = false;
            let cellCount = 0;
            let rowStopped = frameStopped;
            let bytesFetched = 0;
            while (cellCount < screen.width && !rowStopped) {
                const raw = memory.read(addr + bytesFetched);
                bytesFetched++;
                if (fifoFlag) {
                    fifo.push(raw);
                    fifoFlag = false;
                    continue;
                }
                if (raw >= 0xf0) {
                    cells[cellCount++] = { ch: 0, attrs: latchedAttrs, blink, isFA: false };
                    rowStopped = true;
                    if (vg75_ends_screen(raw)) frameStopped = true;
                } else if (raw >= 0xc0) {
                    cells[cellCount++] = { ch: 0, attrs: latchedAttrs, blink, isFA: false };
                } else if (raw >= 0x80) {
                    latchedAttrs = raw;
                    blink = (raw & 0x02) !== 0;
                    cells[cellCount++] = { ch: FA_PENDING, attrs: latchedAttrs, blink, isFA: true };
                    fifoFlag = true;
                } else {
                    cells[cellCount++] = { ch: raw, attrs: latchedAttrs, blink, isFA: false };
                }
            }
            while (cellCount < screen.width)
                cells[cellCount++] = { ch: 0, attrs: latchedAttrs, blink, isFA: false };
            let fifoIdx = 0;
            for (let x = 0; x < screen.width; ++x) {
                if (cells[x].ch === FA_PENDING) {
                    cells[x].ch = (fifo[fifoIdx] ?? 0) & 0x7f;
                    fifoIdx++;
                }
            }
            addr += bytesFetched;
            const expected = (y + 1) * screen.width;
            if (addr - screen.video_memory_base < expected) {
                addr = screen.video_memory_base + expected;
            }
        } else {
            // Visible mode: exactly `width` source bytes per row;
            // FA cells render as blanks.
            let rowStopped = frameStopped;
            for (let x = 0; x < screen.width; ++x) {
                const raw = memory.read(addr + x);
                let ch: number;
                let isFA = false;
                if (rowStopped) {
                    ch = 0;
                } else if (raw >= 0xf0) {
                    ch = 0;
                    rowStopped = true;
                    if (vg75_ends_screen(raw)) frameStopped = true;
                } else if (raw >= 0xc0) {
                    ch = 0;
                } else if (raw >= 0x80) {
                    latchedAttrs = raw;
                    blink = (raw & 0x02) !== 0;
                    ch = 0;
                    isFA = true;
                } else {
                    ch = raw;
                }
                cells[x] = { ch, attrs: latchedAttrs, blink, isFA };
            }
            addr += screen.width;
        }
        rows.push(cells);
    }
    return rows;
}
