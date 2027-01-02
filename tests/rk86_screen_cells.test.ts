import { expect, test } from "bun:test";

import type { Machine } from "../src/lib/core/rk86_machine.js";
import { Screen } from "../src/lib/core/rk86_screen.js";
import {
    cell_glyph,
    cell_underlined,
    decode_frame,
    decode_screen,
    live_dma,
    vg75_ends_screen,
    vg75_stops_dma,
    type ScreenCell,
} from "../src/lib/core/rk86_screen_cells.js";

const BASE = 0x1000;

// A 4x3 screen over a DMA block of `size` bytes at BASE (channel 3
// reloads the same block unless `reload_size` differs), filled with "A",
// "B", ... (offset 0 = "A") unless `bytes` overrides offsets.
function machineWith(options: {
    bytes?: Record<number, number>;
    size?: number;
    reload_size?: number;
    transparent?: boolean;
    width?: number;
    height?: number;
}): Machine {
    const width = options.width ?? 4;
    const height = options.height ?? 3;
    const size = options.size ?? width * height;
    const buf = new Array(0x10000).fill(0);
    for (let i = 0; i < 26; i++) buf[BASE + i] = 0x41 + i;
    for (const [offset, value] of Object.entries(options.bytes ?? {})) buf[BASE + Number(offset)] = value;
    return {
        memory: {
            read_raw: (address: number) => buf[address],
            video_memory_base: BASE,
            video_memory_size: size,
            dma_reload_base: BASE,
            dma_reload_size: options.reload_size ?? size,
            dma_mode_value: 0xa4,
        },
        screen: {
            width,
            height,
            video_memory_base: BASE,
            transparent_attr: options.transparent ?? false,
            dma_offset: 0,
        },
    } as unknown as Machine;
}

// Decodes a frame from the machine's DMA, `offset` bytes into its block.
function decodeAt(machine: Machine, offset: number) {
    return decode_frame(machine, { ...live_dma(machine), offset });
}

// Rows as text: glyph codes as letters, blank cells as ".".
function text(rows: ScreenCell[][]): string[] {
    return rows.map((cells) => cells.map((cell) => (cell.ch ? String.fromCharCode(cell.ch) : ".")).join(""));
}

test("special codes are decoded by the two low bits", () => {
    const codes = [0xf0, 0xf1, 0xf2, 0xf3, 0xf4, 0xf5, 0xf6, 0xf7, 0xf8, 0xf9, 0xfa, 0xfb, 0xfc, 0xfd, 0xfe, 0xff];
    expect(codes.filter(vg75_ends_screen)).toEqual([0xf2, 0xf3, 0xf6, 0xf7, 0xfa, 0xfb, 0xfe, 0xff]);
    expect(codes.filter(vg75_stops_dma)).toEqual([0xf1, 0xf3, 0xf5, 0xf7, 0xf9, 0xfb, 0xfd, 0xff]);
});

test("a frame without codes takes the whole block and ends at its count", () => {
    const frame = decodeAt(machineWith({}), 0);
    expect(text(frame.rows)).toEqual(["ABCD", "EFGH", "IJKL"]);
    // Channel 2 reloads at the next fetch, so the frame ends at the count.
    expect(frame.end_offset).toBe(12);
});

test("a frame starting inside the block wraps to the base (autoload)", () => {
    const frame = decodeAt(machineWith({}), 6);
    expect(text(frame.rows)).toEqual(["GHIJ", "KLAB", "CDEF"]);
    expect(frame.end_offset).toBe(6);
});

test("a frame longer than the count goes on from the reloaded block", () => {
    const frame = decodeAt(machineWith({ size: 8 }), 0);
    expect(text(frame.rows)).toEqual(["ABCD", "EFGH", "ABCD"]);
    expect(frame.end_offset).toBe(4);
    expect(text(decodeAt(machineWith({ size: 8 }), 6).rows)).toEqual(["GHAB", "CDEF", "GHAB"]);
});

