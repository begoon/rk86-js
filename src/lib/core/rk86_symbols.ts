// Debugger symbols: names (and optional comments) for addresses, shown in
// the disassembler and accepted in address expressions.
//
// Built-in: the Monitor jump table, its implementation entry points and
// work variables (info/RK86.md), video RAM and the peripheral registers of
// the active hardware profile. User symbols come from a loaded file: an
// i8080 .asm source (labels and source lines, assembled with asm8080) or a
// plain symbol list.

import { APOGEY, RK86, type Computer } from "./rk86_computers.js";
import { lineInfo, lineJson, symbolTable, type AsmOptions } from "asm8080";
import monitor from "../hexview/8080-monitor.json";
import type { MachineProfile } from "./rk86_profile.js";

export type SymbolOrigin = "monitor" | "hardware" | "user";

export interface DebugSymbol {
    address: number;
    name: string;
    comment?: string;
    origin: SymbolOrigin;
}

// Jump table names (info/RK86.md, "Таблица переходов"); comments come from
// 8080-monitor.json, which also gives each entry's implementation address.
const JUMP_TABLE: [number, string][] = [
    [0xf800, "start"],
    [0xf803, "getc"],
    [0xf806, "inpb"],
    [0xf809, "putc"],
    [0xf80c, "outb"],
    [0xf80f, "putc2"],
    [0xf812, "kbhit"],
    [0xf815, "hexb"],
    [0xf818, "puts"],
    [0xf81b, "scan_kbd"],
    [0xf81e, "getxy"],
    [0xf821, "curc"],
    [0xf824, "inpblock"],
    [0xf827, "outblock"],
    [0xf82a, "chksum"],
    [0xf82d, "video"],
    [0xf830, "getlim"],
    [0xf833, "setlim"],
];

// The monitor of the Mikrosha: no jumps after F818, and the key scan is called at
// its own address (info/MIKROSHA.md).
const MIKROSHA_MONITOR: [number, string, string?][] = [
    [0xfeea, "scan_kbd", "опрос кода нажатой клавиши"],
    [0x76d0, "video_ram", "видеопамять 78×30"],
];

const MONITOR_EXTRA: [number, string, string?][] = [
    [0xf836, "entry_start", "холодный старт (баннер + приглашение)"],
    [0xf86c, "prompt_loop", "возврат к приглашению монитора"],
    [0x7600, "cursor_addr", "адрес ячейки курсора в видео-ОЗУ"],
    [0x7602, "cursor_xy", "H = строка, L = колонка"],
    [0x7604, "ap2_seq", "индекс байта в АР2 escape-последовательности"],
    [0x7605, "pressed_key", "FFh = клавиша держится, 00h = отпущена"],
    [0x7606, "ruslat_flag", "00h = LAT, FFh = RUS"],
    [0x7609, "keyboard_repeat", "L = код клавиши, H = счётчик автоповтора"],
    [0x760d, "temp_sp", "временный слот SP"],
    [0x7614, "pc_storage", "сохранённый PC (G / точка останова)"],
    [0x7616, "hl_storage"],
    [0x7618, "bc_storage"],
    [0x761a, "de_storage"],
    [0x761c, "sp_storage"],
    [0x761e, "af_storage"],
    [0x7623, "stop_addr", "адрес точки останова монитора"],
    [0x7625, "stop_addr_value", "байт, заменённый точкой останова"],
    [0x7626, "jump_to_go", "трамплин C3 xx xx команды G"],
    [0x7627, "cmd_param_1"],
    [0x7629, "cmd_param_2"],
    [0x762b, "cmd_param_3"],
    [0x762d, "param_2_present"],
    [0x762e, "tape_polarity"],
    [0x762f, "tape_read_const"],
    [0x7630, "tape_write_const"],
    [0x7631, "memory_limit", "верх ОЗУ, возвращаемый getlim"],
    [0x7633, "kbd_buf", "кольцевой буфер клавиатуры (32 байта)"],
    [0x76cf, "stack_bottom", "SP монитора"],
    [0x76d0, "video_ram", "видеопамять 78×30"],
];

// The monitor of the Apogey has the RK's jumps and its own insides.
const APOGEY_MONITOR: [number, string, string?][] = [[0xe1d0, "video_ram", "видеопамять 78×30"]];

function otherMonitorSymbols(computer: Computer): DebugSymbol[] {
    const names: [number, string, string?][] =
        computer === APOGEY
            ? [...JUMP_TABLE, ...APOGEY_MONITOR]
            : [...JUMP_TABLE.filter(([address]) => address <= 0xf818), ...MIKROSHA_MONITOR];
    return names.map(([address, name, comment]) => ({
        address,
        name,
        comment,
        origin: "monitor",
    }));
}

