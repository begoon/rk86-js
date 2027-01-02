import { fromHex, hex16 } from "./hex.js";
import * as hexMap from "./hex_map";
import type { RK86File } from "./rk86_file_parser.js";
import type { Machine } from "./rk86_machine.js";
import { RK86_CLASSIC, peripheralWindowMask, type MachineProfile } from "./rk86_profile.js";

interface MemorySnapshot {
    vg75_c001_00_cmd: number;
    video_screen_size_x_buf: number;
    video_screen_size_y_buf: number;
    vg75_c001_80_cmd: number;
    cursor_x_buf: number;
    cursor_y_buf: number;
    vg75_c001_60_cmd: number;
    ik57_e008_80_cmd: number;
    ik57_ff?: number;
    tape_8002_as_output: number;
    video_memory_base_buf: string;
    video_memory_size_buf: string;
    video_memory_base: string;
    video_memory_size: string;
    // VT57 channel 3 (autoload reload values); absent in older snapshots.
    dma_reload_base?: string;
    dma_reload_size?: string;
    // VT57 mode register; absent in older snapshots (A4h).
    dma_mode?: number;
    video_screen_size_x: number;
    video_screen_size_y: number;
    video_screen_cursor_x: number;
    video_screen_cursor_y: number;
    last_access_address: string;
    last_access_operation: string | undefined;
    memory: Record<string, string>;
}

export class Memory {
    buf: number[] = [];
    update_ruslat: (value: number) => void = () => {};

    machine: Machine;

    vg75_c001_00_cmd: number = 0;
    video_screen_size_x_buf: number = 0;
    video_screen_size_y_buf: number = 0;
    ik57_e008_80_cmd: number = 0;
    ik57_ff: number = 0;
    vg75_c001_80_cmd: number = 0;
    cursor_x_buf: number = 0;
    cursor_y_buf: number = 0;
    vg75_c001_60_cmd: number = 0;
    tape_8002_as_output: number = 0;
    video_memory_base_buf: number = 0;
    video_memory_size_buf: number = 0;
    video_memory_base: number = 0;
    video_memory_size: number = 0;
    video_screen_size_x: number = 0;
    video_screen_size_y: number = 0;
    video_screen_cursor_x: number = 0;
    video_screen_cursor_y: number = 0;
    last_access_address: number = 0;
    last_access_operation: string | undefined = undefined;

    // Set by the Debugger when attached. Called from read()/write() on
    // every CPU-driven memory access (not from read_raw/write_raw, so
    // debugger panel edits and snapshot loads do not fire breakpoints).
    // For writes `value` is the byte being written (memory still holds the
    // old one when the tracer runs).
    tracer: ((operation: "read" | "write", address: number, value?: number) => void) | null = null;

    // Профиль оборудования и вычисленные из него адреса регистров
    // периферии (см. set_profile). Сравниваются с адресом после
    // наложения масок ppi_mask / crtc_mask / dma_mask в read()/write():
    // старшие биты маски выбирают окно (для окна 8 КБ — 0xE000), младшие —
    // регистр внутри микросхемы (ППИ: A0..A1, ВГ75: A0, ВТ57: A0..A3).
    profile: MachineProfile = RK86_CLASSIC;
    peripheral_window_mask = 0xe000;
    ppi_mask = 0xe003;
    crtc_mask = 0xe001;
    dma_mask = 0xe00f;
    // Вызывается из set_profile() — web-слой обновляет индикатор ПРОФИЛЬ
    // (в том числе при восстановлении снапшота с другим профилем).
    on_profile_changed: ((profile: MachineProfile) => void) | null = null;
    ppi_port_a = 0;
    ppi_port_b = 0;
    ppi_port_c = 0;
    ppi_control = 0;
    crtc_parameter = 0;
    crtc_command = 0;
    dma_ch0_address = 0;
    dma_ch0_count = 0;
    dma_mode = 0;
    dma_ch3_address = 0;
    dma_ch3_count = 0;
    // VT57 mode register (E008h). Bit 7 is autoload: channel 2 reloads
    // from channel 3 at the terminal count, and writing channel 2 writes
    // channel 3 too. The monitor leaves A4h.
    dma_mode_value = 0xa4;
    // VT57 channel 3: in autoload mode channel 2 reloads its address and
    // count from it at the terminal count.
    dma_reload_base = 0;
    dma_reload_size = 0;
    // Low byte of a channel 3 count write, until the high byte comes.
    private dma_reload_size_buf = 0;

