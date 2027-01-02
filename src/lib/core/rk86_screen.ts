import { DEFAULT_COLOR_MODE, type ColorMode } from "./rk86_colors.js";
import { fromHex, hex16 } from "./hex.js";
import type { Machine } from "./rk86_machine.js";
import type { Renderer } from "./rk86_renderer_interface.js";
import { decode_frame, live_dma, type DmaChange, type DmaState, type FramePosition } from "./rk86_screen_cells.js";

export interface ScreenSnapshot {
    scale_x: number;
    scale_y: number;
    width: number;
    height: number;
    cursor_state: number;
    cursor_x: number;
    cursor_y: number;
    video_memory_base: string;
    video_memory_size: string;
    light_pen_x: number;
    light_pen_y: number;
    light_pen_active: number;
    // DMA offset of the frame on screen; absent in older snapshots.
    dma_offset?: number;
    // 1 when the VG75 display is off; absent when it is on.
    display_off?: number;
    // 1 when the VG75 interrupts are disabled, so IR stays clear; absent
    // when they are enabled.
    interrupts_off?: number;
    // The VG75 "start display" parameters, when not the monitor's.
    burst?: { count: number; space: number };
}

export type RenderMode = "vg75" | "monitor";

export class Screen {
    // Тактовая частота символьного клока ВГ75 в РК86: pixel_clock (8 МГц) /
    // font_width (6) ≈ 1.333 МГц. Используется для расчёта FramePeriod
    // из регистров ВГ75 (см. frame_period_ms).
    static CHAR_CLOCK_HZ = 8_000_000 / 6;
    // Фолбэк, когда рендер вызывается до инициализации ВГ75 (ready=false).
    static #IDLE_RENDER_MS = 40;
    // Half-period of the i8275 field-attribute blink (D1): glyphs of
    // blinking fields are hidden while blink_off is true.
    static BLINK_PHASE_MS = 320;