test("at the terminal count channel 2 reloads the channel 3 count", () => {
    const frame = decodeAt(machineWith({ size: 4, reload_size: 16 }), 0);
    expect(text(frame.rows)).toEqual(["ABCD", "ABCD", "EFGH"]);
    expect(frame.end_offset).toBe(8);
    expect(frame.end_size).toBe(16);
});

test("F3 ends the screen and stops the DMA right after it", () => {
    const frame = decodeAt(machineWith({ bytes: { 5: 0xf3 } }), 0);
    expect(text(frame.rows)).toEqual(["ABCD", "E...", "...."]);
    expect(frame.end_offset).toBe(6);
    // The next frame starts there and stops at the same code again.
    const next = decodeAt(machineWith({ bytes: { 5: 0xf3 } }), frame.end_offset);
    expect(text(next.rows)).toEqual(["GHIJ", "KLAB", "CDE."]);
    expect(next.end_offset).toBe(6);
});

test("FF and F7 behave as F3", () => {
    for (const code of [0xff, 0xf7]) {
        const frame = decodeAt(machineWith({ bytes: { 5: code } }), 0);
        expect(text(frame.rows)).toEqual(["ABCD", "E...", "...."]);
        expect(frame.end_offset).toBe(6);
    }
});

test("F2 blanks the rest of the screen but the DMA runs through its count", () => {
    const frame = decodeAt(machineWith({ bytes: { 5: 0xf2 } }), 0);
    expect(text(frame.rows)).toEqual(["ABCD", "E...", "...."]);
    expect(frame.end_offset).toBe(12);
});

test("F1 stops the DMA for the row: the next row starts right after it", () => {
    const frame = decodeAt(machineWith({ bytes: { 5: 0xf1 } }), 0);
    expect(text(frame.rows)).toEqual(["ABCD", "E...", "GHIJ"]);
    expect(frame.end_offset).toBe(10);
});

test("F0 blanks the rest of the row, which still takes its bytes", () => {
    const frame = decodeAt(machineWith({ bytes: { 5: 0xf0 } }), 0);
    expect(text(frame.rows)).toEqual(["ABCD", "E...", "IJKL"]);
    expect(frame.end_offset).toBe(12);
});

test("a stop code in the last column doesn't stop the row", () => {
    const row = decodeAt(machineWith({ bytes: { 3: 0xf1 } }), 0);
    expect(text(row.rows)).toEqual(["ABC.", "EFGH", "IJKL"]);
    expect(row.end_offset).toBe(12);
    const screen = decodeAt(machineWith({ bytes: { 7: 0xf3 } }), 0);
    expect(text(screen.rows)).toEqual(["ABCD", "EFG.", "...."]);
    expect(screen.end_offset).toBe(8);
});

test("a transparent field attribute takes no cell: its cell shows the next byte", () => {
    // The FA takes a byte without a cell: the frame takes one byte more
    // than the count, the first of the reloaded block.
    const frame = decodeAt(machineWith({ bytes: { 1: 0x84 }, transparent: true }), 0);
    expect(text(frame.rows)).toEqual(["ACDE", "FGHI", "JKLA"]);
    expect(frame.rows[0][1]).toEqual({ ch: 0x43, attrs: 0x84, blink: false, isFA: true, code: 0 });
    expect(frame.rows[0][2].attrs).toBe(0x84);
    expect(frame.end_offset).toBe(1);
});

test("a run of transparent field attributes takes one cell", () => {
    // ATTACK.RK: FF, then thirty 80h, then the screen.
    const frame = decodeAt(machineWith({ bytes: { 1: 0x80, 2: 0x84, 3: 0x86 }, transparent: true }), 0);
    // The reloaded block brings the same run again in the last row.
    expect(text(frame.rows)).toEqual(["AEFG", "HIJK", "LAEF"]);
    expect(frame.rows[0][1]).toEqual({ ch: 0x45, attrs: 0x86, blink: true, isFA: true, code: 0 });
    expect(frame.end_offset).toBe(6);
});

test("a run of transparent field attributes is cut at a row's worth of bytes", () => {
    const bytes: Record<number, number> = {};
    for (let i = 0; i < 12; i++) bytes[i] = 0x80;
    const frame = decodeAt(machineWith({ bytes, transparent: true }), 0);
    expect(text(frame.rows)).toEqual(["....", "....", "...."]);
});

