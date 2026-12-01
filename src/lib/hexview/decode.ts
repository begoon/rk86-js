import intel from "./8080.json";
import motorola from "./6800.json";
import mos from "./6502.json";
import zilog from "./z80.json";

export type Cpu = "8080" | "Z80" | "6502" | "6800";
export type Encoding = "ASCII" | "RK";
type Table = Record<string, string>;
export const hex = (value: number, width = 2) => value.toString(16).toUpperCase().padStart(width, "0");
const tables = { "8080": intel, "6502": mos, "6800": motorola };
const signed = (value: number) => value < 128 ? value : value - 256;

export function character(value: number, encoding: Encoding) {
    if (encoding === "RK" && value >= 96 && value <= 127)
        return "ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧЪ"[value - 96];
    return value >= 32 && value < 127 ? String.fromCharCode(value) : ".";
}

export interface Token { text: string; target?: number; operandBytes?: number }
export function decode(cpu: Cpu, bytes: Uint8Array, start: number, address: number, end = bytes.length, dataStart?: number) {
    let cursor = start;
    const lookup = (table: Table) => table[hex(bytes[cursor++] ?? 0).toLowerCase()];
    const fallback = () => ({ length: 1, tokens: [{ text: "DB " + hex(bytes[start]) }] as Token[] });
    let template: string | undefined;
    let index = "";
    let displacement: number | undefined;
    if (cpu === "Z80") {
        const prefix = bytes[cursor];
        if (prefix === 0xdd || prefix === 0xfd) {
            index = prefix === 0xdd ? "IX" : "IY";
            cursor++;
        }
        if (bytes[cursor] === 0xcb) {
            cursor++;
            if (index) displacement = bytes[cursor++];
            template = lookup(index ? zilog.indexCB : zilog.cb);
        } else if (bytes[cursor] === 0xed) {
            cursor++;
            template = lookup(zilog.ed);
        } else {
            const key = hex(bytes[cursor++] ?? 0).toLowerCase();
            template = (index && (zilog.index as Table)[key]) || (zilog.base as Table)[key];
        }
    } else {
        template = lookup(tables[cpu]);
    }
    if (!template) return fallback();
    const tokens: Token[] = [];
    for (const part of template.split(/(\{\w+\})/).filter(Boolean)) {
        if (part === "{index}") tokens.push({ text: index });
        else if (part === "{word}" || part === "{wordBE}") {
            const first = bytes[cursor++];
            const second = bytes[cursor++];
            const target = part === "{wordBE}" ? (first << 8) | second : first | (second << 8);
            tokens.push({ text: hex(target, 4), target, operandBytes: 2 });
        } else if (part === "{rel}") {
            const delta = signed(bytes[cursor++]);
            const target = (address + cursor - start + delta) & 0xffff;
            tokens.push({ text: hex(target, 4), target });
        } else if (part === "{disp}") {
            const delta = signed(displacement ?? bytes[cursor++]);
            tokens.push({ text: (delta < 0 ? "-" : "+") + hex(Math.abs(delta)) });
        } else if (part === "{byte}") tokens.push({ text: hex(bytes[cursor++] ?? 0), operandBytes: 1 });
        else tokens.push({ text: part });
    }
    if (dataStart !== undefined && dataStart <= end && cursor > dataStart) {
        const values = Array.from(bytes.subarray(start, dataStart), byte => hex(byte));
        return { length: values.length, tokens: [{text: "DB " + values.join(", ")}] as Token[] };
    }
    return cursor <= end ? { length: cursor - start, tokens } : fallback();
}