    machine: Machine;
    cursor_rate: number;
    scale_x: number;
    scale_y: number;
    width: number;
    height: number;
    cursor_state: boolean;
    cursor_x: number;
    cursor_y: number;
    light_pen_x: number;
    light_pen_y: number;
    light_pen_active: number;
    video_memory_base = 0;
    video_memory_size = 0;
    transparent_attr = false;
    // Total scan lines per character row (= char_height of the i8275 SCN3
    // low nibble + 1). The charROM glyph is always 8 scan lines tall; which
    // glyph line each scan line shows is decided by glyph_segments(). The
    // RK86 monitor programs 10 (a blank line, the glyph, a blank line);
    // programs that want gap-less line graphics drop this to 8.
    char_height = 10;
    // Scan line index (0-based) where the i8275 asserts LTEN, drawing the
    // underline bar. From SCN3 high nibble. Standard monitor's 0x99 →
    // line 9 (the last scan line of a 10-line row); programs may move it
    // higher. Above 7 it also blanks the first and last scan lines.
    underline_scanline = 9;
    // SCN4 bit 7 (M), the line counter mode: when set, the first scan line
    // of a row shows the last glyph line and the rest move down by one.
    // The standard monitor sets it (0x93).
    line_offset = true;
    // The VG75 shows no picture: set by its "reset" (00-1F) and "stop
    // display" (40-5F) commands until "start display" (20-3F). Programs for
    // other machines hit them by writing to their own ports in C000-DFFF
    // (D903 is the sound of the Партнёр and the VG75 command register here).
    // Only the picture goes: the frame clock and the DMA keep running.
    display_off = false;
    color_mode: ColorMode = DEFAULT_COLOR_MODE;
    // The character set on screen, 0 or 1 (always 0 on the RK).
    charset = 0;
    // The INTE line, for the computers where it chooses the character set: a frame
    // is drawn with the set of its retrace, as in Emu80. Programs that switch it
    // back and forth would flicker otherwise.
    inte = 0;
    charset_inte = false;
    // Show only the part of the frame an old TV shows (overscan crop,
    // see tvWindow in web/renderer.ts). A display option, not saved in
    // snapshots.
    tv_crop = false;
    ready = false;
    // HRTC chars и VRTC rows из инициализации ВГ75 (SCN4 нижний ниббл,
    // SCN2 верхние 2 бита). Дефолты совпадают со значениями, которые
    // ставит штатный монитор РК86 (SCN2 = 0x1D → V=1, SCN4 = 0x93 →
    // H=8). Используются в frame_period_ms().
    hrtc_chars = 8;
    vrtc_rows = 1;
    // Режим перерисовки канваса:
    //   "vg75"    — setTimeout с периодом frame_period_ms() (~50 Гц).
    //   "monitor" — requestAnimationFrame на каждом vblank хоста.
    // Терминал и Node-окружения работают только в "vg75" (rAF отсутствует).
    render_mode: RenderMode = "vg75";
    // Offset into the channel 2 block at video_memory_base where the VT57
    // DMA is (the live DMA, see live_dma()). The DMA runs free, as on the
    // hardware: each frame starts where the previous one stopped fetching
    // (after its last byte, or right after a stop-DMA end-of-screen code:
    // ATTACK.RK puts FF in row 0 and its screen starts right after it),
    // and the count running out reloads the block from channel 3. So a
    // frame that takes more or fewer bytes than the count rolls the
    // picture (pikachu_scroll_test does it on purpose; SPYSDEM, FORMULA
    // and STOPKR program a 34-38 row VG75 over the monitor's 30-row count
    // and roll as on the hardware). Moved to where the frame's fetches end
    // at the start of each vertical retrace (tick_frame()); reset when the
    // CPU programs the channel 2 address (the counter keeps what was left
    // of the block, see Memory).
    dma_offset = 0;
    // The DMA as it was when the frame on screen started: decode_screen()
    // fetches the frame from it. Recorded at every frame boundary.
    frame_dma: DmaState = { base: 0, size: 0, offset: 0, reload_base: 0, reload_size: 0 };
    // The CPU's writes to the DMA since that frame started.
    dma_changes: DmaChange[] = [];
    // VG75 status bit IR (20h): set at the start of every vertical
    // retrace, cleared by reading the status register (read_status()), as
    // on the i8275 and in Emu80. Programs that wait for it to reprogram the
    // DMA (split_screen_scroll, pikachu_scroll_test, hwscroll) run once
    // per frame.
    ir = false;

    // IR is set only while this is on: "start display" and "enable
    // interrupts" turn it on, "reset" and "disable interrupts" off.
    interrupts_enabled = true;

    // DMA bursts of the VG75, from its "start display" command: the number of
    // characters it asks for at once and the pause between the bursts, in
    // character clocks. The monitor's 27h gives 8 and 7.
    burst_count = 8;
    burst_space = 7;
    // The VG75 asks for no DMA after "reset" until "start display".
    dma_requests = true;

    private renderer!: Renderer;
    private render_timer?: ReturnType<typeof setTimeout>;
    private render_frame?: number;

    constructor(machine: Machine) {
        this.machine = machine;

        this.cursor_rate = 500;

        this.scale_x = 1;
        this.scale_y = 1;

        this.width = 78;
        this.height = 30;

        this.cursor_state = false;
        this.cursor_x = 0;
        this.cursor_y = 0;

        this.light_pen_x = 0;
        this.light_pen_y = 0;
        this.light_pen_active = 0;
    }

    export(): ScreenSnapshot {
        const h16 = (n: number) => "0x" + hex16(n);
        const next_frame = this.next_frame_dma();
        return {
            scale_x: this.scale_x,
            scale_y: this.scale_y,
            width: this.width,
            height: this.height,
            cursor_state: this.cursor_state ? 1 : 0,
            cursor_x: this.cursor_x,
            cursor_y: this.cursor_y,
            video_memory_base: h16(next_frame?.base ?? this.video_memory_base),
            video_memory_size: h16(this.video_memory_size),
            light_pen_x: this.light_pen_x,
            light_pen_y: this.light_pen_y,
            light_pen_active: this.light_pen_active,
            dma_offset: next_frame?.offset ?? this.dma_offset,
            ...(this.display_off ? { display_off: 1 } : {}),
            ...(this.interrupts_enabled ? {} : { interrupts_off: 1 }),
            ...(this.burst_count !== 8 || this.burst_space !== 7
                ? { burst: { count: this.burst_count, space: this.burst_space } }
                : {}),
        };
    }

