import { fromHex, hex16 } from "./hex.js";
import * as hexMap from "./hex_map";
import { RK86, type Computer } from "./rk86_computers.js";
import type { RK86File } from "./rk86_file_parser.js";
import type { Machine } from "./rk86_machine.js";
import { RK86_CLASSIC, peripheralWindowMask, type MachineProfile } from "./rk86_profile.js";
import { Timer, type TimerCounterSnapshot } from "./rk86_timer.js";
import { TimerMix, TimerSound, type TimerSpeaker } from "./rk86_timer_sound.js";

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
    // Only of a computer with a timer.
    timer?: TimerCounterSnapshot[];
    port_c?: number;
    charset?: number;
}

// What answers the CPU in a 256-byte page. PLAIN is memory: everything else
// goes to the registers of a chip. 256 bytes is the smallest peripheral window
// (PERIPHERAL_WINDOWS), so a page never belongs to two chips.
const PLAIN = 0;
const PPI = 1;
const VG75 = 2;
const VT57 = 3;
const VI53 = 4;
const CHARSET_PPI = 5;
// Nothing answers: the bus reads as FF.
const EMPTY = 6;

// Registers inside a chip, by the low address bits.
const PPI_PORT_B = 1;
const PPI_PORT_C = 2;
const PPI_CONTROL = 3;
const VT57_CH2_ADDRESS = 4;
const VT57_CH2_COUNT = 5;
const VT57_CH3_ADDRESS = 6;
const VT57_CH3_COUNT = 7;
const VT57_MODE = 8;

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

    // What computer this is (set_computer), and the chips only some have.
    computer: Computer = RK86;
    timer: Timer | null = null;
    timer_sound: TimerSpeaker | null = null;
    // The last byte written to port C of the keyboard PPI, or built there bit
    // by bit through its control register. Kept for timer_sound.
    private port_c = 0;
    // Called by set_computer(): the host changes the font.
    on_computer_changed: ((computer: Computer) => void) | null = null;

    // Профиль оборудования и вычисленные из него адреса регистров
    // периферии (см. set_profile). Сами read()/write() выбирают микросхему
    // по таблицам страниц read_pages / write_pages; адреса и маски нужны
    // отладчику и инструментам. Старшие биты маски выбирают окно (для окна
    // 8 КБ — 0xE000), младшие — регистр внутри микросхемы (ППИ: A0..A1, ВГ75: A0, ВТ57: A0..A3).
    profile: MachineProfile = RK86_CLASSIC;
    peripheral_window_mask = 0xe000;
    ppi_mask = 0xe003;
    crtc_mask = 0xe001;
    dma_mask = 0xe00f;
    // The chip that answers reads and writes of each page (see set_profile).
    private readonly read_pages = new Uint8Array(0x100);
    private readonly write_pages = new Uint8Array(0x100);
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

    // Turns the machine into another computer, with its own addresses. The
    // contents of the memory stay: the caller loads the monitor and restarts.
    set_computer(computer: Computer) {
        this.computer = computer;
        this.timer = computer.timer_base === undefined ? null : new Timer();
        const Speaker = computer.timer_speaker === "mixed" ? TimerMix : TimerSound;
        this.timer_sound = this.timer && new Speaker(this.timer);
        this.port_c = 0;
        if (this.machine.screen) {
            this.machine.screen.charset = this.machine.screen.inte = 0;
            this.machine.screen.charset_inte = computer.charset_inte ?? false;
            this.machine.screen.color_mode = computer.color_mode;
        }
        if (this.machine.keyboard) {
            this.machine.keyboard.layout = computer.keyboard;
            this.machine.keyboard.reset();
        }
        this.set_profile(computer.profile);
        this.on_computer_changed?.(computer);
    }

    // The time the timer sees: it doesn't stop with the CPU.
    private get time(): number {
        return this.machine.runner?.total_ticks ?? 0;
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
        this.map_pages();
        this.on_profile_changed?.(profile);
    }

    // The VT57 is write only: reads of its window give the ROM there.
    private map_pages() {
        const { keyboard_ppi_base, crtc_base, dma_base, peripheral_window } = this.profile;
        this.read_pages.fill(PLAIN);
        this.write_pages.fill(PLAIN);
        const map = (pages: Uint8Array, base: number, chip: number, window = peripheral_window) =>
            pages.fill(chip, base >> 8, (base + window) >> 8);
        const { timer_base, charset_ppi_base, dma_window } = this.computer;
        // On the RK this stays readable memory: programs and the debugger have
        // always been able to put things there.
        if (this.computer !== RK86) {
            this.read_pages.fill(EMPTY, (this.profile.ram_end + 1) >> 8, this.profile.rom_start >> 8);
        }
        if (charset_ppi_base !== undefined) map(this.write_pages, charset_ppi_base, CHARSET_PPI);
        if (timer_base !== undefined) {
            map(this.read_pages, timer_base, VI53);
            map(this.write_pages, timer_base, VI53);
        }
        map(this.write_pages, dma_base, VT57, dma_window);
        for (const pages of [this.read_pages, this.write_pages]) {
            map(pages, crtc_base, VG75);
            map(pages, keyboard_ppi_base, PPI);
        }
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
            ...(this.timer && {
                timer: this.timer.export(this.time),
                port_c: this.port_c,
                charset: this.machine.screen.charset,
            }),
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
        if (this.timer) {
            if (snapshot.timer) this.timer.import(snapshot.timer, this.time);
            this.port_c = snapshot.port_c ?? 0;
            this.timer_sound?.restore(this.port_c);
            this.machine.screen.charset = snapshot.charset ?? 0;
            this.machine.screen.inte = this.machine.cpu.iff;
        }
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
        // bits (A13..A15 for the classic 8 KB window); chips see only the low
        // address bits they need, so their registers are mirrored all over the
        // window (classic profile shown):
        //   PPI (8000-9FFF):  A0..A1
        //   VG75 (C000-DFFF): A0
        const chip = this.read_pages[addr >> 8];
        if (chip === PPI) return this.ppi_read(addr);
        if (chip === VG75) return this.vg75_read(addr);
        if (chip === VI53) return this.timer!.read(addr & 0x03, this.time);
        if (chip === EMPTY) return 0xff;

        // E000-FFFF на чтении отдаёт содержимое buf. На «оригинальном» РК86
        // это зеркало 2-КБ ПЗУ монитора (старшие биты не декодируются), но мы
        // моделируем вариант со статической памятью и полным 8-КБ ПЗУ: монитор
        // лежит в F800-FFFF, а дополнительные 6 КБ E000-F7FF доступны под
        // загружаемый/отлаживаемый код ПЗУ (см. write() — туда нельзя писать,
        // но можно грузить через write_raw / load_file и читать обратно).
        return this.buf[addr];
    }

    // The port that selects the lines of the keyboard.
    get keyboard_select_address(): number {
        return this.ppi_port_a + this.computer.keyboard_select_port;
    }

    // The port that gives the keys of the selected lines.
    get keyboard_data_address(): number {
        return this.ppi_port_a + this.computer.keyboard_data_port;
    }

    // The other port and the control register read as the byte last written there.
    private ppi_read(addr: number): number {
        const register = addr & 0x03;
        if (register === this.computer.keyboard_data_port) {
            const keyboard_state = this.machine.keyboard.state;
            let ch = 0xff;
            const kbd_scanline = ~this.buf[this.keyboard_select_address];
            for (let i = 0; i < 8; i++) if ((1 << i) & kbd_scanline) ch &= keyboard_state[i];
            return ch;
        }
        if (register === PPI_PORT_C) {
            const modifiers = this.machine.keyboard.modifiers;
            const level = this.machine.tape?.read_bit?.();
            const inputs = level === undefined ? modifiers : (modifiers & ~0x10) | (level << 4);
            // The low half is an output and reads as it was written: games of the
            // Mikrosha switch the speaker by reading the port and setting a bit.
            return this.timer_sound ? (inputs & 0xf0) | (this.port_c & 0x0f) : inputs;
        }
        return this.buf[addr];
    }

    private vg75_read(addr: number): number {
        if (addr & 0x01) {
            // IR (20h) is set at the start of each vertical retrace and
            // cleared by this read (Screen.read_ir).
            const ir = this.machine.screen.read_ir() ? 0x20 : 0x00;
            return ir | (this.machine.screen.light_pen_active ? 0x10 : 0x00);
        }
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
        // обрабатываются в vt57_write().
        if (addr < this.profile.rom_start) this.buf[addr] = byte;

        // The registers are mirrored all over the chip's window, see read().
        // For the VT57 (E000-FFFF, A0..A3) this also covers the F-range mirrors
        // that some programs use, e.g. F808 ≡ E008.
        const chip = this.write_pages[addr >> 8];
        if (chip === PLAIN) return;
        if (chip === PPI) this.ppi_write(addr & 0x03, byte);
        else if (chip === VT57) this.vt57_write(addr & 0x0f, byte);
        else if (chip === VI53) this.timer_write(addr & 0x03, byte);
        else if (chip === CHARSET_PPI) this.charset_ppi_write(addr & 0x03, byte);
        else if (addr & 0x01) this.vg75_command(byte);
        else this.vg75_parameter(byte);
    };

    private ppi_write(register: number, byte: number): void {
        if (register === PPI_CONTROL) {
            if (byte & 0x80) {
                // Mode set: the outputs go low.
                this.port_c_write(0);
            } else {
                const bit = (byte >> 1) & 0x03;
                const value = byte & 0x01;
                if (bit === 3) this.set_ruslat(value);
                if (this.timer_sound) {
                    const mask = 1 << ((byte >> 1) & 0x07);
                    this.port_c_write(value ? this.port_c | mask : this.port_c & ~mask);
                }
            }
        } else if (register === PPI_PORT_C) {
            this.port_c_write(byte);
            if (this.tape_8002_as_output) this.tape_write_bit(byte & 0x01);
        }
    }

    private port_c_write(byte: number): void {
        if (!this.timer_sound) return;
        this.port_c = byte;
        this.timer_sound.port_c(byte, this.time);
    }

    private timer_write(register: number, byte: number): void {
        const { time } = this;
        // Everything before this write is heard first.
        this.timer_sound!.sync(time);
        this.timer!.write(register, byte, time);
        this.timer_sound!.changed(time);
    }

    // The second PPI of the Mikrosha. A mode with port B as an output clears it.
    private charset_ppi_write(register: number, byte: number): void {
        if (register === PPI_PORT_B) this.machine.screen.charset = byte >> 7;
        else if (register === PPI_CONTROL && (byte & 0x82) === 0x80) this.machine.screen.charset = 0;
    }

    // VG75 parameter register: what the byte is depends on the last command.
    private vg75_parameter(byte: number): void {
        if (this.vg75_c001_80_cmd === 1) {
            this.vg75_c001_80_cmd += 1;
            this.cursor_x_buf = byte + 1;
            return;
        }

        if (this.vg75_c001_80_cmd === 2) {
            this.cursor_y_buf = byte + 1;
            this.machine.screen.set_cursor(this.cursor_x_buf - 1, this.cursor_y_buf - 1);
            this.video_screen_cursor_x = this.cursor_x_buf;
            this.video_screen_cursor_y = this.cursor_y_buf;
            this.vg75_c001_80_cmd = 0;
            return;
        }

        if (this.vg75_c001_00_cmd === 1) {
            this.video_screen_size_x_buf = (byte & 0x7f) + 1;
            this.vg75_c001_00_cmd += 1;
            return;
        }

        if (this.vg75_c001_00_cmd === 2) {
            this.video_screen_size_y_buf = (byte & 0x3f) + 1;
            // Старшие 2 бита SCN2 — V (VRTC rows count - 1). У РК86
            // монитор пишет 1 → 2 строки VRTC. Нужно для расчёта
            // FramePeriod (см. screen.frame_period_ms).
            const vrtc_rows = ((byte >> 6) & 0x03) + 1;
            this.machine.screen.change_timing(() => (this.machine.screen.vrtc_rows = vrtc_rows));
            this.vg75_c001_00_cmd += 1;
            return;
        }

        if (this.vg75_c001_00_cmd === 3) {
            // SCN3: low nibble = char_height - 1 (scan lines per row),
            // high nibble = underline scan line (0-based). Standard RK86
            // monitor sets 0x99 → 10 lines, underline at line 9. Programs
            // that want gap-less line graphics drop to 0x07/0x77 → 8.
            this.machine.screen.change_timing(() => this.machine.screen.set_char_height((byte & 0x0f) + 1));
            this.machine.screen.underline_scanline = (byte >> 4) & 0x0f;
            this.vg75_c001_00_cmd += 1;
            return;
        }

        if (this.vg75_c001_00_cmd === 4) {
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
        }
    }

    private vt57_write(register: number, byte: number): void {
        // Channels 0 and 1 and the registers that don't exist.
        if (register < VT57_CH2_ADDRESS || register > VT57_MODE) return;

        // The VG75 frame clock catches up first, so the write lands on the
        // right side of the frame boundaries before it.
        this.machine.screen.before_dma_access();

        if (register === VT57_MODE) {
            // Any mode write also resets the low/high byte flip-flop.
            this.dma_mode_value = byte;
            this.ik57_ff = 0;
            this.machine.screen.dma_programmed();
        }

        if (register === VT57_MODE && byte === 0x80) {
            this.ik57_e008_80_cmd = 1;
            this.tape_8002_as_output = 1;
            return;
        }

        if (register === VT57_CH2_ADDRESS && this.ik57_e008_80_cmd === 1) {
            this.video_memory_base_buf = byte;
            this.ik57_e008_80_cmd += 1;
            return;
        }

        if (register === VT57_CH2_ADDRESS && this.ik57_e008_80_cmd === 2) {
            this.video_memory_base_buf |= byte << 8;
            this.ik57_e008_80_cmd += 1;
            return;
        }

        if (register === VT57_CH2_COUNT && this.ik57_e008_80_cmd === 3) {
            this.video_memory_size_buf = byte;
            this.ik57_e008_80_cmd += 1;
            return;
        }

        if (register === VT57_CH2_COUNT && this.ik57_e008_80_cmd === 4) {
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

        if (register === VT57_MODE && byte === 0xa4) {
            this.tape_8002_as_output = 0;
            return;
        }

        if (register === VT57_MODE) return;

        const autoload = (this.dma_mode_value & 0x80) !== 0;

        if (register === VT57_CH2_ADDRESS && this.ik57_e008_80_cmd === 0) {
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

        if (register === VT57_CH2_COUNT && this.ik57_e008_80_cmd === 0) {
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
        if (register === VT57_CH3_ADDRESS && this.ik57_e008_80_cmd === 0) {
            if (this.ik57_ff === 0) this.dma_reload_base = (this.dma_reload_base & 0xff00) | byte;
            else this.dma_reload_base = (this.dma_reload_base & 0x00ff) | (byte << 8);
            this.ik57_ff ^= 1;
            this.machine.screen.dma_programmed();
            return;
        }

        if (register === VT57_CH3_COUNT && this.ik57_e008_80_cmd === 0) {
            if (this.ik57_ff === 0) this.dma_reload_size_buf = byte;
            else this.dma_reload_size = ((this.dma_reload_size_buf | (byte << 8)) & 0x3fff) + 1;
            this.ik57_ff ^= 1;
            this.machine.screen.dma_programmed();
        }
    }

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