    constructor(machine: Machine, profile: MachineProfile = RK86_CLASSIC) {
        this.machine = machine;

        this.set_profile(profile);
        this.init();
        this.invalidate_access_variables();
    }

    // Меняет раскладку без переинициализации buf: содержимое ПЗУ
    // сохраняется, вызывающая сторона обычно делает machine.restart().
    set_profile(profile: MachineProfile) {
        this.profile = profile;
        const window_mask = peripheralWindowMask(profile.peripheral_window);
        this.peripheral_window_mask = window_mask;
        this.ppi_mask = window_mask | 0x3;
        this.crtc_mask = window_mask | 0x1;
        this.dma_mask = window_mask | 0xf;
        this.ppi_port_a = profile.keyboard_ppi_base | 0;
        this.ppi_port_b = profile.keyboard_ppi_base | 1;
        this.ppi_port_c = profile.keyboard_ppi_base | 2;
        this.ppi_control = profile.keyboard_ppi_base | 3;
        this.crtc_parameter = profile.crtc_base | 0;
        this.crtc_command = profile.crtc_base | 1;
        this.dma_ch0_address = profile.dma_base | 4;
        this.dma_ch0_count = profile.dma_base | 5;
        this.dma_mode = profile.dma_base | 8;
        this.dma_ch3_address = profile.dma_base | 6;
        this.dma_ch3_count = profile.dma_base | 7;
        this.on_profile_changed?.(profile);
    }

    init() {
        this.buf = new Array(0x10000).fill(0);

        this.vg75_c001_00_cmd = 0;
        this.video_screen_size_x_buf = 0;
        this.video_screen_size_y_buf = 0;
        this.ik57_e008_80_cmd = 0;
        this.ik57_ff = 0;
        this.vg75_c001_80_cmd = 0;
        this.cursor_x_buf = 0;
        this.cursor_y_buf = 0;
        this.vg75_c001_60_cmd = 0;
        this.tape_8002_as_output = 0;
        this.video_memory_base_buf = 0;
        this.video_memory_size_buf = 0;
        this.video_memory_base = 0;
        this.video_memory_size = 0;
        this.dma_mode_value = 0xa4;
        this.dma_reload_base = 0;
        this.dma_reload_size = 0;
        this.video_screen_size_x = 0;
        this.video_screen_size_y = 0;
        this.video_screen_cursor_x = 0;
        this.video_screen_cursor_y = 0;
    }

    zero_ram() {
        for (let i = 0; i <= this.profile.ram_end; ++i) this.buf[i] = 0;
    }

    snapshot(from: number, sz: number): number[] {
        return this.buf.slice(from, from + sz);
    }

    export() {
        const h16 = (n: number) => "0x" + hex16(n);
        const next_frame = this.machine.screen.next_frame_dma();
        return {
            vg75_c001_00_cmd: this.vg75_c001_00_cmd,
            video_screen_size_x_buf: this.video_screen_size_x_buf,
            video_screen_size_y_buf: this.video_screen_size_y_buf,
            vg75_c001_80_cmd: this.vg75_c001_80_cmd,
            cursor_x_buf: this.cursor_x_buf,
            cursor_y_buf: this.cursor_y_buf,
            vg75_c001_60_cmd: this.vg75_c001_60_cmd,
            ik57_e008_80_cmd: this.ik57_e008_80_cmd,
            ik57_ff: this.ik57_ff,
            tape_8002_as_output: this.tape_8002_as_output,
            video_memory_base_buf: h16(this.video_memory_base_buf),
            video_memory_size_buf: h16(this.video_memory_size_buf),
            video_memory_base: h16(next_frame?.base ?? this.video_memory_base),
            video_memory_size: h16(next_frame?.size ?? this.video_memory_size),
            dma_reload_base: h16(this.dma_reload_base),
            dma_reload_size: h16(this.dma_reload_size),
            dma_mode: this.dma_mode_value,
            video_screen_size_x: this.video_screen_size_x,
            video_screen_size_y: this.video_screen_size_y,
            video_screen_cursor_x: this.video_screen_cursor_x,
            video_screen_cursor_y: this.video_screen_cursor_y,
            last_access_address: h16(this.last_access_address),
            last_access_operation: this.last_access_operation,
            memory: hexMap.create(this.buf),
        };
    }