    import(snapshot: ScreenSnapshot) {
        const h = fromHex;
        this.scale_x = h(snapshot.scale_x);
        this.scale_y = h(snapshot.scale_y);
        this.width = h(snapshot.width);
        this.height = h(snapshot.height);
        this.cursor_state = h(snapshot.cursor_state) ? true : false;
        this.cursor_x = h(snapshot.cursor_x);
        this.cursor_y = h(snapshot.cursor_y);
        this.video_memory_base = h(snapshot.video_memory_base);
        this.video_memory_size = h(snapshot.video_memory_size);
        this.light_pen_x = h(snapshot.light_pen_x);
        this.light_pen_y = h(snapshot.light_pen_y);
        this.light_pen_active = h(snapshot.light_pen_active);
        this.imported_dma_offset = h(snapshot.dma_offset ?? 0);
        this.display_off = snapshot.display_off === 1;
        this.dma_requests = !this.display_off;
        this.interrupts_enabled = snapshot.interrupts_off !== 1;
        this.burst_count = snapshot.burst?.count ?? 8;
        this.burst_space = snapshot.burst?.space ?? 7;
    }

    private imported_dma_offset = 0;

    apply_import() {
        this.set_geometry(this.width, this.height);
        // set_video_memory() restarts the DMA at the base, as a CPU write
        // would; the snapshot's frame position is put back after it.
        this.set_video_memory(this.video_memory_base);
        this.dma_offset = this.imported_dma_offset;
        this.counters_stopped = false;
        this.restart_frame(-1);
    }

    start(renderer: Renderer) {
        this.stop();
        this.renderer = renderer;
        this.renderer.connect(this.machine);
        this.schedule_next_render();
    }

    stop(): void {
        clearTimeout(this.render_timer);
        if (this.render_frame !== undefined) cancelAnimationFrame(this.render_frame);
        this.render_timer = undefined;
        this.render_frame = undefined;
    }

    set_render_mode(mode: RenderMode): void {
        if (this.render_mode === mode) return;
        this.render_mode = mode;
        // Активный таймер досидит до конца и сам перепланирует уже по
        // новому режиму через schedule_next_render — отдельного cancel
        // не требуется.
    }

    // Период кадра ВГ75 в миллисекундах. Стандартная формула i8275:
    //   chs = (CharsPerRow + HRTCCharCount) × (RowsNo + VRTCRowCount) × LinesNo
    //   period_ms = 1000 × chs / char_clock_hz
    // У РК86 со штатным монитором (H=8, V=1): (78+8) × (30+1) × 10
    // / 1.333МГц ≈ 20 мс (≈ 50 Гц), как у реального железа.
    frame_period_ms(): number {
        const chars = (this.width + this.hrtc_chars) * (this.height + this.vrtc_rows) * this.char_height;
        return (1000 * chars) / Screen.CHAR_CLOCK_HZ;
    }

    // CPU-tick-driven cursor blink. Wall-clock setTimeout made cursor_state
    // non-deterministic under --turbo (blinks decouple from emulated time).
    // Called by the runner on every batch; we advance our own tick counter.
    private last_flip_ticks = 0;
    tick_cursor(total_ticks: number, ticks_per_flip: number): void {
        if (this.machine.runner.turbo) {
            this.cursor_state = true;
            this.last_flip_ticks = total_ticks;
            return;
        }
        while (total_ticks - this.last_flip_ticks >= ticks_per_flip) {
            this.cursor_state = !this.cursor_state;
            this.last_flip_ticks += ticks_per_flip;
        }
    }