test("a visible field attribute is a blank cell of one byte", () => {
    const frame = decodeAt(machineWith({ bytes: { 1: 0x86 } }), 0);
    expect(text(frame.rows)).toEqual(["A.CD", "EFGH", "IJKL"]);
    expect(frame.rows[0][1]).toEqual({ ch: 0, attrs: 0x86, blink: true, isFA: true, code: 0 });
    expect(frame.end_offset).toBe(12);
});

// A real Screen on a machine with a 4x3 ring at BASE.
function screenMachine(bytes: Record<number, number>, size = 12) {
    const machine = machineWith({ bytes, size }) as unknown as {
        memory: Machine["memory"];
        screen: Screen;
        ui: unknown;
        log: () => void;
        runner: { turbo: boolean; total_ticks: number; TICKS_PER_WALL_MS: number };
    };
    machine.ui = { update_screen_geometry() {}, update_video_memory_address() {} };
    machine.log = () => {};
    machine.runner = { turbo: false, total_ticks: 0, TICKS_PER_WALL_MS: 1780 };
    const screen = new Screen(machine as unknown as Machine);
    machine.screen = screen;
    screen.set_geometry(4, 3);
    screen.set_video_memory(BASE);
    return { machine: machine as unknown as Machine, screen };
}

const TICKS_PER_MS = 1780;

test("tick_frame carries the DMA position after a stop-DMA end of screen", () => {
    const { machine, screen } = screenMachine({ 5: 0xf3 });
    const period = screen.frame_period_ms() * TICKS_PER_MS;
    screen.tick_frame(0, TICKS_PER_MS);
    expect(screen.dma_offset).toBe(0);
    screen.tick_frame(period / 2, TICKS_PER_MS);
    expect(screen.dma_offset).toBe(0);
    screen.tick_frame(period, TICKS_PER_MS);
    expect(screen.dma_offset).toBe(6);
    expect(text(decode_screen(machine))).toEqual(["GHIJ", "KLAB", "CDE."]);
    screen.tick_frame(3 * period, TICKS_PER_MS);
    expect(screen.dma_offset).toBe(6);
});

test("tick_frame carries the DMA position after any frame (free-running DMA)", () => {
    // F1 ends the frame before the count runs out: the next one starts
    // there. A frame longer than the count goes on in the reloaded block.
    for (const [bytes, size, offset] of [[{ 5: 0xf1 }, 12, 10], [{ 5: 0xf2 }, 12, 12], [{}, 8, 4]] as const) {
        const { screen } = screenMachine(bytes, size);
        const period = screen.frame_period_ms() * TICKS_PER_MS;
        screen.tick_frame(0, TICKS_PER_MS);
        screen.tick_frame(period, TICKS_PER_MS);
        expect(screen.dma_offset).toBe(offset);
    }
});

test("a channel 3 count one row longer than the frame scrolls the picture", () => {
    // pikachu_scroll_test: the count is the frame size ± a row (or a byte).
    const { machine, screen } = screenMachine({});
    machine.memory.dma_reload_size = 16;
    const period = screen.frame_period_ms() * TICKS_PER_MS;
    const frames: string[][] = [];
    screen.tick_frame(0, TICKS_PER_MS);
    for (let i = 1; i <= 4; i++) {
        // A tick past the boundary: the period isn't a whole number.
        screen.tick_frame(i * period + 1, TICKS_PER_MS);
        frames.push(text(decode_screen(machine)));
    }
    expect(frames).toEqual([
        ["ABCD", "EFGH", "IJKL"],
        ["MNOP", "ABCD", "EFGH"],
        ["IJKL", "MNOP", "ABCD"],
        ["EFGH", "IJKL", "MNOP"],
    ]);
});

test("reprogramming the DMA starts the next frame at the base", () => {
    const { screen } = screenMachine({ 5: 0xf3 });
    const period = screen.frame_period_ms() * TICKS_PER_MS;
    screen.tick_frame(0, TICKS_PER_MS);
    screen.tick_frame(period, TICKS_PER_MS);
    expect(screen.dma_offset).toBe(6);
    screen.set_video_memory(BASE);
    expect(screen.dma_offset).toBe(0);
});