function monitorSymbols(): DebugSymbol[] {
    const comments = monitor as Record<string, { comment: string; anchor: string }>;
    const out: DebugSymbol[] = [];
    for (const [address, name] of JUMP_TABLE) {
        const entry = comments[address.toString(16).toUpperCase()];
        out.push({ address, name, comment: entry?.comment, origin: "monitor" });
        // The implementation behind the jump (putc2 shares putc's).
        if (entry && name !== "putc2") {
            out.push({ address: parseInt(entry.anchor, 16), name: `${name}_impl`, origin: "monitor" });
        }
    }
    for (const [address, name, comment] of MONITOR_EXTRA) out.push({ address, name, comment, origin: "monitor" });
    return out;
}

function hardwareSymbols(profile: MachineProfile, computer: Computer): DebugSymbol[] {
    const s = (address: number, name: string, comment: string): DebugSymbol => ({
        address,
        name,
        comment,
        origin: "hardware",
    });
    const ppi = profile.keyboard_ppi_base;
    const crtc = profile.crtc_base;
    const dma = profile.dma_base;
    const select = "сканируемая строка";
    const data = "столбцы";
    const [a, b] = computer.keyboard_select_port === 0 ? [select, data] : [data, select];
    const { timer_base: timer, charset_ppi_base: ppi2 } = computer;
    return [
        s(ppi, "ppi_a", `ППИ клавиатуры, порт A (${a})`),
        s(ppi + 1, "ppi_b", `ППИ клавиатуры, порт B (${b})`),
        s(ppi + 2, "ppi_c", "ППИ клавиатуры, порт C (модификаторы, лента)"),
        s(ppi + 3, "ppi_ctl", "ППИ клавиатуры, управляющий регистр"),
        s(crtc, "vg75_data", "ВГ75, регистр параметров"),
        s(crtc + 1, "vg75_cmd", "ВГ75, регистр команд / статуса"),
        s(dma + 4, "dma_ch2_addr", "ВТ57, канал 2 (видео): адрес"),
        s(dma + 5, "dma_ch2_count", "ВТ57, канал 2 (видео): счётчик"),
        s(dma + 6, "dma_ch3_addr", "ВТ57, канал 3 (автозагрузка): адрес"),
        s(dma + 7, "dma_ch3_count", "ВТ57, канал 3 (автозагрузка): счётчик"),
        s(dma + 8, "dma_mode", "ВТ57, регистр режима"),
        ...(ppi2 === undefined ? [] : [
            s(ppi2, "ppi2_a", "второй ППИ, порт A"),
            s(ppi2 + 1, "ppi2_b", "второй ППИ, порт B (бит 7 — набор символов)"),
            s(ppi2 + 2, "ppi2_c", "второй ППИ, порт C"),
            s(ppi2 + 3, "ppi2_ctl", "второй ППИ, управляющий регистр"),
        ]),
        ...(timer === undefined ? [] : [
            s(timer, "vi53_0", "ВИ53, счётчик 0"),
            s(timer + 1, "vi53_1", "ВИ53, счётчик 1"),
            s(timer + 2, "vi53_2", "ВИ53, счётчик 2"),
            s(timer + 3, "vi53_ctl", "ВИ53, управляющий регистр"),
        ]),
    ];
}

const NAME = /^[A-Za-z_.?@$][\w.?@$]*$/;