    // FA blink phase, CPU-tick-driven like the cursor: the renderers read
    // blink_off instead of sampling the wall clock, so a frame taken at a
    // given tick is the same on every run (screenshot tests). In turbo the
    // blinking text is held visible, as the cursor is.
    blink_off = false;
    tick_blink(total_ticks: number, ticks_per_phase: number): void {
        this.blink_off = !this.machine.runner.turbo && Math.floor(total_ticks / ticks_per_phase) % 2 === 1;
    }

    // Scan time of the vertical retrace rows, in CPU ticks.
    private vrtc_ticks(ticks_per_ms: number): number {
        const chars = (this.width + this.hrtc_chars) * this.vrtc_rows * this.char_height;
        return ((1000 * chars) / Screen.CHAR_CLOCK_HZ) * ticks_per_ms;
    }

    // Runs the VG75 frame clock up to `total_ticks`. Every frame of
    // frame_period_ms() has two events:
    //   - the start of the vertical retrace: the frame's DMA fetches are
    //     over, so the live DMA moves to where they ended, and IR is set;
    //   - the end of the retrace, the next frame's start: the live DMA,
    //     with whatever the CPU wrote during the retrace, becomes
    //     frame_dma.
    // Called by the runner on every batch (every ~10 ms of emulated time),
    // and by the memory before every DMA register write and VG75 status
    // read, so the CPU sees the events at their exact tick and its writes
    // land on the right side of them. Everything depends on CPU ticks
    // only, like the cursor and blink phases. A frame is decoded against
    // the memory as it is when its retrace starts.
    private frame_ticks = -1;
    // The current frame's retrace has started.
    private in_vrtc = false;
    tick_frame(total_ticks: number, ticks_per_ms: number = this.machine.runner.TICKS_PER_WALL_MS): void {
        if (this.counters_stopped) return;
        // The VG75 scans (and sets IR) as soon as it is programmed, before
        // the DMA is: the monitor waits for IR before programming the DMA.
        if (this.last_width === -1 || this.frame_ticks < 0 || total_ticks < this.frame_ticks) {
            this.restart_frame(total_ticks);
            return;
        }
        const period = this.frame_period_ms() * ticks_per_ms;
        const vrtc_start = period - this.vrtc_ticks(ticks_per_ms);
        let frames = 0;
        for (;;) {
            if (!this.in_vrtc) {
                if (total_ticks < this.frame_ticks + vrtc_start) break;
                if (this.ready) this.advance_dma();
                this.in_vrtc = true;
                if (this.interrupts_enabled) this.ir = true;
                if (this.charset_inte) this.charset = this.inte;
            }
            if (total_ticks < this.frame_ticks + period) break;
            this.frame_ticks += period;
            this.in_vrtc = false;
            this.start_frame_fetches();
            // A long gap (paused machine, huge batch) is not replayed.
            if (++frames === 8) {
                this.restart_frame(total_ticks);
                break;
            }
        }
    }

    // Moves the live DMA to where it is after the fetches of the frame on
    // screen, all of them or those up to `until`, in the block channel 2 has
    // reloaded by then.
    private advance_dma(until?: FramePosition): void {
        const frame = decode_frame(this.machine, this.frame_dma, false, this.dma_changes, until);
        this.dma_offset = frame.end_offset;
        this.machine.memory.video_memory_size = frame.end_size;
        if (frame.end_base !== this.video_memory_base) {
            this.video_memory_base = frame.end_base;
            this.machine.memory.video_memory_base = frame.end_base;
            this.machine.ui.update_video_memory_address(frame.end_base);
        }
    }

    // Starts the frame clock afresh at `total_ticks` (-1: at the next
    // tick_frame()), with a frame fetched from the live DMA.
    private restart_frame(total_ticks: number): void {
        this.frame_ticks = total_ticks;
        this.next_dma_tick = 0;
        this.dma_frame = NaN;
        this.in_vrtc = false;
        this.start_frame_fetches();
    }