test("a snapshot keeps the DMA position", () => {
    const { screen } = screenMachine({ 5: 0xf3 });
    screen.dma_offset = 6;
    const restored = screenMachine({ 5: 0xf3 }).screen;
    restored.import(screen.export());
    restored.apply_import();
    expect(restored.dma_offset).toBe(6);
});

// Ticks from a frame start to its vertical retrace and to the next frame.
function frameTimes(screen: Screen) {
    const period = screen.frame_period_ms() * TICKS_PER_MS;
    const vrtc = ((screen.width + screen.hrtc_chars) * screen.vrtc_rows * screen.char_height * 1000 * TICKS_PER_MS) /
        Screen.CHAR_CLOCK_HZ;
    return { period, vrtc_start: period - vrtc };
}

test("IR is set at the start of each vertical retrace and cleared by reading it", () => {
    const { machine, screen } = screenMachine({});
    const { period, vrtc_start } = frameTimes(screen);
    const at = (ticks: number) => {
        (machine.runner as { total_ticks: number }).total_ticks = Math.ceil(ticks);
        return screen.read_ir();
    };
    screen.tick_frame(0, TICKS_PER_MS);
    expect(at(vrtc_start - 1)).toBe(false);
    expect(at(vrtc_start)).toBe(true);
    // Reported once: a polling loop sees it once per frame.
    expect(at(vrtc_start + 1)).toBe(false);
    expect(at(period + vrtc_start - 1)).toBe(false);
    expect(at(period + vrtc_start)).toBe(true);
});

test("DMA programmed in the retrace takes effect from the next frame", () => {
    // split_screen_scroll: the program waits for IR, then points the DMA
    // at another block. The frame on screen keeps its start state.
    const { machine, screen } = screenMachine({});
    const { period, vrtc_start } = frameTimes(screen);
    screen.tick_frame(0, TICKS_PER_MS);
    screen.tick_frame(Math.ceil(vrtc_start), TICKS_PER_MS);
    machine.memory.dma_reload_base = BASE + 4;
    machine.memory.dma_reload_size = 8;
    screen.set_video_memory(BASE + 8);
    machine.memory.video_memory_size = 4;
    screen.dma_programmed();
    expect(text(decode_screen(machine))).toEqual(["ABCD", "EFGH", "IJKL"]);
    screen.tick_frame(Math.ceil(period), TICKS_PER_MS);
    // 4 bytes at BASE + 8, then the channel 3 block at BASE + 4.
    expect(text(decode_screen(machine))).toEqual(["IJKL", "EFGH", "IJKL"]);
});

// The frame on a ring of 6 rows in two halves: the CPU acts after row 2 has
// been fetched and before row 3.
function midFrame(act: (machine: Machine, screen: Screen, at: (row: number) => void) => void) {
    const { machine, screen } = screenMachine({});
    screen.set_geometry(4, 6);
    machine.memory.video_memory_size = machine.memory.dma_reload_size = 24;
    const { period, vrtc_start } = frameTimes(screen);
    const runner = machine.runner as { total_ticks: number };
    const at = (row: number) => {
        runner.total_ticks = Math.ceil((vrtc_start * row) / 6);
        screen.before_dma_access();
    };
    screen.tick_frame(0, TICKS_PER_MS);
    at(2.5);
    act(machine, screen, at);
    const during = text(decode_screen(machine));
    screen.tick_frame(Math.ceil(period), TICKS_PER_MS);
    return { during, next: text(decode_screen(machine)), screen };
}

test("DMA programmed during the display takes effect at once and the next frame is rolled", () => {
    const { during, next } = midFrame((_, screen) => {
        screen.set_video_memory(BASE);
        screen.dma_programmed();
    });
    expect(during).toEqual(["ABCD", "EFGH", "IJKL", "ABCD", "EFGH", "IJKL"]);
    expect(next).toEqual(["MNOP", "QRST", "UVWX", "ABCD", "EFGH", "IJKL"]);
});

