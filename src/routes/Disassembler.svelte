<script lang="ts">
    import { isolateKeys } from "./keys.js";
    import { i8080_opcode, i8080_cycles, type I8080Instruction } from "#lib/core/i8080_disasm";

    import type { I8080 } from "#lib/core/i8080";
    import type { Memory } from "#lib/core/rk86_memory";
    import type Debugger from "#lib/core/rk86_debugger";
    import { evaluate, machineContext } from "#lib/core/rk86_expr";
    import { assembleAt } from "#lib/core/rk86_search";
    import type { DebugSymbol, Symbols } from "#lib/core/rk86_symbols";
    import { debuggerState } from "./state.svelte";

    let {
        memory,
        cpu,
        pc,
        dbg,
        symbols,
        initialDataAddr = "0000",
        ondatachange,
        onrunToCursor,
        onloadsymbols,
    }: {
        memory: Memory;
        cpu: I8080;
        pc: () => number;
        dbg: Debugger;
        symbols: Symbols;
        onloadsymbols?: (file: File | null) => void;
        initialDataAddr?: string;
        ondatachange?: (addr: string) => void;
        onrunToCursor?: (addr: number) => void;
    } = $props();

    const hex = (v: number, w: number) => v.toString(16).toUpperCase().padStart(w, "0");
    const hex8 = (v: number) => hex(v, 2);
    const hex16 = (v: number) => hex(v, 4);
    const DATA_WIDTH = 16;

    function wrap(addr: number): number {
        return (addr + memory.length()) % memory.length();
    }

    function disasm(addr: number): I8080Instruction {
        const raw = i8080_opcode(
            memory.read_raw(addr),
            memory.read_raw(addr + 1),
            memory.read_raw(addr + 2),
        );
        // Undocumented 3-byte aliases (FD/DD/ED CALL?, CB JMP?) almost
        // never occur as real instructions in RK86 monitor code — they
        // appear as data or as collisions with the middle of multi-byte
        // instructions. Trusting their length-3 verdict makes walkBack
        // pick false boundaries and the forward render show phantom
        // CALL?/JMP? lines. Clamp them to length 1 in the GUI view so
        // each suspect byte takes one line (still flagged ?), and the
        // real instruction stream after the byte realigns cleanly.
        if (raw.bad && raw.length > 1) {
            return { cmd: raw.cmd, length: 1, bad: true };
        }
        return raw;
    }

    let codeAddr = $state("0000");
    let codeLines = $state(22);

    type CondInfo = { flag: "sf" | "zf" | "pf" | "cf"; name: string; want: 0 | 1 };

    function conditionFor(cmd: string): CondInfo | null {
        switch (cmd) {
            case "JNZ": case "CNZ": case "RNZ": return { flag: "zf", name: "Z", want: 0 };
            case "JZ":  case "CZ":  case "RZ":  return { flag: "zf", name: "Z", want: 1 };
            case "JNC": case "CNC": case "RNC": return { flag: "cf", name: "C", want: 0 };
            case "JC":  case "CC":  case "RC":  return { flag: "cf", name: "C", want: 1 };
            case "JPO": case "CPO": case "RPO": return { flag: "pf", name: "P", want: 0 };
            case "JPE": case "CPE": case "RPE": return { flag: "pf", name: "P", want: 1 };
            case "JP":  case "CP":  case "RP":  return { flag: "sf", name: "S", want: 0 };
            case "JM":  case "CM":  case "RM":  return { flag: "sf", name: "S", want: 1 };
            default: return null;
        }
    }

    function jumpArrow(fromAddr: number, target: number): string {
        target &= 0xffff;
        if (target > fromAddr) return "↓";
        if (target < fromAddr) return "↑";
        return "↻";
    }

    type InstrGroup = "control" | "move" | "arith" | "logic" | "stack" | "io" | "cpu";

    function instrGroup(cmd: string): InstrGroup {
        switch (cmd) {
            case "JMP": case "JNZ": case "JZ": case "JNC": case "JC":
            case "JPO": case "JPE": case "JP": case "JM":
            case "CALL": case "CC": case "CM": case "CNC": case "CNZ":
            case "CP": case "CPE": case "CPO": case "CZ":
            case "RET": case "RC": case "RM": case "RNC": case "RNZ":
            case "RP": case "RPE": case "RPO": case "RZ":
            case "RST": case "PCHL":
                return "control";
            case "MOV": case "MVI": case "LDA": case "LDAX":
            case "LHLD": case "LXI": case "SHLD": case "STA":
            case "STAX": case "XCHG": case "XTHL": case "SPHL":
                return "move";
            case "ADD": case "ADI": case "ADC": case "ACI":
            case "SUB": case "SUI": case "SBB": case "SBI":
            case "INR": case "DCR": case "INX": case "DCX":
            case "DAD": case "DAA": case "CMP": case "CPI":
                return "arith";
            case "ANA": case "ANI": case "ORA": case "ORI":
            case "XRA": case "XRI": case "CMA": case "CMC": case "STC":
            case "RAL": case "RAR": case "RLC": case "RRC":
                return "logic";
            case "PUSH": case "POP":
                return "stack";
            case "IN": case "OUT":
                return "io";
            case "NOP": case "HLT": case "DI": case "EI":
                return "cpu";
            default:
                return "cpu";
        }
    }

    function byteColor(b: number): string {
        if (b === 0) return "#ffffff";
        return `hsl(${(b * 360 / 256) | 0}, 70%, 72%)`;
    }

    function hasImm8(cmd: string): boolean {
        switch (cmd) {
            case "MVI": case "ADI": case "ACI": case "SUI": case "SBI":
            case "ANI": case "XRI": case "ORI": case "CPI":
            case "IN":  case "OUT":
                return true;
            default:
                return false;
        }
    }

    function returnAddress(): number {
        const sp = cpu.sp;
        const lo = memory.read_raw(sp);
        const hi = memory.read_raw(wrap(sp + 1));
        return (hi << 8) | lo;
    }

    // svelte-ignore state_referenced_locally
    let dataAddr = $state(initialDataAddr);
    let dataLines = $state(12);

    let codePane = $state<HTMLDivElement>();
    let dataPane = $state<HTMLDivElement>();
    let lineHeight = $state(0);

    function measureLineHeight(): number {
        if (lineHeight) return lineHeight;
        const probe = codePane?.querySelector(".code-line") as HTMLElement | null;
        if (probe && probe.offsetHeight > 0) {
            lineHeight = probe.offsetHeight;
        }
        return lineHeight || 12;
    }

    function recomputeRows() {
        const lh = measureLineHeight();
        if (!lh) return;
        if (codePane) {
            const rows = Math.max(4, Math.floor(codePane.clientHeight / lh));
            if (rows !== codeLines) codeLines = rows;
        }
        if (dataPane) {
            const rows = Math.max(2, Math.floor(dataPane.clientHeight / lh));
            if (rows !== dataLines) dataLines = rows;
        }
    }

    let cursorAddr = $state<number | null>(null);
    let dataFlashAddr = $state<number | null>(null);
    let dataFlashKey = $state(0);
    let dataFlashTimer: ReturnType<typeof setTimeout> | undefined;
    let codeFlashAddr = $state<number | null>(null);
    let codeFlashTimer: ReturnType<typeof setTimeout> | undefined;

    // Bump on every render trigger so memory edits / step events refresh
    // even though `memory` itself is not reactive.
    let revision = $state(0);

    export function refresh() {
        prevSnapshot = {
            a: regsView.a, fByte: regsView.fByte,
            bc: regsView.bc, de: regsView.de, hl: regsView.hl,
            sp: regsView.sp, psw: regsView.psw,
        };
        const p = pc();
        // Re-centre on every PC change (step / stepOver / stepOut /
        // breakpoint hit / pause). walkBack offsets by valid-instruction
        // boundaries, not raw bytes, so the top line never starts in the
        // middle of a multi-byte instruction.
        codeAddr = hex16(walkBack(p, Math.floor(codeLines / 2)));
        cursorAddr = p;
        livePc = p;
        revision++;
    }

    // PC at the last refresh / live refresh: while the cursor stays on it,
    // live refreshes move the cursor with PC.
    let livePc = -1;

    // Periodic refresh while the machine runs: registers, memory and the PC
    // marker. The code pane follows PC only while the cursor is on it (the
    // user is not looking around), and scrolls only when PC leaves it.
    // Change highlighting stays relative to the last stop.
    export function refreshLive() {
        const p = pc();
        if (livePc >= 0 && cursorAddr === livePc && !editingCell && !asmEdit) {
            if (!pcVisible(p)) codeAddr = hex16(walkBack(p, Math.floor(codeLines / 2)));
            cursorAddr = p;
            livePc = p;
        }
        revision++;
    }

    export function goCodePC() {
        const p = pc();
        codeAddr = hex16(walkBack(p, Math.floor(codeLines / 2)));
        cursorAddr = p;
        livePc = p;
        revision++;
    }

    function pcVisible(p: number): boolean {
        const start = parseInt("0x" + codeAddr) | 0;
        let addr = isNaN(start) ? 0 : start & 0xffff;
        for (let i = 0; i < codeLines; i++) {
            if (addr === p) return true;
            addr = wrap(addr + disasm(addr).length);
        }
        return false;
    }

    function walkBack(from: number, steps: number): number {
        // Walk backwards by valid instruction boundaries. At each step:
        //   1. Try lengths 3/2/1 and take the longest non-bad match
        //      (real, documented instructions).
        //   2. If no non-bad fits, take the longest bad match (1-byte
        //      clamped CALL?/JMP?/NOP? aliases — they advance walkBack
        //      through suspect data bytes without losing centering).
        //   3. If nothing matches at all, advance one byte. The clamp
        //      inside disasm() guarantees no >1-byte bad consumption
        //      from this fallback either, so PC stays at ~codeLines/2
        //      with at most ±1-line jitter regardless of how messy the
        //      backward byte stream is.
        let addr = from;
        for (let n = 0; n < steps; n++) {
            let pickedLen = 0;
            for (let i = 3; i > 0; --i) {
                const d = disasm(wrap(addr - i));
                if (d.length === i && !d.bad) { pickedLen = i; break; }
            }
            if (pickedLen === 0) {
                for (let i = 3; i > 0; --i) {
                    const d = disasm(wrap(addr - i));
                    if (d.length === i) { pickedLen = i; break; }
                }
            }
            if (pickedLen === 0) pickedLen = 1;
            addr = wrap(addr - pickedLen);
        }
        return addr;
    }

    type CodeLine = {
        addr: number;
        instr: I8080Instruction;
        bytes: number[];
        chars: string;
        // A symbol at this address takes a row of its own above the line.
        label?: DebugSymbol;
        source?: string;
    };

    // Symbol name for an operand address, if any.
    function symbolAt(hexText: string | undefined): DebugSymbol | undefined {
        if (!hexText) return undefined;
        return symbols.at(parseInt(hexText, 16));
    }

    const codeView = $derived.by((): CodeLine[] => {
        revision; // dependency
        debuggerState.symbolsVersion; // dependency
        const target = parseInt("0x" + codeAddr) | 0;
        const start = isNaN(target) ? 0 : target & 0xffff;
        let addr = start;
        const lines: CodeLine[] = [];
        let rows = 0;
        while (rows < codeLines) {
            const instr = disasm(addr);
            const bytes: number[] = [];
            let chars = "";
            for (let j = 0; j < instr.length; j++) {
                const b = memory.read_raw(addr + j);
                bytes.push(b);
                chars += String.fromCharCode(b < 32 || b > 127 ? 0x2e : b);
            }
            const label = symbols.at(addr);
            const line: CodeLine = { addr, instr, bytes, chars, label, source: symbols.lines.get(addr) };
            rows += label ? 2 : 1;
            // A label that would not fit leaves its line for the next page.
            if (label && rows > codeLines && lines.length > 0) break;
            lines.push(line);
            addr = wrap(addr + instr.length);
        }
        return lines;
    });

    // ---- Address expressions, navigation history --------------------------

    // Monitor/hardware names on or off, kept in localStorage.
    const NAMES_KEY = "rk86:debugger:names";
    let namesShown = $state(true);
    try {
        namesShown = localStorage.getItem(NAMES_KEY) !== "off";
    } catch {}
    // svelte-ignore state_referenced_locally
    symbols.setBuiltinShown(namesShown);

    function setNamesShown(on: boolean) {
        namesShown = on;
        symbols.setBuiltinShown(on);
        try {
            localStorage.setItem(NAMES_KEY, on ? "on" : "off");
        } catch {}
        debuggerState.symbolsVersion++;
    }

    // Tooltips for the F register bits (and IFF).
    const FLAG_INFO: Record<string, string> = {
        S: "S — знак, бит 7 (80h): копия старшего бита результата; 1 — результат отрицательный. Условия P / M (JP, JM, CP, CM, RP, RM)",
        Z: "Z — ноль, бит 6 (40h): 1, если результат равен нулю. Условия NZ / Z (JNZ, JZ, CNZ, CZ, RNZ, RZ)",
        H: "H — полуперенос (AC), бит 4 (10h): перенос из бита 3 в бит 4. Нужен только для DAA",
        P: "P — чётность, бит 2 (04h): 1, если в результате чётное число единиц. Условия PO / PE (JPO, JPE, CPO, CPE, RPO, RPE)",
        C: "C — перенос, бит 0 (01h): перенос из бита 7 при сложении, заём при вычитании и сравнении, выдвинутый бит при сдвигах. Условия NC / C (JNC, JC, CNC, CC, RNC, RC)",
        I: "I — разрешение прерываний (IFF): EI ставит, DI сбрасывает. Не входит в F. На РК86 этот выход управляет звуком",
        "0": "Бит 5 или бит 3 регистра F: всегда 0",
        "1": "Бит 1 регистра F: всегда 1",
    };

    function flagByteTitle(f: number): string {
        const bits = ["S", "Z", "0", "H", "0", "P", "1", "C"];
        const rows = bits.map((name, i) => {
            const bit = 7 - i;
            return `бит ${bit}  ${name}  ${(f >> bit) & 1}`;
        });
        return [`F = ${hex8(f)}h = ${f.toString(2).padStart(8, "0")}b`, ...rows, "Заглавная буква — флаг установлен, строчная — сброшен"].join("\n");
    }

    const exprContext = () => machineContext(cpu, (a) => memory.read_raw(a), (n) => symbols.lookup(n));

    let codeInputError = $state("");
    let dataInputError = $state("");

    // Evaluates an address field; on error marks the field and returns null.
    function evalField(text: string, setError: (e: string) => void): number | null {
        try {
            const v = evaluate(text, exprContext());
            setError("");
            return v;
        } catch (e) {
            setError((e as Error).message);
            return null;
        }
    }

    let back = $state<number[]>([]);
    let forward = $state<number[]>([]);

    function here(): number {
        return cursorAddr ?? (parseInt("0x" + codeAddr) & 0xffff);
    }

    // Jumps the code view to `addr`, remembering where it was for «назад».
    export function navigateCode(addr: number) {
        const from = here();
        if (from !== (addr & 0xffff)) {
            back = [...back.slice(-49), from];
            forward = [];
        }
        gotoCodeCentered(addr);
    }

    function goBack() {
        const to = back.at(-1);
        if (to === undefined) return;
        back = back.slice(0, -1);
        forward = [...forward, here()];
        gotoCodeCentered(to);
    }

    function goForward() {
        const to = forward.at(-1);
        if (to === undefined) return;
        forward = forward.slice(0, -1);
        back = [...back, here()];
        gotoCodeCentered(to);
    }

    function submitCode(text: string) {
        const v = evalField(text, (e) => (codeInputError = e));
        if (v !== null) navigateCode(v);
    }

    function submitData(text: string) {
        const v = evalField(text, (e) => (dataInputError = e));
        if (v !== null) gotoDataCentered(v);
    }

    let codeInput = $state<HTMLInputElement>();
    let dataInput = $state<HTMLInputElement>();
    let symbolFileInput = $state<HTMLInputElement>();

    // ---- Inline assembler ----------------------------------------------------

    let asmEdit = $state<{ addr: number; text: string; error: string } | null>(null);

    export function startAssemble(addr: number) {
        const line = codeView.find((l) => l.addr === addr);
        // Disassembler operands are bare hex; the assembler wants 0F809h.
        const operand = (arg?: string) =>
            arg && /^[0-9A-F]{2,4}$/.test(arg) && arg !== "SP" ? `${/^[A-F]/.test(arg) ? "0" : ""}${arg}h` : arg;
        const current = line && !line.instr.bad
            ? [line.instr.cmd, [operand(line.instr.arg1), operand(line.instr.arg2)].filter(Boolean).join(", ")].join(" ").trim()
            : "";
        cursorAddr = addr;
        asmEdit = { addr, text: current, error: "" };
    }

    // Assembles at the edited address, then moves on to the next
    // instruction (Esc stops).
    function commitAssemble() {
        if (!asmEdit) return;
        try {
            const bytes = assembleAt(asmEdit.addr, asmEdit.text);
            pushUndo(saveBytes(asmEdit.addr, bytes.length));
            bytes.forEach((b, i) => memory.write_raw(asmEdit!.addr + i, b));
            const next = wrap(asmEdit.addr + bytes.length);
            revision++;
            if (lineIndexOf(next) < 0 || lineIndexOf(next) >= codeView.length - 1) codeShift(1, true);
            startAssemble(next);
        } catch (e) {
            asmEdit = { ...asmEdit, error: (e as Error).message };
        }
    }

    function onAsmKey(e: KeyboardEvent) {
        if (e.key === "Enter") {
            e.preventDefault();
            commitAssemble();
        } else if (e.key === "Escape") {
            e.preventDefault();
            asmEdit = null;
        }
    }

    // ---- Keyboard control of the code pane ---------------------------------

    function lineIndexOf(addr: number): number {
        return codeView.findIndex((l) => l.addr === addr);
    }

    function moveCursor(delta: number) {
        let at = cursorAddr ?? pc();
        if (lineIndexOf(at) < 0) gotoCodeCentered(at);
        if (delta > 0) {
            for (let n = 0; n < delta; n++) at = wrap(at + disasm(at).length);
        } else {
            for (let n = 0; n < -delta; n++) at = walkBack(at, 1);
        }
        cursorAddr = at;
        // Scroll by whole lines until the cursor line is in view.
        for (let guard = 0; guard < 4 * codeLines && lineIndexOf(at) < 0; guard++) {
            codeShift(delta > 0 ? 1 : -1, true);
        }
        if (lineIndexOf(at) === codeView.length - 1 && delta > 0) codeShift(1, true);
    }

    // Follows the operand of the cursor line: code targets in the code
    // pane, data addresses in the data pane.
    function followCursor() {
        const line = codeView.find((l) => l.addr === (cursorAddr ?? pc()));
        if (!line) return;
        const { instr } = line;
        if (instr.arg1 && instr.code) navigateCode(parseInt(instr.arg1, 16));
        else if (instr.arg1 && instr.data1) gotoDataCentered(parseInt(instr.arg1, 16));
        else if (instr.arg2 && instr.data2) gotoDataCentered(parseInt(instr.arg2, 16));
        else if (instr.cmd === "RET" || /^R(N?Z|N?C|P[OE]?|M)$/.test(instr.cmd)) navigateCode(returnAddress());
    }

    // Keys for the code pane while the debugger (not the emulator screen)
    // has the keyboard. Returns true when the key was used.
    export function handleKey(e: KeyboardEvent): boolean {
        if (e.altKey && e.key === "ArrowLeft") return goBack(), true;
        if (e.altKey && e.key === "ArrowRight") return goForward(), true;
        if (e.ctrlKey || e.metaKey || e.altKey) {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !e.shiftKey) {
                undo();
                return true;
            }
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "g") {
                codeInput?.focus();
                codeInput?.select();
                return true;
            }
            return false;
        }
        switch (e.key) {
            case "ArrowUp": moveCursor(-1); return true;
            case "ArrowDown": moveCursor(1); return true;
            case "PageUp": codeShift(-1); cursorAddr = codeView[0]?.addr ?? cursorAddr; return true;
            case "PageDown": codeShift(1); cursorAddr = codeView[0]?.addr ?? cursorAddr; return true;
            case "Home": goCodePC(); return true;
            case "Enter": followCursor(); return true;
            case "Backspace": goBack(); return true;
            case "g": codeInput?.focus(); codeInput?.select(); return true;
            case "a": startAssemble(cursorAddr ?? pc()); return true;
        }
        return false;
    }

    type DataLine = {
        addr: number;
        bytes: number[];
        chars: string;
    };

    const dataView = $derived.by((): DataLine[] => {
        revision; // dependency
        const start = parseInt("0x" + dataAddr) | 0;
        let addr = isNaN(start) ? 0 : start & 0xffff;
        const lines: DataLine[] = [];
        for (let i = 0; i < dataLines; i++) {
            const bytes: number[] = [];
            let chars = "";
            for (let j = 0; j < DATA_WIDTH; j++) {
                const b = memory.read_raw(addr + j);
                bytes.push(b);
                chars += String.fromCharCode(b < 32 || b > 127 ? 0x2e : b);
            }
            lines.push({ addr, bytes, chars });
            addr = wrap(addr + DATA_WIDTH);
        }
        return lines;
    });

    type RegsSnapshot = { a: number; fByte: number; bc: number; de: number; hl: number; sp: number; psw: number };
    let prevSnapshot = $state<RegsSnapshot | null>(null);

    // Regs are also a $derived value so flag/register edits repaint.
    const regsView = $derived.by(() => {
        revision; // dependency
        const r = cpu.regs;
        const a = r[7];
        const sf = cpu.sf, zf = cpu.zf, hf = cpu.hf, pf = cpu.pf, cf = cpu.cf;
        const fByte = (sf << 7) | (zf << 6) | (hf << 4) | (pf << 2) | 0x02 | cf;
        return {
            a,
            b: r[0],
            c: r[1],
            d: r[2],
            e: r[3],
            h: r[4],
            l: r[5],
            bc: (r[0] << 8) | r[1],
            de: (r[2] << 8) | r[3],
            hl: (r[4] << 8) | r[5],
            sp: cpu.sp,
            pc: cpu.pc,
            sf, zf, hf, pf, cf,
            iff: cpu.iff,
            fByte,
            psw: (a << 8) | fByte,
        };
    });

    const changes = $derived.by(() => {
        const r = regsView;
        const p = prevSnapshot;
        if (!p) return { a: false, f: false, bc: false, de: false, hl: false, sp: false, psw: false };
        return {
            a: r.a !== p.a,
            f: r.fByte !== p.fByte,
            bc: r.bc !== p.bc,
            de: r.de !== p.de,
            hl: r.hl !== p.hl,
            sp: r.sp !== p.sp,
            psw: r.psw !== p.psw,
        };
    });

    const stackView = $derived.by(() => {
        revision; // dependency
        const sp = cpu.sp;
        const start = sp;
        const out: { addr: number; lo: number; hi: number; word: number; isSP: boolean }[] = [];
        for (let j = 0; j < 12; j += 2) {
            const addr = wrap(start + j);
            const lo = memory.read_raw(addr);
            const hi = memory.read_raw(wrap(addr + 1));
            out.push({ addr, lo, hi, word: (hi << 8) | lo, isSP: addr === sp });
        }
        const spLo = memory.read_raw(sp);
        const spHi = memory.read_raw(wrap(sp + 1));
        return { start, items: out, spLo, spHi, spWord: (spHi << 8) | spLo };
    });

    function codeShift(direction: number, one = false) {
        let addr = parseInt("0x" + codeAddr);
        let n = direction * (one ? 1 : codeLines);
        if (n < 0) {
            while (n++ < 0) addr = walkBack(addr, 1);
        } else {
            while (n-- > 0) addr = wrap(addr + disasm(addr).length);
        }
        codeAddr = hex16(addr);
    }

    function dataShift(direction: number, one = false) {
        const offset = one ? 1 : DATA_WIDTH;
        const from = parseInt("0x" + dataAddr);
        dataAddr = hex16(wrap(from + offset * direction));
    }

    // Mouse wheel / touchpad scrolling of a pane by lines: about 3 lines per
    // wheel notch; a touchpad's small pixel deltas add up to whole lines.
    // Sideways scrolling (long code lines) is left to the browser.
    const WHEEL_PX_PER_LINE = 33;

    function wheelScroll(pane: HTMLElement, scroll: (lines: number) => void, pageLines: () => number) {
        let pending = 0;
        const onWheel = (e: WheelEvent) => {
            if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
            e.preventDefault();
            pending +=
                e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY
                : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * pageLines()
                : e.deltaY / WHEEL_PX_PER_LINE;
            const lines = Math.trunc(pending);
            if (lines === 0) return;
            pending -= lines;
            scroll(lines);
        };
        pane.addEventListener("wheel", onWheel, { passive: false });
        return () => pane.removeEventListener("wheel", onWheel);
    }

    $effect(() => {
        if (!codePane) return;
        return wheelScroll(
            codePane,
            (lines) => {
                for (let i = 0; i < Math.abs(lines); i++) codeShift(Math.sign(lines), true);
                livePc = -1; // looking around: live refresh stops following PC
            },
            () => codeLines,
        );
    });

    $effect(() => {
        if (!dataPane) return;
        return wheelScroll(dataPane, (lines) => dataShift(lines, false), () => dataLines);
    });

    // ---- Hex cell editing -------------------------------------------------

    let editingCell = $state<string | null>(null); // "code-<addr>" or "data-<addr>"
    let editingValue = $state("");
    let editFlash = $state<{ key: string; ok: boolean } | null>(null);

    function startEdit(kind: "code" | "data", addr: number, current: number) {
        editingCell = `${kind}-${addr}`;
        editingValue = hex8(current);
        // Focus + select happens in the on:introend handler below via autofocus action.
    }

    // ---- Undo of edits (Ctrl/Cmd+Z) ----------------------------------------

    let undoStack: (() => void)[] = [];

    function pushUndo(restore: () => void) {
        undoStack.push(restore);
        if (undoStack.length > 200) undoStack.shift();
    }

    function saveBytes(addr: number, n: number): () => void {
        const old = Array.from({ length: n }, (_, i) => memory.read_raw(wrap(addr + i)));
        return () => old.forEach((b, i) => memory.write_raw(wrap(addr + i), b));
    }

    function saveCpu(): () => void {
        const regs = [...cpu.regs];
        const { sp, pc: savedPC, sf, zf, hf, pf, cf, iff } = cpu;
        return () => {
            regs.forEach((v, i) => (cpu.regs[i] = v));
            Object.assign(cpu, { sp, pc: savedPC, sf, zf, hf, pf, cf, iff });
        };
    }

    export function undo(): boolean {
        const restore = undoStack.pop();
        if (!restore) return false;
        restore();
        revision++;
        return true;
    }

    function commitEditValue(addr: number): void {
        const v = parseInt(editingValue, 16);
        const key = editingCell!;
        if (!isNaN(v) && v >= 0 && v <= 0xff) {
            if (memory.read_raw(addr) !== v) pushUndo(saveBytes(addr, 1));
            memory.write_raw(addr, v);
            const after = memory.read_raw(addr);
            editFlash = { key, ok: after === v };
            setTimeout(() => {
                if (editFlash?.key === key) editFlash = null;
            }, 600);
        }
    }

    function commitEdit(addr: number) {
        commitEditValue(addr);
        editingCell = null;
        revision++;
    }

    function commitAndMove(addr: number, delta: number) {
        commitEditValue(addr);
        const kind = editingCell!.startsWith("code-") ? "code" : "data";
        const nextAddr = (addr + delta + 0x10000) & 0xffff;
        if (kind === "data") {
            const top = parseInt("0x" + dataAddr) & 0xffff;
            const visibleSize = dataLines * DATA_WIDTH;
            const offset = (nextAddr - top + 0x10000) & 0xffff;
            if (offset >= visibleSize) {
                dataAddr = hex16(
                    (delta > 0 ? top + DATA_WIDTH : top - DATA_WIDTH + 0x10000) & 0xffff,
                );
            }
        } else {
            // Code: re-center if the byte we're moving to is off-screen.
            if (!pcVisible(nextAddr)) {
                codeAddr = hex16(walkBack(nextAddr, Math.floor(codeLines / 2)));
            }
        }
        editingCell = `${kind}-${nextAddr}`;
        editingValue = hex8(memory.read_raw(nextAddr));
        revision++;
    }

    function cancelEdit() {
        editingCell = null;
    }

    function onHexInputKey(e: KeyboardEvent, addr: number) {
        if (e.key === "Enter") {
            e.preventDefault();
            commitEdit(addr);
        } else if (e.key === "Escape") {
            e.preventDefault();
            cancelEdit();
        } else if (e.key === "Tab") {
            e.preventDefault();
            commitAndMove(addr, e.shiftKey ? -1 : 1);
        }
    }

    // ---- Register / flag editing ------------------------------------------

    let editingReg = $state<string | null>(null);
    let editingRegValue = $state("");

    function startRegEdit(name: string, value: number, width: number) {
        editingReg = name;
        editingRegValue = hex(value, width);
    }

    function commitRegEdit(name: string) {
        const v = parseInt(editingRegValue, 16);
        if (!isNaN(v)) {
            pushUndo(saveCpu());
            switch (name) {
                case "A": cpu.set_a(v & 0xff); break;
                case "B": cpu.regs[0] = v & 0xff; break;
                case "C": cpu.regs[1] = v & 0xff; break;
                case "D": cpu.regs[2] = v & 0xff; break;
                case "E": cpu.regs[3] = v & 0xff; break;
                case "H": cpu.regs[4] = v & 0xff; break;
                case "L": cpu.regs[5] = v & 0xff; break;
                case "BC": cpu.set_rp(0, v & 0xffff); break;
                case "DE": cpu.set_rp(2, v & 0xffff); break;
                case "HL": cpu.set_rp(4, v & 0xffff); break;
                case "SP": cpu.sp = v & 0xffff; break;
                case "PC": cpu.pc = v & 0xffff; break;
            }
        }
        editingReg = null;
        revision++;
    }

    function onRegInputKey(e: KeyboardEvent, name: string) {
        if (e.key === "Enter") {
            e.preventDefault();
            commitRegEdit(name);
        } else if (e.key === "Escape") {
            e.preventDefault();
            editingReg = null;
        }
    }

    function toggleFlag(name: "sf" | "zf" | "hf" | "pf" | "cf" | "iff") {
        pushUndo(saveCpu());
        cpu[name] = cpu[name] ? 0 : 1;
        revision++;
    }

    // ---- Breakpoint awareness for code view -------------------------------

    function execBpAt(addr: number): boolean {
        for (const b of debuggerState.breakpoints) {
            if (b.type === "exec" && b.active && !b.temp && b.address === addr) return true;
        }
        return false;
    }

    function toggleBpAt(addr: number) {
        dbg.toggleExecAt(addr);
    }

    export function getCursor(): number | null {
        return cursorAddr;
    }

    function selectCursor(addr: number) {
        cursorAddr = addr;
    }

    // ---- Click-through for register/data addresses ------------------------

    function gotoData(addr: number) {
        dataAddr = hex16(addr);
    }

    export function gotoCodeCentered(addr: number) {
        codeAddr = hex16(walkBack(addr, Math.floor(codeLines / 2)));
        cursorAddr = addr;
        flashCodeRow(addr);
    }

    function flashCodeRow(addr: number) {
        codeFlashAddr = null;
        clearTimeout(codeFlashTimer);
        requestAnimationFrame(() => {
            codeFlashAddr = addr & 0xffff;
            codeFlashTimer = setTimeout(() => {
                codeFlashAddr = null;
            }, 1500);
        });
    }

    export function gotoDataCentered(addr: number) {
        const middleRow = Math.floor(dataLines / 2);
        const top = (addr - middleRow * DATA_WIDTH + 0x10000) & 0xffff;
        // Align to row boundary so the target row contains the target byte.
        const rowAligned = (top - (top % DATA_WIDTH) + (addr % DATA_WIDTH)) & 0xffff;
        dataAddr = hex16(rowAligned & ~(DATA_WIDTH - 1));
        flashDataRow(addr);
    }

    function flashDataRow(addr: number) {
        // Clear first so re-clicking the same target restarts the animation.
        dataFlashAddr = null;
        clearTimeout(dataFlashTimer);
        requestAnimationFrame(() => {
            dataFlashAddr = addr & 0xffff;
            dataFlashKey++;
            dataFlashTimer = setTimeout(() => {
                dataFlashAddr = null;
            }, 1500);
        });
    }

    function autofocus(node: HTMLInputElement) {
        node.focus();
        node.select();
    }

    import { onMount, onDestroy } from "svelte";
    let resizeObserver: ResizeObserver | undefined;
    onMount(() => {
        goCodePC();
        recomputeRows();
        if (typeof ResizeObserver !== "undefined") {
            resizeObserver = new ResizeObserver(() => recomputeRows());
            if (codePane) resizeObserver.observe(codePane);
            if (dataPane) resizeObserver.observe(dataPane);
        }
        // After the first render, line height is known — re-measure once more.
        requestAnimationFrame(() => recomputeRows());
    });
    onDestroy(() => resizeObserver?.disconnect());

    $effect(() => {
        ondatachange?.(dataAddr);
    });

    // ---- Context menu for code rows ---------------------------------------

    let menu = $state<{ x: number; y: number; addr: number } | null>(null);
    function openContextMenu(e: MouseEvent, addr: number) {
        e.preventDefault();
        cursorAddr = addr;
        menu = { x: e.clientX, y: e.clientY, addr };
    }
    function closeMenu() {
        menu = null;
    }