    private start_frame_fetches(): void {
        this.frame_dma = live_dma(this.machine);
        // Channel 2 is still off: the VG75 gets no data.
        this.dma_changes = this.dma_enabled() ? [] : [this.dma_change({ row: 0, bytes: 0 })];
    }

    // Channel 2 of the VT57 is on (mode register bit 2).
    private dma_enabled(): boolean {
        return (this.machine.memory.dma_mode_value & 0x04) !== 0;
    }

    private dma_change(at: FramePosition): DmaChange {
        return { at, dma: live_dma(this.machine), enabled: this.dma_enabled() };
    }

    // From the start of a burst of `count` characters to the next one. Getting
    // the bus takes 2 CPU clocks, and the pause starts at a whole character
    // clock (Emu80).
    private burst_ticks(count: number, char_ticks: number): number {
        const chars = Math.ceil((count * Screen.DMA_CLOCKS_PER_BYTE + 2) / char_ticks);
        return (chars + this.burst_space) * char_ticks;
    }

    // How much of the frame the VG75 has asked for by `total_ticks`, in the
    // bursts of steal_ticks().
    private frame_position(total_ticks: number): FramePosition {
        const char_ticks = (1000 * this.machine.runner.TICKS_PER_WALL_MS) / Screen.CHAR_CLOCK_HZ;
        const row_ticks = (this.width + this.hrtc_chars) * this.char_height * char_ticks;
        const burst_ticks = this.burst_ticks(this.burst_count, char_ticks);
        const ticks = Math.max(0, total_ticks - this.frame_ticks);
        const row = Math.floor(ticks / row_ticks);
        const bytes = (Math.floor((ticks - row * row_ticks) / burst_ticks) + 1) * this.burst_count;
        // New SCN parameters or bursts don't take back what was fetched.
        const last = this.dma_changes.at(-1)?.at;
        if (last && (last.row > row || (last.row === row && last.bytes > bytes))) return last;
        return { row, bytes };
    }

    // The CPU changes the size of the frame (SCN1-SCN4): the VG75's row and line
    // counters go on from where they are.
    change_timing(change: () => void): void {
        if (!this.ready || this.frame_ticks < 0 || this.counters_stopped) {
            change();
            return;
        }
        const { total_ticks, TICKS_PER_WALL_MS } = this.machine.runner;
        const line_ticks = () =>
            ((this.width + this.hrtc_chars) * 1000 * TICKS_PER_WALL_MS) / Screen.CHAR_CLOCK_HZ;
        this.before_dma_access();
        const lines = Math.max(0, total_ticks - this.frame_ticks) / line_ticks();
        const row = Math.floor(lines / this.char_height);
        const line = lines - row * this.char_height;
        change();
        this.frame_ticks = total_ticks - (row * this.char_height + (line % this.char_height)) * line_ticks();
        // More rows than before: the retrace turns into the next of them.
        if (row < this.height) this.in_vrtc = false;
        this.dma_programmed();
        // The stops go on from the next row.
        this.dma_frame = this.frame_ticks;
        this.dma_row = row + 1;
        this.dma_row_bytes = decode_frame(this.machine, this.frame_dma, false, this.dma_changes).row_bytes;
        this.dma_left = this.dma_row_bytes[this.dma_row] ?? 0;
        this.next_dma_tick = total_ticks + (this.char_height - (line % this.char_height)) * line_ticks();
    }

    // "Preset counters" puts the VG75 at the top of the frame, where it stays,
    // with no fetches and no IR, until the next command.
    private counters_stopped = false;
    stop_counters(): void {
        if (!this.ready || this.counters_stopped) return;
        this.before_dma_access();
        this.counters_stopped = true;
        this.start_frame_fetches();
    }
    start_counters(): void {
        if (!this.counters_stopped) return;
        this.counters_stopped = false;
        this.restart_frame(this.machine.runner.total_ticks);
    }

