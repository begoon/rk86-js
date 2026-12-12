// Memory search and the "cheat finder" for the debugger.

import { asm } from "asm8080";
import { rk86char } from "./rk86_charmap.js";

// A pattern byte: a value, or null for "any byte" (??).
export type Pattern = (number | null)[];

// RK86 character → byte. Latin letters are taken case-insensitively (the
// RK86 has upper case only), Cyrillic by the charmap (0x60-0x7F).
const charToByte = new Map<string, number>();
for (let b = 0x7f; b >= 0x20; b--) charToByte.set(rk86char(b), b);
for (let b = 0x41; b <= 0x5a; b++) charToByte.set(String.fromCharCode(b + 0x20), b);
for (const [ch, b] of [...charToByte]) {
    const lower = ch.toLowerCase();
    if (b >= 0x60 && !charToByte.has(lower)) charToByte.set(lower, b);
}
charToByte.set("ё", charToByte.get("Е") ?? 0x65);
charToByte.set("Ё", charToByte.get("Е") ?? 0x65);

// Parses a search pattern:
//   3E 05 CD ?? F8      hex bytes, ?? = any byte
//   "HELLO"  'ПРИВЕТ'   text in the RK86 character set
// Parts can be mixed: `"SCORE" 00 ??`. Throws on bad input.
export function parsePattern(text: string): Pattern {
    const out: Pattern = [];
    const re = /\s*(?:"([^"]*)"|'([^']*)'|(\?\?)|([0-9A-Fa-f]{1,2})(?![0-9A-Fa-f])|(\S+))/gy;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) && m[0].length) {
        const quoted = m[1] ?? m[2];
        if (quoted !== undefined) {
            for (const ch of quoted) {
                const b = charToByte.get(ch);
                if (b === undefined) throw new Error(`символ «${ch}» не из набора РК86`);
                out.push(b);
            }
        } else if (m[3]) out.push(null);
        else if (m[4]) out.push(parseInt(m[4], 16));
        else if (m[5]) {
            // A long run of hex digits without spaces: split into bytes.
            if (/^([0-9A-Fa-f]{2})+$/.test(m[5])) {
                for (let i = 0; i < m[5].length; i += 2) out.push(parseInt(m[5].slice(i, i + 2), 16));
            } else throw new Error(`непонятно: ${m[5]}`);
        }
    }
    if (out.length === 0) throw new Error("пустой образец");
    return out;
}

// Addresses in [start, end] where the pattern matches (wrapping reads).
export function searchMemory(
    readByte: (address: number) => number,
    pattern: Pattern,
    start = 0,
    end = 0xffff,
    limit = 256,
): number[] {
    const found: number[] = [];
    for (let a = start; a <= end && found.length < limit; a++) {
        let ok = true;
        for (let i = 0; i < pattern.length; i++) {
            const p = pattern[i];
            if (p !== null && readByte((a + i) & 0xffff) !== p) {
                ok = false;
                break;
            }
        }
        if (ok) found.push(a);
    }
    return found;
}

export type CheatFilter = "equal" | "changed" | "unchanged" | "increased" | "decreased";

// Finds where a game keeps a value: take a snapshot, play, then keep only
// the addresses whose byte changed / stayed / grew / shrank / equals N, and
// repeat until a few candidates are left.
export class CheatFinder {
    // Candidate addresses and their byte at the last step.
    candidates: Map<number, number> | null = null;
    steps = 0;

    start(readByte: (address: number) => number, from: number, to: number): number {
        this.candidates = new Map();
        for (let a = from; a <= to; a++) this.candidates.set(a, readByte(a));
        this.steps = 0;
        return this.candidates.size;
    }

    filter(readByte: (address: number) => number, kind: CheatFilter, value = 0): number {
        if (!this.candidates) return 0;
        const next = new Map<number, number>();
        for (const [a, old] of this.candidates) {
            const now = readByte(a);
            const keep =
                kind === "equal"
                    ? now === (value & 0xff)
                    : kind === "changed"
                      ? now !== old
                      : kind === "unchanged"
                        ? now === old
                        : kind === "increased"
                          ? now > old
                          : now < old;
            if (keep) next.set(a, now);
        }
        this.candidates = next;
        this.steps++;
        return next.size;
    }

    reset(): void {
        this.candidates = null;
        this.steps = 0;
    }
}

// Assembles one or more instructions (separated by `;` or new lines) at
// `address` with asm8080. Throws AsmError / Error with a message.
export function assembleAt(address: number, text: string): number[] {
    const lines = text
        .split(/[;\n]/)
        .map((l) => l.trim())
        .filter(Boolean);
    if (lines.length === 0) throw new Error("пустая команда");
    const sections = asm([` org ${address.toString(16)}h`, ...lines.map((l) => ` ${l}`)].join("\n"));
    const bytes = sections.flatMap((s) => s.data);
    if (bytes.length === 0) throw new Error("нет кода");
    return bytes;
}