</script>

<svelte:window on:click={() => menu && closeMenu()} on:resize={closeMenu} />

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="disasm disasm-code" onkeydown={isolateKeys} onkeyup={isolateKeys}>
    <div class="toolbar">
        <button type="button" disabled={back.length === 0} onclick={goBack} title="Назад (Backspace, Alt+←)">⇠</button>
        <button type="button" disabled={forward.length === 0} onclick={goForward} title="Вперёд (Alt+→)">⇢</button>
        <button type="button" onclick={() => codeShift(-1)}>«</button>
        <button type="button" onclick={() => codeShift(-1, true)}>‹</button>
        <input
            type="text"
            class="addr-input"
            class:error={codeInputError}
            bind:this={codeInput}
            value={codeAddr}
            title={codeInputError || "Адрес или выражение: F803, HL, [SP], putc+3, %BC (Ctrl+G)"}
            oninput={() => (codeInputError = "")}
            onkeydown={(e) => { if (e.key === "Enter") submitCode(e.currentTarget.value); }}
        />
        <button type="button" onclick={() => submitCode(codeInput?.value ?? "")} data-text="Перейти по адресу">▶</button>
        <button type="button" onclick={() => codeShift(1, true)}>›</button>
        <button type="button" onclick={() => codeShift(1)}>»</button>
        <button
            type="button"
            class="sym-button"
            class:loaded={symbols.userFile}
            title={symbols.userFile ? `Символы: ${symbols.userFile} (правый клик — убрать)` : "Загрузить символы (.asm, .sym, .lst)"}
            onclick={() => symbolFileInput?.click()}
            oncontextmenu={(e) => { e.preventDefault(); if (symbols.userFile) onloadsymbols?.(null); }}
        >≡</button>
        <input
            type="file"
            accept=".asm,.a80,.s,.sym,.lst,.txt,.map"
            hidden
            bind:this={symbolFileInput}
            onchange={(e) => { const f = e.currentTarget.files?.[0]; if (f) onloadsymbols?.(f); e.currentTarget.value = ""; }}
        />
        <span class="pc-jump" data-text="Перейти на PC">
            PC:<!-- svelte-ignore a11y_click_events_have_key_events --><!-- svelte-ignore a11y_no_static_element_interactions --><span class="reg-link" onclick={goCodePC}>{hex16(regsView.pc)}</span>
        </span>
        <label class="names-toggle" title="Показывать имена монитора и регистров периферии (putc, prompt_loop, ВГ75…)">
            <input type="checkbox" checked={namesShown} onchange={(e) => setNamesShown(e.currentTarget.checked)} />
            names
        </label>
    </div>
    <hr />
    <div class="code pane" bind:this={codePane}>
        {#each codeView as line (line.addr)}
            {#if line.label}
                <div class="label-line" title={line.label.comment ?? ""}>
                    {line.label.name}:{#if line.label.comment}<span class="label-comment">&nbsp;; {line.label.comment}</span>{/if}
                </div>
            {/if}
            {@const isPC = line.addr === regsView.pc}
            {@const isCursor = line.addr === cursorAddr}
            {@const hasBp = execBpAt(line.addr)}
            {@const isFlashCode = codeFlashAddr !== null && codeFlashAddr >= line.addr && codeFlashAddr < line.addr + line.instr.length}
            {@const condInfo = conditionFor(line.instr.cmd)}
            {@const condTaken = condInfo ? regsView[condInfo.flag] === condInfo.want : undefined}
            {@const cyclesTaken = i8080_cycles(line.bytes[0], true)}
            {@const cyclesSkip = i8080_cycles(line.bytes[0], false)}
            {@const cyclesVary = cyclesTaken !== cyclesSkip}
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
            <div
                class="code-line"
                class:pc={isPC}
                class:cursor={isCursor}
                class:flash={isFlashCode}
                onclick={() => selectCursor(line.addr)}
                oncontextmenu={(e) => openContextMenu(e, line.addr)}
            >
                <span class="addr" class:bp={hasBp} onclick={(e) => { e.stopPropagation(); toggleBpAt(line.addr); }} data-text="Точка останова">{hex16(line.addr)}</span>:&nbsp;<!--
                -->{#each [0, 1, 2] as j}
                    {#if j < line.bytes.length}
                        {@const cellKey = `code-${line.addr + j}`}
                        {#if editingCell === cellKey}
                            <input
                                class="hex-edit"
                                type="text"
                                maxlength="2"
                                data-key={cellKey}
                                bind:value={editingValue}
                                use:autofocus
                                onblur={(e) => {
                                    const k = (e.currentTarget as HTMLInputElement).dataset.key;
                                    if (editingCell === k) commitEdit(line.addr + j);
                                }}
                                onkeydown={(e) => onHexInputKey(e, line.addr + j)}
                            />
                        {:else}
                            <!-- svelte-ignore a11y_click_events_have_key_events -->
                            <!-- svelte-ignore a11y_no_static_element_interactions -->
                            <span
                                class="hex-cell"
                                class:flash-ok={editFlash?.key === cellKey && editFlash.ok}
                                class:flash-bad={editFlash?.key === cellKey && !editFlash.ok}
                                onclick={(e) => { e.stopPropagation(); startEdit("code", line.addr + j, line.bytes[j]); }}
                            >{hex8(line.bytes[j])}</span>
                        {/if}
                    {:else}
                        <span class="hex-cell empty">&nbsp;&nbsp;</span>
                    {/if}
                {/each}
                <span class="chars">&nbsp;{line.chars}{" ".repeat(3 - line.bytes.length)}&nbsp;</span>
                {#if asmEdit && asmEdit.addr === line.addr}
                    <input
                        class="asm-edit"
                        class:error={asmEdit.error}
                        type="text"
                        bind:value={asmEdit.text}
                        title={asmEdit.error || "Команда i8080 (несколько — через ;). Enter — записать и к следующей, Esc — выход"}
                        use:autofocus
                        oninput={() => asmEdit && (asmEdit.error = "")}
                        onkeydown={onAsmKey}
                        onclick={(e) => e.stopPropagation()}
                    />
                    {#if asmEdit.error}<span class="asm-error">{asmEdit.error}</span>{/if}
                {:else}
                <span class="cmd cmd-{instrGroup(line.instr.cmd)}" class:bad={line.instr.bad}>{line.instr.cmd}</span>
                <span class="args">
                    {#if line.instr.arg1}
                        {#if line.instr.code}
                            <!-- svelte-ignore a11y_click_events_have_key_events -->
                            <!-- svelte-ignore a11y_no_static_element_interactions -->
                            <span class="arg-code" onclick={(e) => { e.stopPropagation(); navigateCode(parseInt(line.instr.arg1!, 16)); }}>{line.instr.arg1}</span>{@render symbolRef(line.instr.arg1)}
                        {:else if line.instr.data1}
                            <!-- svelte-ignore a11y_click_events_have_key_events -->
                            <!-- svelte-ignore a11y_no_static_element_interactions -->
                            <span class="arg-data" onclick={(e) => { e.stopPropagation(); gotoDataCentered(parseInt(line.instr.arg1!, 16)); }}>{line.instr.arg1}</span>{@render symbolRef(line.instr.arg1)}
                        {:else}
                            <span>{line.instr.arg1}</span>
                        {/if}
                    {/if}{#if line.instr.arg2}, {#if line.instr.data2}
                        <!-- svelte-ignore a11y_click_events_have_key_events -->
                        <!-- svelte-ignore a11y_no_static_element_interactions -->
                        <span class="arg-data" onclick={(e) => { e.stopPropagation(); gotoDataCentered(parseInt(line.instr.arg2!, 16)); }}>{line.instr.arg2}</span>{@render symbolRef(line.instr.arg2)}
                    {:else}<span>{line.instr.arg2}</span>{/if}{/if}
                </span>
                <span class="hint">
                    {#if line.instr.cmd === "JMP" || line.instr.cmd === "CALL"}
                        <span class="cond-take">{jumpArrow(line.addr, parseInt(line.instr.arg1!, 16))}</span>
                    {:else if line.instr.cmd === "RET"}
                        {#if isPC}
                            {@const retAddr = returnAddress()}
                            <span class="memval">[{hex16(retAddr)}]</span>
                            <span class="cond-take">{jumpArrow(line.addr, retAddr)}</span>
                        {/if}
                    {:else if condInfo}
                        {@const isJumpOrCall = line.instr.cmd.startsWith("J") || line.instr.cmd.startsWith("C")}
                        {@const isRet = line.instr.cmd.startsWith("R")}
                        <span class={condTaken ? "flag-set" : "flag-unset"}>{condInfo.name}={regsView[condInfo.flag]}</span>
                        {#if condTaken && isJumpOrCall}
                            <span class="cond-take">{jumpArrow(line.addr, parseInt(line.instr.arg1!, 16))}</span>
                        {:else if condTaken && isRet && isPC}
                            {@const retAddr = returnAddress()}
                            <span class="memval">[{hex16(retAddr)}]</span>
                            <span class="cond-take">{jumpArrow(line.addr, retAddr)}</span>
                        {:else if condTaken}
                            <span class="cond-take">✓</span>
                        {:else}
                            <span class="cond-skip">✗</span>
                        {/if}
                    {:else if line.instr.cmd === "LDA" || line.instr.cmd === "STA"}
                        {@const target = parseInt(line.instr.arg1!, 16) & 0xffff}
                        <span class="memval">[{hex8(memory.read_raw(target))}]</span>
                    {:else if line.instr.cmd === "LHLD" || line.instr.cmd === "SHLD" || line.instr.cmd === "LXI"}
                        {@const addrHex = line.instr.cmd === "LXI" ? line.instr.arg2 : line.instr.arg1}
                        {@const target = parseInt(addrHex!, 16) & 0xffff}
                        {@const lo = memory.read_raw(target)}
                        {@const hi = memory.read_raw(wrap(target + 1))}
                        <span class="memval">[{hex16((hi << 8) | lo)}]</span>
                    {:else if line.instr.arg1 === "M" || line.instr.arg2 === "M"}
                        {@const hl = regsView.hl}
                        <span class="memval">HL={hex16(hl)}=[{hex8(memory.read_raw(hl))}]</span>
                    {:else if hasImm8(line.instr.cmd) && line.bytes[1] >= 32 && line.bytes[1] <= 126}
                        <span class="memval">'{String.fromCharCode(line.bytes[1])}'</span>
                    {/if}
                    {#if cyclesVary}
                        <span class="cycles">
                            <span class={condTaken ? "cycles-active" : "cycles-skip"}>{cyclesTaken}t</span>/<span
                                class={condTaken === false ? "cycles-active" : "cycles-skip"}>{cyclesSkip}t</span>
                        </span>
                    {:else}
                        <span class="cycles">{cyclesTaken}t</span>
                    {/if}
                </span>
                {#if line.source}<span class="src" title={line.source}>; {line.source}</span>{/if}
                {/if}
            </div>
        {/each}
    </div>
</div>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="disasm disasm-regs-data" onkeydown={isolateKeys} onkeyup={isolateKeys}>
    <div class="registers">
        {@render reg8("A", regsView.a, changes.a)}
        <span class="reg-binary">[{regsView.a.toString(2).padStart(8, "0")}]</span>
        <span class="flags">
            <span class="reg-label" class:changed={changes.f}>F</span>:{@render flag("S", regsView.sf, () => toggleFlag("sf"))}{@render flag("Z", regsView.zf, () => toggleFlag("zf"))}<span class="flag-unused" title={FLAG_INFO["0"]}>0</span>{@render flag("H", regsView.hf, () => toggleFlag("hf"))}<span class="flag-unused" title={FLAG_INFO["0"]}>0</span>{@render flag("P", regsView.pf, () => toggleFlag("pf"))}<span class="flag-unused" title={FLAG_INFO["1"]}>1</span>{@render flag("C", regsView.cf, () => toggleFlag("cf"))}
            <span class="reg-binary" title={flagByteTitle(regsView.fByte)}>[{hex8(regsView.fByte)}]</span>
            <span class="psw" title="PSW — пара A:F (A старший байт, F младший); её кладёт в стек PUSH PSW и снимает POP PSW"><span class="reg-label" class:changed={changes.psw}>PSW</span>:{hex16(regsView.psw)}</span>
            <span class="iff">{@render flag("I", regsView.iff, () => toggleFlag("iff"))}</span>
        </span>
        <br />
        {@render reg16("BC", regsView.bc, false, true, false, changes.bc)}
        {@render reg16("DE", regsView.de, false, true, false, changes.de)}
        {@render reg16("HL", regsView.hl, false, true, true, changes.hl)}
        <br />
        <span class="stack">
            {#each stackView.items as it, i}
                <span class="stack-pair" class:sp-marker={it.isSP}>
                    {#if i === 0}<!-- svelte-ignore a11y_click_events_have_key_events --><!-- svelte-ignore a11y_no_static_element_interactions --><span class="reg-name" class:changed={changes.sp} onclick={() => startRegEdit("SP", regsView.sp, 4)}>SP</span>:{/if}{#if i === 0 && editingReg === "SP"}<input
                            class="reg-edit reg-edit-16"
                            type="text"
                            maxlength="4"
                            bind:value={editingRegValue}
                            use:autofocus
                            onblur={() => commitRegEdit("SP")}
                            onkeydown={(e) => onRegInputKey(e, "SP")}
                        />{:else}<!-- svelte-ignore a11y_click_events_have_key_events --><!-- svelte-ignore a11y_no_static_element_interactions --><span class="reg-link" onclick={() => gotoData(it.addr)}>{hex16(it.addr)}</span>{/if}:<!-- svelte-ignore a11y_click_events_have_key_events --><!-- svelte-ignore a11y_no_static_element_interactions --><span class="reg-link" onclick={() => navigateCode(it.word)}>{hex16(it.word)}</span>
                </span>
            {/each}
        </span>
    </div>
    <hr />
    <div class="toolbar">
        <button type="button" onclick={() => dataShift(-1)}>«</button>
        <button type="button" onclick={() => dataShift(-1, true)}>‹</button>
        <input
            type="text"
            class="addr-input"
            class:error={dataInputError}
            bind:this={dataInput}
            value={dataAddr}
            title={dataInputError || "Адрес или выражение: 7600, HL, [cursor_addr], DE+10"}
            oninput={() => (dataInputError = "")}
            onkeydown={(e) => { if (e.key === "Enter") submitData(e.currentTarget.value); }}
        />
        <button type="button" onclick={() => submitData(dataInput?.value ?? "")} data-text="Перейти по адресу">▶</button>
        <button type="button" onclick={() => dataShift(1, true)}>›</button>
        <button type="button" onclick={() => dataShift(1)}>»</button>
    </div>
    <hr />
    <div class="data pane" bind:this={dataPane}>
        {#each dataView as line (line.addr)}
            {@const isFlash = dataFlashAddr !== null && dataFlashAddr >= line.addr && dataFlashAddr < line.addr + DATA_WIDTH}
            <div class="data-line" class:flash={isFlash} data-flash-key={isFlash ? dataFlashKey : 0}>
                <span class="addr">{hex16(line.addr)}</span>:
                {#each line.bytes as b, j}
                    {@const cellKey = `data-${line.addr + j}`}
                    {#if editingCell === cellKey}
                        <input
                            class="hex-edit"
                            type="text"
                            maxlength="2"
                            data-key={cellKey}
                            bind:value={editingValue}
                            use:autofocus
                            onblur={(e) => {
                                const k = (e.currentTarget as HTMLInputElement).dataset.key;
                                if (editingCell === k) commitEdit(line.addr + j);
                            }}
                            onkeydown={(e) => onHexInputKey(e, line.addr + j)}
                        />
                    {:else}
                        <!-- svelte-ignore a11y_click_events_have_key_events -->
                        <!-- svelte-ignore a11y_no_static_element_interactions -->
                        <span
                            class="hex-cell hex-cell-tinted"
                            class:flash-ok={editFlash?.key === cellKey && editFlash.ok}
                            class:flash-bad={editFlash?.key === cellKey && !editFlash.ok}
                            style="color: {byteColor(b)}"
                            onclick={() => startEdit("data", line.addr + j, b)}
                        >{hex8(b)}</span>
                    {/if}
                {/each}
                <span class="chars">&nbsp;{line.chars}</span>
            </div>
        {/each}
    </div>
</div>

{#if menu}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div class="context-menu" style="left: {menu.x}px; top: {menu.y}px" onclick={(e) => e.stopPropagation()}>
        <button type="button" onclick={() => { toggleBpAt(menu!.addr); closeMenu(); }}>
            {execBpAt(menu.addr) ? "Удалить точку останова" : "Поставить точку останова"} (F9)
        </button>
        <button type="button" onclick={() => { onrunToCursor?.(menu!.addr); closeMenu(); }}>Выполнить до сюда (Ctrl+F10)</button>
        <button type="button" onclick={() => { pushUndo(saveCpu()); cpu.pc = menu!.addr; revision++; closeMenu(); }}>Установить PC</button>
        <button type="button" onclick={() => { cursorAddr = menu!.addr; followCursor(); closeMenu(); }}>Перейти по операнду (Enter)</button>
        <button type="button" onclick={() => { startAssemble(menu!.addr); closeMenu(); }}>Ассемблировать здесь… (A)</button>
    </div>
{/if}

{#snippet reg8(name: string, value: number, changed = false)}
    <span class="reg-pair"><span class="reg-label" class:changed>{name}</span>:{#if editingReg === name}
        <input
            class="reg-edit reg-edit-8"
            type="text"
            maxlength="2"
            bind:value={editingRegValue}
            use:autofocus
            onblur={() => commitRegEdit(name)}
            onkeydown={(e) => onRegInputKey(e, name)}
        />
    {:else}
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <span class="reg-value reg-value-8" onclick={() => startRegEdit(name, value, 2)}>{hex8(value)}</span>
    {/if}</span>
{/snippet}

{#snippet reg16(name: string, value: number, highlight = false, showPeek = false, showPeek16 = false, changed = false)}
    <span class="reg-pair">
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <span
            class="reg-name"
            class:changed
            onclick={() => {
                if (name === "PC") navigateCode(value);
                else gotoDataCentered(value);
            }}
        >{name}</span>:{#if editingReg === name}
        <input
            class="reg-edit reg-edit-16"
            type="text"
            maxlength="4"
            bind:value={editingRegValue}
            use:autofocus
            onblur={() => commitRegEdit(name)}
            onkeydown={(e) => onRegInputKey(e, name)}
        />
    {:else}
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <span class="reg-value reg-value-16" class:highlight onclick={() => startRegEdit(name, value, 4)}>{hex16(value)}</span>
    {/if}{#if showPeek} <span class="reg-peek">[{hex8(memory.read_raw(value & 0xffff))}]</span>{/if}{#if showPeek16}<span class="reg-peek">[{hex16((memory.read_raw(wrap((value & 0xffff) + 1)) << 8) | memory.read_raw(value & 0xffff))}]</span>{/if}</span>
{/snippet}

{#snippet symbolRef(hexText: string | undefined)}
    {@const sym = symbolAt(hexText)}
    {#if sym}<span class="sym-ref" title={sym.comment ?? ""}>&nbsp;{sym.name}</span>{/if}
{/snippet}

{#snippet flag(ch: string, bit: number, toggle: () => void)}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <span
        class="flag-bit"
        class:flag-set={bit}
        class:flag-unset={!bit}
        title={`${FLAG_INFO[ch]}\nСейчас ${bit} (${bit ? "заглавная" : "строчная"} буква). Клик — переключить.`}
        onclick={toggle}>{bit ? ch : ch.toLowerCase()}</span
    >
{/snippet}

<style>
    .disasm {
        width: fit-content;
        height: 100%;
        overflow: hidden;
        background-color: #000000;
        color: #ffffff;
        font-family: monospace;
        font-size: x-small;
        display: flex;
        flex-direction: column;
        min-height: 0;
        border-left: 1px solid #333;
    }
    /* Fixed width up to the end of the comment column, whatever the
       code on screen; longer lines (source text, long hints) scroll. */
    .disasm-code {
        grid-row: 1 / 4;
        grid-column: 3;
        padding-right: 12px;
        width: calc(73ch + 12px);
        max-width: 100%;
        box-sizing: border-box;
        min-width: 0;
    }
    .disasm-regs-data {
        grid-row: 3;
        grid-column: 2;
        border-top: 1px solid #333;
    }
    .pane {
        flex: 1 1 0;
        min-height: 0;
        overflow: hidden;
    }
    .code.pane {
        overflow-x: auto;
    }
    .code.pane .code-line,
    .code.pane .label-line {
        width: max-content;
        min-width: 100%;
        box-sizing: border-box;
    }
    .registers {
        padding: 2px 4px;
        color: #ccc;
        white-space: nowrap;
    }
    .reg-pair {
        margin-right: 6px;
    }
    .reg-name {
        cursor: pointer;
    }
    .reg-name:hover {
        text-decoration: underline;
    }
    .reg-label.changed,
    .reg-name.changed {
        color: #f55;
    }
    .reg-value,
    .reg-edit {
        display: inline-block;
        box-sizing: border-box;
        padding: 0 1px;
        font-family: monospace;
        text-align: left;
        vertical-align: baseline;
        line-height: 1;
        border: 1px solid transparent;
    }
    .reg-value-8,
    .reg-edit-8 {
        width: calc(2ch + 4px);
    }
    .reg-value-16,
    .reg-edit-16 {
        width: calc(4ch + 4px);
    }
    .reg-value {
        color: lightblue;
        cursor: text;
    }
    .reg-value.highlight {
        color: #ffcc00;
    }
    .reg-value:hover {
        background-color: #222;
    }
    .reg-edit {
        background-color: #222;
        color: white;
        border-color: #4a9;
        outline: none;
    }
    .flags {
        margin-right: 8px;
    }
    .flag-bit {
        cursor: pointer;
        padding: 0 1px;
    }
    .flag-bit:hover {
        background-color: #222;
    }
    :global(.flag-set) {
        color: #ffcc00;
    }
    :global(.flag-unset) {
        color: #666;
    }
    :global(.flag-unused) {
        color: #888;
        padding: 0 1px;
    }
    .iff {
        margin-left: 6px;
    }
    .stack-pair {
        margin-right: 6px;
    }
    .reg-link {
        color: lightblue;
        cursor: pointer;
    }
    .reg-link:hover {
        text-decoration: underline;
    }
    .sp-marker .reg-link {
        color: #ffcc00;
    }
    .toolbar {
        padding: 2px 4px;
        display: flex;
        align-items: center;
        gap: 2px;
        white-space: nowrap;
    }
    .toolbar button {
        font-family: monospace;
        font-size: 1.1em;
        width: 1.4em;
        padding: 0;
    }
    .toolbar input.addr-input {
        width: calc(9ch + 4px);
    }
    .toolbar input.addr-input.error {
        outline: 1px solid #f55;
        background-color: #422;
        color: #fff;
    }
    .toolbar button:disabled {
        opacity: 0.35;
    }
    .toolbar .sym-button.loaded {
        color: #fc6;
    }
    .asm-edit {
        font-family: monospace;
        font-size: inherit;
        width: 24ch;
        background-color: #222;
        color: #fff;
        border: 1px solid #4a9;
        padding: 0 2px;
        outline: none;
    }
    .asm-edit.error {
        border-color: #f55;
    }
    .asm-error {
        color: #f77;
        margin-left: 6px;
    }
    .label-line {
        color: #fc6;
        white-space: nowrap;
        padding: 0 2px;
        max-width: 56ch;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .label-comment {
        color: #777;
    }
    .sym-ref {
        color: #fc6;
    }
    .src {
        display: inline-block;
        max-width: 26ch;
        overflow: hidden;
        text-overflow: ellipsis;
        vertical-align: bottom;
        color: #7a7;
        margin-left: 6px;
    }
    .toolbar input {
        box-sizing: border-box;
        padding: 2px;
        margin: 0;
        border: none;
        font-family: monospace;
    }
    hr {
        margin: 2px 0;
    }
    .code, .data {
        padding: 2px 4px;
    }
    .toolbar, .registers, hr {
        flex: 0 0 auto;
    }
    .code-line, .data-line {
        white-space: nowrap;
        cursor: default;
        padding: 0 2px;
    }
    @keyframes row-flash {
        from { background-color: #ffcc00; color: #000; }
        to { background-color: transparent; color: inherit; }
    }
    .data-line.flash,
    .code-line.flash {
        animation: row-flash 1.4s ease-out forwards;
    }
    .code-line.pc {
        background-color: #333;
    }
    .code-line.cursor {
        outline: 1px dashed #4a9;
        outline-offset: -1px;
    }
    .code-line.pc.cursor {
        background-color: #444;
    }
    .addr {
        cursor: pointer;
        padding: 0 1px;
    }
    .addr.bp {
        background-color: #c33;
        color: white;
        border-radius: 6px;
    }
    .addr:hover {
        outline: 1px solid #666;
    }
    .hex-cell,
    .hex-edit {
        display: inline-block;
        box-sizing: border-box;
        width: calc(2ch + 4px);
        padding: 0 1px;
        font-family: monospace;
        text-align: left;
        vertical-align: baseline;
        line-height: 1;
        border: 1px solid transparent;
    }
    .hex-cell {
        cursor: text;
    }
    .hex-cell:hover {
        background-color: #222;
    }
    .hex-cell.empty {
        cursor: default;
    }
    .hex-cell.flash-ok {
        background-color: #2a5;
    }
    .hex-cell.flash-bad {
        background-color: #a23;
    }
    .hex-edit {
        background-color: #222;
        color: white;
        border-color: #4a9;
        outline: none;
    }
    .chars {
        color: #aaa;
        white-space: pre;
        /* " xyz ": some byte glyphs are not exactly 1ch wide. */
        display: inline-block;
        width: 5ch;
        overflow: hidden;
        vertical-align: bottom;
    }
    .cmd {
        color: white;
        margin-left: 6px;
        display: inline-block;
        min-width: 5ch;
    }
    .cmd.bad {
        color: red;
    }
    .cmd.cmd-control { color: #ffcc66; }
    .cmd.cmd-move    { color: #88c0d0; }
    .cmd.cmd-arith   { color: #c0d080; }
    .cmd.cmd-logic   { color: #d8a0d8; }
    .cmd.cmd-stack   { color: #b0c0e8; }
    .cmd.cmd-io      { color: #ff9080; }
    .cmd.cmd-cpu     { color: #888; }
    .hex-cell-tinted:hover {
        background-color: #222;
    }
    .arg-code {
        color: lightgreen;
        cursor: pointer;
    }
    .arg-data {
        color: lightblue;
        cursor: pointer;
    }
    .arg-code:hover, .arg-data:hover {
        text-decoration: underline;
    }
    /* Fixed column widths, so the hint and source columns line up on
       every line; a longer operand only pushes its own line, and the
       code pane scrolls sideways. 24ch fits "D, FFFF" or "FFFF" plus a
       Monitor name; 17ch fits "[FFFF] ↓ 11t/5t". */
    .args {
        display: inline-block;
        min-width: 24ch;
    }
    .hint {
        display: inline-block;
        min-width: 17ch;
        margin-left: 6px;
    }
    .hint::before {
        content: "; ";
        color: #777;
    }
    .cond-take {
        color: #6c6;
    }
    .cond-skip {
        color: #555;
    }
    .memval {
        color: #88c0d0;
    }
    .reg-peek {
        color: #88c0d0;
    }
    .reg-binary {
        color: #88c0d0;
        margin-right: 6px;
    }
    .psw {
        color: #ccc;
        margin-right: 6px;
    }
    .cycles {
        color: #888;
    }
    .cycles-active {
        color: #ccc;
    }
    .cycles-skip {
        color: #555;
    }
    .names-toggle {
        margin-left: 6px;
        font-family: monospace;
        color: #ccc;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        cursor: pointer;
        user-select: none;
    }
    .toolbar .names-toggle input {
        margin: 0;
        padding: 0;
        cursor: pointer;
    }
    .pc-jump {
        margin-left: 6px;
        font-family: monospace;
        color: #ccc;
    }
    .context-menu {
        position: fixed;
        background-color: #222;
        border: 1px solid #444;
        border-radius: 4px;
        padding: 4px;
        z-index: 5000;
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-family: monospace;
    }
    .context-menu button {
        all: unset;
        padding: 4px 8px;
        color: white;
        cursor: pointer;
        text-align: left;
        font-size: small;
    }
    .context-menu button:hover {
        background-color: #444;
    }
</style>