    // Where the DMA will be when the frame on screen has been fetched: the
    // next frame starts there. Snapshots keep it, as they start a new frame.
    // Undefined when the live DMA is right for that as it is: the CPU hasn't
    // written it since the frame started, or the fetches are over.
    next_frame_dma(): { base: number; size: number; offset: number } | undefined {
        if (!this.ready || this.in_vrtc || this.dma_changes.length === 0) return undefined;
        const frame = decode_frame(this.machine, this.frame_dma, false, this.dma_changes);
        return { base: frame.end_base, size: frame.end_size, offset: frame.end_offset };
    }

    // --- CPU stops for the DMA ---
    //
    // The VT57 takes the bus from the CPU for every character it gives to the
    // VG75: 4 CPU clocks each, about a quarter of the time with the monitor's
    // 78x30 screen. The VG75 fetches a row during the row before it on the
    // screen, which is one row slot of our frame clock, in bursts; there are
    // no stops in the retrace. The model is the one of Emu80.
    //
    // The runner calls steal_ticks() after an instruction that reached
    // next_dma_tick, and adds the result to its clock.
    static DMA_CLOCKS_PER_BYTE = 4;
    next_dma_tick = 0;
    // The frame (its start tick) the fields below are for.
    private dma_frame = NaN;
    // Frames started so far, for the clock of the sound.
    dma_frame_count = 0;
    private dma_row = 0;
    private dma_row_bytes: number[] = [];
    // Bytes still to fetch in dma_row.
    private dma_left = 0;

    steal_ticks(total_ticks: number): number {
        const { TICKS_PER_WALL_MS } = this.machine.runner;
        if (!this.ready || this.counters_stopped) {
            this.next_dma_tick = total_ticks + TICKS_PER_WALL_MS;
            return 0;
        }
        const char_ticks = (1000 * TICKS_PER_WALL_MS) / Screen.CHAR_CLOCK_HZ;
        const row_ticks = (this.width + this.hrtc_chars) * this.char_height * char_ticks;
        let stolen = 0;
        while (this.next_dma_tick <= total_ticks + stolen) {
            this.tick_frame(total_ticks + stolen);
            if (this.dma_frame !== this.frame_ticks) {
                this.dma_frame = this.frame_ticks;
                this.dma_frame_count++;
                this.dma_row_bytes = decode_frame(this.machine, this.frame_dma, false, this.dma_changes).row_bytes;
                this.next_dma_tick = this.frame_ticks;
                this.dma_row = 0;
                this.dma_left = this.dma_row_bytes[0] ?? 0;
            }
            // A row the DMA doesn't deliver in time ends the fetches of the
            // frame (DMA underrun).
            const enabled = this.dma_requests && this.dma_enabled();
            const row_end = this.frame_ticks + (this.dma_row + 1) * row_ticks;
            if (!enabled || (this.dma_left > 0 && this.next_dma_tick >= row_end)) this.dma_row = this.height;
            if (this.dma_row >= this.height) {
                this.next_dma_tick = this.frame_ticks + (this.height + this.vrtc_rows) * row_ticks;
                break;
            }
            if (this.dma_left > 0) {
                const count = Math.min(this.dma_left, this.burst_count);
                this.dma_left -= count;
                stolen += count * Screen.DMA_CLOCKS_PER_BYTE;
                this.next_dma_tick += this.burst_ticks(count, char_ticks);
            }
            if (this.dma_left === 0) {
                this.dma_row++;
                this.dma_left = this.dma_row_bytes[this.dma_row] ?? 0;
                this.next_dma_tick = this.frame_ticks + this.dma_row * row_ticks;
            }
        }
        return stolen;
    }

    // The CPU is about to access a DMA register: the frame clock catches
    // up to its tick first, and during the display the live DMA to the bytes
    // fetched by then.
    before_dma_access(): void {
        const { total_ticks } = this.machine.runner;
        this.tick_frame(total_ticks);
        if (this.ready && !this.in_vrtc && !this.counters_stopped) this.advance_dma(this.frame_position(total_ticks));
    }