// Parses a plain symbol list. Accepted line shapes (case-insensitive,
// `;` and `#` start comments):
//   NAME EQU 1234h      NAME = 0x1234      NAME: 1234
//   1234 NAME           NAME 1234          (as printed by asm8 symbol tables)
export function parseSymbolList(text: string): DebugSymbol[] {
    const out: DebugSymbol[] = [];
    for (const raw of text.split(/\r?\n/)) {
        const line = raw.replace(/[;#].*$/, "").trim();
        if (!line) continue;
        const parts = line.split(/\s*(?:\s|=|:|\bequ\b)\s*/i).filter(Boolean);
        if (parts.length !== 2) continue;
        const [a, b] = parts;
        const asNumber = (t: string) => {
            const m = /^(?:0x|\$)?([0-9a-f]{1,4})h?$/i.exec(t);
            return m ? parseInt(m[1], 16) : null;
        };
        // "NAME value" or "value NAME"; a name that is also valid hex (e.g.
        // "BEEF 1234") is taken as the name when it comes first.
        let name: string | null = null;
        let address: number | null = null;
        if (NAME.test(a) && asNumber(b) !== null) [name, address] = [a, asNumber(b)];
        else if (asNumber(a) !== null && NAME.test(b)) [name, address] = [b, asNumber(a)];
        if (name !== null && address !== null) out.push({ address, name, origin: "user" });
    }
    return out;
}

export interface SourceInfo {
    symbols: DebugSymbol[];
    // Address → source line text (the first line that emitted bytes there).
    lines: Map<number, string>;
}

// Assembles an i8080 source with asm8080 for its labels and per-address
// source lines. `options` lets the source include other files. Throws
// AsmError on a source error.
export function parseAsmSource(source: string, options: AsmOptions = {}): SourceInfo {
    // Lines of the source and of every included file, by resolved file name.
    const files = new Map<string | undefined, string[]>([[options.file, source.split(/\r?\n/)]]);
    const { readInclude } = options;
    const recording: AsmOptions = {
        ...options,
        readInclude:
            readInclude &&
            ((path, fromFile) => {
                const included = readInclude(path, fromFile);
                files.set(included.resolvedFile, included.source.split(/\r?\n/));
                return included;
            }),
    };
    const symbols = parseSymbolList(symbolTable(source, recording));
    // lineJson() has no file names; take the source line of an address from
    // lineInfo(). The row that emits bytes comes after any label or org rows
    // with the same address.
    const text = new Map<number, string>();
    for (const row of lineInfo(source, recording)) {
        if (row.addr !== undefined) text.set(row.addr, files.get(row.file)?.[row.orig - 1] ?? "");
    }
    const lines = new Map<number, string>();
    const comments = new Map<number, string>();
    for (const l of lineJson(source, recording)) {
        if (l.addr === undefined || !l.length) continue;
        const address = parseInt(l.addr, 16);
        if (!lines.has(address)) lines.set(address, (text.get(address) ?? "").trim());
        if (l.label && l.comment) comments.set(address, l.comment.replace(/^;\s*/, ""));
    }
    for (const s of symbols) {
        const c = comments.get(s.address);
        if (c) s.comment = c;
    }
    return { symbols, lines };
}

export class Symbols {
    private byAddress = new Map<number, DebugSymbol>();
    private byName = new Map<string, DebugSymbol>();
    private builtin: DebugSymbol[] = [];
    private user: DebugSymbol[] = [];
    // Source lines of a loaded .asm, by address.
    lines = new Map<number, string>();
    // Name of the loaded user file ("" when none).
    userFile = "";
    // Bumped on every change, for reactive views.
    revision = 0;
    // Built-in (Monitor and hardware) names in labels, operands and
    // descriptions; lookup() by name finds them either way.
    private showBuiltin = true;

    constructor(profile: MachineProfile) {
        this.setProfile(profile);
    }

    setProfile(profile: MachineProfile, computer: Computer = RK86): void {
        const names = computer === RK86 ? monitorSymbols() : otherMonitorSymbols(computer);
        this.builtin = [...hardwareSymbols(profile, computer), ...names];
        this.rebuild();
    }

    // Loads user symbols from a file's text. `.asm` (or text that fails as a
    // symbol list but assembles) gives labels and source lines.
    // `options` lets an .asm include other files.
    load(fileName: string, text: string, options?: AsmOptions): number {
        if (/\.(asm|a80|s)$/i.test(fileName)) {
            const info = parseAsmSource(text, options);
            this.user = info.symbols;
            this.lines = info.lines;
        } else {
            this.user = parseSymbolList(text);
            this.lines = new Map();
        }
        this.userFile = fileName;
        this.rebuild();
        return this.user.length;
    }

    clearUser(): void {
        this.user = [];
        this.lines = new Map();
        this.userFile = "";
        this.rebuild();
    }

    get builtinShown(): boolean {
        return this.showBuiltin;
    }

    setBuiltinShown(on: boolean): void {
        if (on === this.showBuiltin) return;
        this.showBuiltin = on;
        this.rebuild();
    }

    // User symbols win over built-in ones at the same address or name.
    private rebuild(): void {
        this.byAddress.clear();
        this.byName.clear();
        for (const s of [...this.builtin, ...this.user]) {
            if (s.origin === "user" || this.showBuiltin) this.byAddress.set(s.address & 0xffff, s);
            this.byName.set(s.name.toLowerCase(), s);
        }
        this.revision++;
    }

    at(address: number): DebugSymbol | undefined {
        return this.byAddress.get(address & 0xffff);
    }

    lookup(name: string): number | undefined {
        return this.byName.get(name.toLowerCase())?.address;
    }

    all(): DebugSymbol[] {
        return [...this.byAddress.values()].sort((a, b) => a.address - b.address);
    }

    // Nearest symbol at or below `address` within `range` bytes, for
    // "name+offset" labels (call stack, trace).
    nearest(address: number, range = 0x100): { symbol: DebugSymbol; offset: number } | undefined {
        let best: DebugSymbol | undefined;
        for (const s of this.byAddress.values()) {
            if (s.address <= address && address - s.address < range && (!best || s.address > best.address)) best = s;
        }
        return best ? { symbol: best, offset: address - best.address } : undefined;
    }

    describe(address: number): string {
        const n = this.nearest(address);
        if (!n) return "";
        return n.offset ? `${n.symbol.name}+${n.offset.toString(16).toUpperCase()}` : n.symbol.name;
    }
}
