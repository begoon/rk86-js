import { DEFAULT_COLOR_MODE, type ColorMode } from "./rk86_colors.js";
import { fromHex, hex16 } from "./hex.js";
import type { Machine } from "./rk86_machine.js";
import type { Renderer } from "./rk86_renderer_interface.js";
import { decode_frame } from "./rk86_screen_cells.js";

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
    // low nibble + 1). The charROM glyph is always 8 scan lines tall; any
    // excess scan lines become an inter-row gap below the glyph. The RK86
    // monitor programs 10 (8-line glyph + 2-line gap); programs that want
    // gap-less line graphics drop this to 8.
    char_height = 10;
    // Scan line index (0-based) where the i8275 asserts LTEN, drawing the
    // underline bar. From SCN3 high nibble. Standard monitor's 0x79 →
    // line 7 (the last scan line of an 8-line glyph in a 10-line row);
    // programs may move it higher or lower.
    underline_scanline = 7;
    color_mode: ColorMode = DEFAULT_COLOR_MODE;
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
    // Offset into the channel 2 block at video_memory_base at which the
    // VT57 DMA starts the frame on screen. The DMA runs free, as on the
    // hardware: each frame starts where the previous one stopped fetching
    // (after its last byte, or right after a stop-DMA end-of-screen code:
    // ATTACK.RK puts FF in row 0 and its screen starts right after it),
    // and the count running out reloads the block from channel 3. So a
    // frame that takes more or fewer bytes than the count rolls the
    // picture (pikachu_scroll_test does it on purpose; SPYSDEM, FORMULA
    // and STOPKR program a 34-38 row VG75 over the monitor's 30-row count
    // and roll as on the hardware). Advanced once per emulated frame by
    // tick_frame(); reset when the CPU programs the channel 2 address.
    dma_offset = 0;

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
        return {
            scale_x: this.scale_x,
            scale_y: this.scale_y,
            width: this.width,
            height: this.height,
            cursor_state: this.cursor_state ? 1 : 0,
            cursor_x: this.cursor_x,
            cursor_y: this.cursor_y,
            video_memory_base: h16(this.video_memory_base),
            video_memory_size: h16(this.video_memory_size),
            light_pen_x: this.light_pen_x,
            light_pen_y: this.light_pen_y,
            light_pen_active: this.light_pen_active,
            dma_offset: this.dma_offset,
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
    }

    private imported_dma_offset = 0;

    apply_import() {
        this.set_geometry(this.width, this.height);
        // set_video_memory() restarts the DMA at the base, as a CPU write
        // would; the snapshot's frame position is put back after it.
        this.set_video_memory(this.video_memory_base);
        this.dma_offset = this.imported_dma_offset;
        this.frame_ticks = -1;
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

    // Advances the DMA by the frames the VG75 has shown since the last
    // call. Called by the runner on every batch (every ~10 ms of emulated
    // time), so the frame position depends on CPU ticks only, like the
    // cursor and blink phases. Each frame is decoded against the memory
    // as it is at the batch boundary.
    private frame_ticks = -1;
    tick_frame(total_ticks: number, ticks_per_ms: number): void {
        if (!this.ready || this.frame_ticks < 0 || total_ticks < this.frame_ticks) {
            this.frame_ticks = total_ticks;
            return;
        }
        const period = this.frame_period_ms() * ticks_per_ms;
        let frames = 0;
        while (total_ticks - this.frame_ticks >= period) {
            const frame = decode_frame(this.machine, this.dma_offset, false);
            // The DMA runs free: the next frame starts where this one
            // ended, in the block channel 2 has reloaded by then.
            this.dma_offset = frame.end_offset;
            this.machine.memory.video_memory_size = frame.end_size;
            if (frame.end_base !== this.video_memory_base) {
                this.video_memory_base = frame.end_base;
                this.machine.memory.video_memory_base = frame.end_base;
                this.machine.ui.update_video_memory_address(frame.end_base);
            }
            this.frame_ticks += period;
            // A long gap (paused machine, huge batch) is not replayed.
            if (++frames === 8) {
                this.frame_ticks = total_ticks;
                break;
            }
        }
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

        if (this.last_width === this.width && this.last_height === this.height) return;

        this.machine.log(`установлен размер экрана: ${width} x ${height}`);
        this.last_width = this.width;
        this.last_height = this.height;
        if (this.last_video_memory_base !== -1) this.ready = true;
    }

    set_char_height(char_height: number): void {
        if (this.char_height === char_height) return;
        this.char_height = char_height;
        this.machine.ui.update_screen_geometry(this.width, this.height, this.char_height);
    }

    private last_video_memory_base = -1;

    set_video_memory(base: number): void {
        this.video_memory_base = base;
        // Programming the DMA channel loads the address: the next frame
        // starts at the base.
        this.dma_offset = 0;

        this.machine.ui.update_video_memory_address(this.video_memory_base);

        if (this.last_video_memory_base === this.video_memory_base) return;

        this.machine.log(
            `установлена видеопамять с адреса`,
            `${hex16(this.video_memory_base)}`,
            `размером ${hex16(this.video_memory_size)}`,
        );
        this.last_video_memory_base = this.video_memory_base;
        if (this.last_width !== -1) this.ready = true;
    }

    set_cursor(x: number, y: number): void {
        this.cursor_x = x;
        this.cursor_y = y;
    }

}