    import = (snapshot: MemorySnapshot) => {
        const h = fromHex;
        this.vg75_c001_00_cmd = snapshot.vg75_c001_00_cmd;
        this.video_screen_size_x_buf = snapshot.video_screen_size_x_buf;
        this.video_screen_size_y_buf = snapshot.video_screen_size_y_buf;
        this.vg75_c001_80_cmd = snapshot.vg75_c001_80_cmd;
        this.cursor_x_buf = snapshot.cursor_x_buf;
        this.cursor_y_buf = snapshot.cursor_y_buf;
        this.vg75_c001_60_cmd = snapshot.vg75_c001_60_cmd;
        this.ik57_e008_80_cmd = snapshot.ik57_e008_80_cmd;
        this.ik57_ff = snapshot.ik57_ff ?? 0;
        this.tape_8002_as_output = snapshot.tape_8002_as_output;
        this.video_memory_base_buf = h(snapshot.video_memory_base_buf);
        this.video_memory_size_buf = h(snapshot.video_memory_size_buf);
        this.video_memory_base = h(snapshot.video_memory_base);
        this.video_memory_size = h(snapshot.video_memory_size);
        // Older snapshots: channel 3 holds what channel 2 was programmed
        // with, as the monitor leaves it.
        this.dma_reload_base = h(snapshot.dma_reload_base ?? snapshot.video_memory_base);
        this.dma_reload_size = h(snapshot.dma_reload_size ?? snapshot.video_memory_size);
        this.dma_mode_value = snapshot.dma_mode ?? 0xa4;
        this.video_screen_size_x = snapshot.video_screen_size_x;
        this.video_screen_size_y = snapshot.video_screen_size_y;
        this.video_screen_cursor_x = snapshot.video_screen_cursor_x;
        this.video_screen_cursor_y = snapshot.video_screen_cursor_y;
        this.last_access_address = h(snapshot.last_access_address);
        this.last_access_operation = snapshot.last_access_operation;
        this.buf = hexMap.parse(snapshot.memory);
    };

    invalidate_access_variables() {
        this.last_access_address = 0;
        this.last_access_operation = undefined;
    }

    length() {
        return 0x10000;
    }

    read_raw(address: number): number {
        const addr = address & 0xffff;
        return this.buf[addr] & 0xff;
    }

    read(address: number): number {
        const addr = address & 0xffff;
        this.last_access_address = addr;
        this.last_access_operation = "read";
        this.tracer?.("read", addr);

        // Chip-select decoder sees only the window-selecting high address
        // bits (A13..A15 for the classic 8 KB window); chips see only the
        // low address bits they need (others are mirrored). Use
        // per-peripheral masks so all hardware mirrors hit the right
        // handler (classic profile shown):
        //   PPI (8000-9FFF, A000-BFFF): A0..A1 used → mask 0xE003
        //   VG75 (C000-DFFF):           A0    used → mask 0xE001
        const ppi_reg = addr & this.ppi_mask;
        const vg75_reg = addr & this.crtc_mask;

        if (ppi_reg === this.ppi_port_c) {
            const modifiers = this.machine.keyboard.modifiers;
            const level = this.machine.tape?.read_bit?.();
            return level === undefined ? modifiers : (modifiers & ~0x10) | (level << 4);
        }

        if (ppi_reg === this.ppi_port_b) {
            const keyboard_state = this.machine.keyboard.state;
            let ch = 0xff;
            const kbd_scanline = ~this.buf[this.ppi_port_a];
            for (let i = 0; i < 8; i++) if ((1 << i) & kbd_scanline) ch &= keyboard_state[i];
            return ch;
        }

        if (vg75_reg === this.crtc_command) {
            // IR (20h) is set at the start of each vertical retrace and
            // cleared by this read (Screen.read_ir).
            const ir = this.machine.screen.read_ir() ? 0x20 : 0x00;
            return ir | (this.machine.screen.light_pen_active ? 0x10 : 0x00);
        }

        if (vg75_reg === this.crtc_parameter) {
            if (this.vg75_c001_60_cmd === 1) {
                this.vg75_c001_60_cmd = 2;
                return this.machine.screen.light_pen_x;
            }
            if (this.vg75_c001_60_cmd === 2) {
                this.vg75_c001_60_cmd = 0;
                return this.machine.screen.light_pen_y;
            }
            return 0x00;
        }

        // E000-FFFF на чтении отдаёт содержимое buf. На «оригинальном» РК86
        // это зеркало 2-КБ ПЗУ монитора (старшие биты не декодируются), но мы
        // моделируем вариант со статической памятью и полным 8-КБ ПЗУ: монитор
        // лежит в F800-FFFF, а дополнительные 6 КБ E000-F7FF доступны под
        // загружаемый/отлаживаемый код ПЗУ (см. write() — туда нельзя писать,
        // но можно грузить через write_raw / load_file и читать обратно).
        return this.buf[addr];
    }