test("a request while channel 2 is off blanks the rest of the frame and the next starts at the base", () => {
    const { during, next } = midFrame((machine, screen, at) => {
        machine.memory.dma_mode_value = 0x80;
        screen.dma_programmed();
        at(3.5);
        screen.set_video_memory(BASE);
        machine.memory.dma_mode_value = 0xa4;
        screen.dma_programmed();
    });
    expect(during).toEqual(["ABCD", "EFGH", "IJKL", "....", "....", "...."]);
    expect(next).toEqual(["ABCD", "EFGH", "IJKL", "MNOP", "QRST", "UVWX"]);
});

test("channel 2 off between two requests loses nothing", () => {
    const { during, next } = midFrame((machine, screen, at) => {
        machine.memory.dma_mode_value = 0x80;
        screen.dma_programmed();
        at(2.9);
        machine.memory.dma_mode_value = 0xa4;
        screen.dma_programmed();
    });
    expect(during).toEqual(["ABCD", "EFGH", "IJKL", "MNOP", "QRST", "UVWX"]);
    expect(next).toEqual(during);
});

test("preset counters restarts the frame at the next command", () => {
    const { next, screen } = midFrame((_, screen) => {
        screen.stop_counters();
        screen.set_video_memory(BASE);
        screen.dma_programmed();
        screen.tick_frame(1e9, TICKS_PER_MS);
        expect(screen.ir).toBe(false);
        screen.start_counters();
    });
    expect(next).toEqual(["ABCD", "EFGH", "IJKL", "MNOP", "QRST", "UVWX"]);
    expect(screen.dma_offset).toBe(0);
});

test("a new number of lines per row keeps the row the VG75 is at", () => {
    midFrame((machine, screen, at) => {
        screen.change_timing(() => screen.set_char_height(5));
        const { total_ticks } = machine.runner;
        const row = (screen.frame_period_ms() * TICKS_PER_MS) / (6 + screen.vrtc_rows);
        // Half of row 2 was shown; the retrace is 3.5 rows away or less.
        screen.tick_frame(total_ticks + 3 * row, TICKS_PER_MS);
        expect(screen.ir).toBe(false);
        screen.tick_frame(total_ticks + 4 * row, TICKS_PER_MS);
        expect(screen.ir).toBe(true);
        at(0);
    });
});

test("a snapshot taken after a write during the display keeps where the next frame starts", () => {
    midFrame((_, screen) => {
        screen.set_video_memory(BASE);
        screen.dma_programmed();
        // Rows 3-5 are still to be fetched from the base.
        expect(screen.export().dma_offset).toBe(12);
        expect(screen.dma_offset).toBe(0);
    });
});

test("a character attribute has its own blink and highlight and latches nothing", () => {
    const { rows } = decodeAt(machineWith({ bytes: { 0: 0xb4, 1: 0xcf, 2: 0x41 } }), 0);
    expect(rows[0][1]).toEqual({ ch: 0x4f, attrs: 0x97, blink: true, isFA: false, code: 0xcf });
    expect(rows[0][2]).toEqual({ ch: 0x41, attrs: 0xb4, blink: false, isFA: false, code: 0 });
    // Only the code underlines its cell: the latched underline doesn't.
    expect(cell_underlined(rows[0][1])).toBe(false);
    expect(cell_underlined(rows[0][2])).toBe(true);
});

test("text output shows a character attribute's glyph unless it is blanked", () => {
    const { rows } = decodeAt(machineWith({ bytes: { 0: 0xcf, 1: 0xc1, 2: 0xf1, 3: 0x41, 4: 0xcf } }), 0);
    expect(rows[0].map(cell_glyph)).toEqual([0x4f, 0, 0, 0]);
});

test("a character attribute after an end code is blank", () => {
    const { rows } = decodeAt(machineWith({ bytes: { 0: 0xf0, 1: 0xcf } }), 0);
    expect(rows[0][1]).toEqual({ ch: 0, attrs: 0, blink: false, isFA: false, code: 0 });
});