    // The CPU has written a DMA register. During the display the frame goes on
    // from the new values at once, and the next one starts where this one
    // ends, so a program that sets the address in the middle of a frame
    // gets a rolled picture, as on the hardware and in Emu80. During the
    // retrace that is the normal way to set up the next frame.
    dma_programmed(): void {
        if (this.frame_ticks < 0 || !this.ready || this.counters_stopped) {
            this.start_frame_fetches();
            return;
        }
        if (this.in_vrtc) return;
        const change = this.dma_change(this.frame_position(this.machine.runner.total_ticks));
        const last = this.dma_changes.at(-1);
        // Nothing was fetched since the last write.
        if (last && last.at.row === change.at.row && last.at.bytes === change.at.bytes) this.dma_changes.pop();
        this.dma_changes.push(change);
        this.update_row_bytes();
    }

    // The rows after a DMA write may take another number of bytes: a stop
    // code or a run of transparent attributes may come or go.
    private update_row_bytes(): void {
        if (this.dma_frame !== this.frame_ticks || this.dma_row >= this.height) return;
        const fetched = (this.dma_row_bytes[this.dma_row] ?? 0) - this.dma_left;
        this.dma_row_bytes = decode_frame(this.machine, this.frame_dma, false, this.dma_changes).row_bytes;
        this.dma_left = Math.max(0, (this.dma_row_bytes[this.dma_row] ?? 0) - fetched);
    }

    // VG75 status register read: IR is reported once, then cleared.
    read_ir(): boolean {
        this.tick_frame(this.machine.runner.total_ticks);
        const ir = this.ir;
        this.ir = false;
        return ir;
    }

    private render_loop = () => {
        this.render_timer = undefined;
        this.render_frame = undefined;
        if (this.ready) this.renderer.update();
        this.schedule_next_render();
    };

    private schedule_next_render() {
        // До инициализации ВГ75 геометрия может быть нулевой → period_ms = 0,
        // что заспинит таймер. Стартовый фолбэк — фикс 40 мс.
        if (!this.ready) {
            this.render_timer = setTimeout(this.render_loop, Screen.#IDLE_RENDER_MS);
            return;
        }
        if (this.render_mode === "monitor" && typeof requestAnimationFrame !== "undefined") {
            this.render_frame = requestAnimationFrame(this.render_loop);
            return;
        }
        this.render_timer = setTimeout(this.render_loop, this.frame_period_ms());
    }

    private last_width = -1;
    private last_height = -1;

    set_geometry(width: number, height: number): void {
        this.width = width;
        this.height = height;
        this.video_memory_size = width * height;

        this.machine.ui.update_screen_geometry(this.width, this.height, this.char_height);
        if (this.frame_ticks < 0 || !this.ready) this.start_frame_fetches();

        if (this.last_width === this.width && this.last_height === this.height) return;

        this.machine.log(`установлен размер экрана: ${width} x ${height}`);
        this.last_width = this.width;
        this.last_height = this.height;
        if (this.last_video_memory_base !== -1 && !this.ready) {
            this.ready = true;
            this.start_frame_fetches();
        }
    }

    set_char_height(char_height: number): void {
        if (this.char_height === char_height) return;
        this.char_height = char_height;
        this.machine.ui.update_screen_geometry(this.width, this.height, this.char_height);
    }

    private last_video_memory_base = -1;

    set_video_memory(base: number): void {
        this.video_memory_base = base;
        // Programming the DMA channel loads the address: the DMA goes on
        // from the base.
        this.dma_offset = 0;

        this.machine.ui.update_video_memory_address(this.video_memory_base);

        if (this.last_video_memory_base === this.video_memory_base) return;

        this.machine.log(
            `установлена видеопамять с адреса`,
            `${hex16(this.video_memory_base)}`,
            `размером ${hex16(this.video_memory_size)}`,
        );
        this.last_video_memory_base = this.video_memory_base;
        if (this.last_width !== -1 && !this.ready) {
            this.ready = true;
            this.start_frame_fetches();
        }
    }

    set_cursor(x: number, y: number): void {
        this.cursor_x = x;
        this.cursor_y = y;
    }

}