    write_raw(address: number, value8: number): void {
        const addr = address & 0xffff;
        const byte = value8 & 0xff;
        this.buf[addr] = byte;
    }

    // VG75 command register. The chip decodes only the three high bits. A new
    // command drops the parameters still expected by the previous one.
    private vg75_command(byte: number): void {
        const { screen } = this.machine;
        this.vg75_c001_00_cmd = 0;
        this.vg75_c001_80_cmd = 0;
        this.vg75_c001_60_cmd = 0;
        if (byte >> 5 !== 7) screen.start_counters();
        switch (byte >> 5) {
            case 0: // Reset: the picture is off, SCN1-SCN4 follow.
                screen.display_off = true;
                screen.dma_requests = false;
                screen.interrupts_enabled = false;
                this.vg75_c001_00_cmd = 1;
                break;
            case 1: // Start display.
                screen.display_off = false;
                screen.dma_requests = true;
                screen.interrupts_enabled = true;
                screen.burst_count = 1 << (byte & 0x03);
                screen.burst_space = Math.max(((byte >> 2) & 0x07) * 8 - 1, 0);
                break;
            case 2: // Stop display.
                screen.display_off = true;
                break;
            case 3: // Read light pen: two reads of the parameter register.
                if (screen.light_pen_active) this.vg75_c001_60_cmd = 1;
                break;
            case 4: // Load cursor: X and Y follow.
                this.vg75_c001_80_cmd = 1;
                break;
            case 7: // Preset counters: back to the top of the frame.
                screen.stop_counters();
                break;
            case 5: // Enable interrupts: IR is set again.
            case 6: // Disable interrupts.
                screen.interrupts_enabled = byte >> 5 === 5;
                break;
        }
    }

    write = (address: number, value8: number) => {
        const addr = address & 0xffff;
        const byte = value8 & 0xff;

        this.last_access_address = addr;
        this.last_access_operation = "write";
        this.tracer?.("write", addr, byte);

        // CPU-запись бьёт по ОЗУ только ниже profile.rom_start (у классического
        // РК86 — окно 0000-DFFF). E000-FFFF
        // (A13..A15 = 111) на запись адресует регистры ПДП (ВТ57), а не ОЗУ:
        // старшие биты не декодируются, поэтому 16 регистров ПДП покрывают весь
        // 8-КБ диапазон. CPU-запись туда в buf не попадает — это ПЗУ-окно
        // (фантомного ОЗУ быть не должно). При этом загрузка внешних файлов
        // идёт через write_raw/load_file (минуя этот путь) и МОЖЕТ класть код
        // ПЗУ в E000-F7FF; read() его потом читает. Распознанные DMA-команды
        // обрабатываются ниже по маске vt57_reg.
        if (addr < this.profile.rom_start) this.buf[addr] = byte;

        // Peripheral chip-select uses only the window-selecting high bits
        // (A13..A15 for the classic 8 KB window), and each chip exposes only
        // as many of the low address bits as it has registers. Use
        // per-peripheral masks so all hardware mirrors hit the right
        // handler (classic profile shown):
        //   PPI (8000-9FFF, A000-BFFF): A0..A1 used     → mask 0xE003
        //   VG75 (C000-DFFF):           A0    used      → mask 0xE001
        //   VT57 (E000-FFFF, write):    A0..A3 used     → mask 0xE00F
        // (For VT57 this also covers F-range mirrors that some programs use,
        //  e.g. F808 ≡ E008. Reads from F800-FFFF still fall through to ROM.)
        const ppi_reg = addr & this.ppi_mask;
        const vg75_reg = addr & this.crtc_mask;
        const vt57_reg = addr & this.dma_mask;

        if (ppi_reg === this.ppi_control) {
            if (byte & 0x80) {
                // Mode set
            } else {
                const bit = (byte >> 1) & 0x03;
                const value = byte & 0x01;
                if (bit === 3) this.set_ruslat(value);
            }
            return;
        }

        if (vg75_reg === this.crtc_command) {
            this.vg75_command(byte);
            return;
        }

        if (vg75_reg === this.crtc_parameter && this.vg75_c001_80_cmd === 1) {
            this.vg75_c001_80_cmd += 1;
            this.cursor_x_buf = byte + 1;
            return;
        }

        if (vg75_reg === this.crtc_parameter && this.vg75_c001_80_cmd === 2) {
            this.cursor_y_buf = byte + 1;
            this.machine.screen.set_cursor(this.cursor_x_buf - 1, this.cursor_y_buf - 1);
            this.video_screen_cursor_x = this.cursor_x_buf;
            this.video_screen_cursor_y = this.cursor_y_buf;
            this.vg75_c001_80_cmd = 0;
            return;
        }

        if (vg75_reg === this.crtc_parameter && this.vg75_c001_00_cmd === 1) {
            this.video_screen_size_x_buf = (byte & 0x7f) + 1;
            this.vg75_c001_00_cmd += 1;
            return;
        }

        if (vg75_reg === this.crtc_parameter && this.vg75_c001_00_cmd === 2) {
            this.video_screen_size_y_buf = (byte & 0x3f) + 1;
            // Старшие 2 бита SCN2 — V (VRTC rows count - 1). У РК86
            // монитор пишет 1 → 2 строки VRTC. Нужно для расчёта
            // FramePeriod (см. screen.frame_period_ms).
            const vrtc_rows = ((byte >> 6) & 0x03) + 1;
            this.machine.screen.change_timing(() => (this.machine.screen.vrtc_rows = vrtc_rows));
            this.vg75_c001_00_cmd += 1;
            return;
        }

        if (vg75_reg === this.crtc_parameter && this.vg75_c001_00_cmd === 3) {
            // SCN3: low nibble = char_height - 1 (scan lines per row),
            // high nibble = underline scan line (0-based). Standard RK86
            // monitor sets 0x99 → 10 lines, underline at line 9. Programs
            // that want gap-less line graphics drop to 0x07/0x77 → 8.
            this.machine.screen.change_timing(() => this.machine.screen.set_char_height((byte & 0x0f) + 1));
            this.machine.screen.underline_scanline = (byte >> 4) & 0x0f;
            this.vg75_c001_00_cmd += 1;
            return;
        }

        if (vg75_reg === this.crtc_parameter && this.vg75_c001_00_cmd === 4) {
            this.vg75_c001_00_cmd = 0;
            // Byte 4 bit 6 = F (Field Attribute mode). 0 = transparent
            // (FA byte's cell shows a FIFO char), 1 = visible (FA cell is
            // blanked). Per Intel 8275 datasheet.
            this.machine.screen.transparent_attr = (byte & 0x40) === 0;
            // Bit 7 = M (line counter mode), see glyph_segments().
            this.machine.screen.line_offset = (byte & 0x80) !== 0;
            // Младшие 4 бита SCN4 — H (HRTC char count): фактическое
            // число «горизонтально-обратных» символов = ((v & 0x0F) + 1)
            // × 2. У РК86 = 12. Нужно для расчёта FramePeriod.
            this.machine.screen.change_timing(() => {
                this.machine.screen.hrtc_chars = ((byte & 0x0f) + 1) * 2;
                if (!this.video_screen_size_x_buf || !this.video_screen_size_y_buf) return;
                this.video_screen_size_x = this.video_screen_size_x_buf;
                this.video_screen_size_y = this.video_screen_size_y_buf;
                this.machine.screen.set_geometry(this.video_screen_size_x, this.video_screen_size_y);
            });
            return;
        }

        const dma_register =
            vt57_reg === this.dma_mode ||
            vt57_reg === this.dma_ch0_address ||
            vt57_reg === this.dma_ch0_count ||
            vt57_reg === this.dma_ch3_address ||
            vt57_reg === this.dma_ch3_count;
        // The VG75 frame clock catches up first, so the write lands on the
        // right side of the frame boundaries before it.
        if (dma_register) this.machine.screen.before_dma_access();

        if (vt57_reg === this.dma_mode) {
            // Any mode write also resets the low/high byte flip-flop.
            this.dma_mode_value = byte;
            this.ik57_ff = 0;
            this.machine.screen.dma_programmed();
        }

        if (vt57_reg === this.dma_mode && byte === 0x80) {
            this.ik57_e008_80_cmd = 1;
            this.tape_8002_as_output = 1;
            return;
        }

        if (vt57_reg === this.dma_ch0_address && this.ik57_e008_80_cmd === 1) {
            this.video_memory_base_buf = byte;
            this.ik57_e008_80_cmd += 1;
            return;
        }

        if (vt57_reg === this.dma_ch0_address && this.ik57_e008_80_cmd === 2) {
            this.video_memory_base_buf |= byte << 8;
            this.ik57_e008_80_cmd += 1;
            return;
        }

        if (vt57_reg === this.dma_ch0_count && this.ik57_e008_80_cmd === 3) {
            this.video_memory_size_buf = byte;
            this.ik57_e008_80_cmd += 1;
            return;
        }

        if (vt57_reg === this.dma_ch0_count && this.ik57_e008_80_cmd === 4) {
            this.video_memory_size_buf = ((this.video_memory_size_buf | (byte << 8)) & 0x3fff) + 1;
            this.ik57_e008_80_cmd = 0;
            this.video_memory_base = this.video_memory_base_buf;
            this.video_memory_size = this.video_memory_size_buf;
            this.dma_reload_base = this.video_memory_base;
            this.dma_reload_size = this.video_memory_size;
            this.machine.screen.set_video_memory(this.video_memory_base);
            this.machine.screen.dma_programmed();
            return;
        }

        if (vt57_reg === this.dma_mode && byte === 0xa4) {
            this.tape_8002_as_output = 0;
            return;
        }

        if (vt57_reg === this.dma_mode) return;

        const autoload = (this.dma_mode_value & 0x80) !== 0;

        if (vt57_reg === this.dma_ch0_address && this.ik57_e008_80_cmd === 0) {
            if (this.ik57_ff === 0) {
                this.video_memory_base_buf = (this.video_memory_base & 0xff00) | byte;
                this.ik57_ff = 1;
            } else {
                this.video_memory_base = (this.video_memory_base_buf & 0x00ff) | (byte << 8);
                this.video_memory_base_buf = this.video_memory_base;
                if (autoload) this.dma_reload_base = this.video_memory_base;
                // Only the address changes: the counter goes on from where it
                // was. At terminal count autoload gives a full block.
                const left = this.video_memory_size - this.machine.screen.dma_offset;
                this.video_memory_size = left > 0 ? left : autoload ? this.dma_reload_size : 0x4000;
                this.machine.screen.set_video_memory(this.video_memory_base);
                this.machine.screen.dma_programmed();
                this.ik57_ff = 0;
            }
            return;
        }

        if (vt57_reg === this.dma_ch0_count && this.ik57_e008_80_cmd === 0) {
            if (this.ik57_ff === 0) {
                this.video_memory_size_buf = byte;
                this.ik57_ff = 1;
            } else {
                // Only the counter changes: the address goes on from where it was.
                const { screen } = this.machine;
                if (screen.dma_offset) {
                    this.video_memory_base = (this.video_memory_base + screen.dma_offset) & 0xffff;
                    screen.set_video_memory(this.video_memory_base);
                }
                this.video_memory_size = ((this.video_memory_size_buf | (byte << 8)) & 0x3fff) + 1;
                this.video_memory_size_buf = this.video_memory_size;
                if (autoload) this.dma_reload_size = this.video_memory_size;
                this.machine.screen.dma_programmed();
                this.ik57_ff = 0;
            }
            return;
        }

        // Channel 3 alone: only the values channel 2 reloads at its next
        // terminal count (pikachu_scroll_test scrolls by changing the
        // count each frame).
        if (vt57_reg === this.dma_ch3_address && this.ik57_e008_80_cmd === 0) {
            if (this.ik57_ff === 0) this.dma_reload_base = (this.dma_reload_base & 0xff00) | byte;
            else this.dma_reload_base = (this.dma_reload_base & 0x00ff) | (byte << 8);
            this.ik57_ff ^= 1;
            this.machine.screen.dma_programmed();
            return;
        }

        if (vt57_reg === this.dma_ch3_count && this.ik57_e008_80_cmd === 0) {
            if (this.ik57_ff === 0) this.dma_reload_size_buf = byte;
            else this.dma_reload_size = ((this.dma_reload_size_buf | (byte << 8)) & 0x3fff) + 1;
            this.ik57_ff ^= 1;
            this.machine.screen.dma_programmed();
            return;
        }

        if (ppi_reg === this.ppi_port_c) {
            if (this.tape_8002_as_output) {
                this.tape_write_bit(byte & 0x01);
            }
            return;
        }
    };

    tape_write_bit(bit: number): void {
        this.machine.tape.write_bit(bit);
    }

    set_ruslat(value: number): void {
        if (this.update_ruslat) this.update_ruslat(value);
    }

    load_file(file: RK86File): void {
        for (let i = file.start; i <= file.end; ++i) {
            this.write_raw(i, file.image[i - file.start]);
        }
    }
}
