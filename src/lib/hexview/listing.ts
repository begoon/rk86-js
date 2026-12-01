import monitor8080 from "./8080-monitor.json";
import { character, decode, hex, type Cpu, type Token } from "./decode";
import type { DataRegion, Entry } from "./library";

interface CodeRow {
    pos: number;
    length: number;
    tokens: Token[];
    region?: DataRegion;
}

function asmHex(value: string) {
    return (/^[A-F]/.test(value) ? "0" : "") + value + "h";
}

function dataTokens(bytes: Uint8Array, asm8080: boolean): Token[] {
    return [{text: "DB " + Array.from(bytes, byte => asm8080 ? asmHex(hex(byte)) : hex(byte)).join(", ")}];
}

function asmInstructionTokens(bytes: Uint8Array, pos: number, instruction: {length: number; tokens: Token[]}, annotateAlias = false): Token[] {
    const mnemonic = instruction.tokens[0].text;
    const alias = mnemonic.includes("?");
    const formatOperands = () => instruction.tokens.map(token => token.operandBytes
        ? {...token, text: asmHex(token.text)} : token);
    if (!alias && !mnemonic.startsWith("DB ")) return formatOperands();

    // An undocumented alias has no mnemonic that assembles to the same opcode.
    const data = dataTokens(bytes.subarray(pos, pos + instruction.length), true);
    return alias && annotateAlias ? [...data, {text: "  ; "}, ...formatOperands()] : data;
}

export function codeRows(file: Entry, end: number, boundary: number, selectionStart?: number | null): CodeRow[] {
    const rows: CodeRow[] = [];
    const bytesPerDataRow = file.mode === "Asm" ? 8 : 16;
    const asm8080 = file.mode === "Asm" && file.cpu === "8080";
    if (asm8080) {
        rows.push({pos: file.offset, length: 0, tokens: [{text: "ORG " + asmHex(hex(file.base, 4))}]});
    }
    let regionIndex = 0;
    for (let pos = file.offset; pos < end;) {
        while (file.regions[regionIndex]?.end < pos) regionIndex++;
        const region = file.regions[regionIndex];
        let row: CodeRow;
        if (region && region.start <= pos) {
            if (file.mode === "Asm" && pos === Math.max(file.offset, region.start)) {
                const address = hex(file.base + pos - file.offset, 4);
                rows.push({pos, length: 0, tokens: [{text: (asm8080 ? "data_" : "") + address + ":"}]});
            }
            const length = Math.min(bytesPerDataRow, region.end + 1 - pos, end - pos);
            const tokens = file.mode === "Asm" ? dataTokens(file.bytes.subarray(pos, pos + length), asm8080) : [];
            row = {pos, length, region, tokens};
        } else {
            // A jump into an operand starts a new instruction at that byte.
            let stop = pos < boundary ? boundary : end;
            if (selectionStart != null && pos < selectionStart) stop = Math.min(stop, selectionStart);
            row = {pos, ...decode(file.cpu, file.bytes, pos, file.base + pos - file.offset, stop, region?.start)};
            if (asm8080) row.tokens = asmInstructionTokens(file.bytes, pos, row, true);
        }
        rows.push(row);
        pos += row.length;
    }
    return rows;
}

export function assemblySource(file: Entry, end: number, rows: CodeRow[]) {
    return rows.map(({tokens}) => {
        const assembly = tokens.map(token => token.text).join("");
        const preview = operandPreview(file, end, tokens).text;
        return (preview ? assembly.padEnd(16) + "  " + preview : assembly) + "\n";
    }).join("");
}

const branchMnemonic = /^(?:JMP|JSR|JP|JNZ|JZ|JNC|JC|JPO|JPE|JM|CALL|CNZ|CZ|CNC|CC|CPO|CPE|CP|CM)\?? /;

// Radio-86RK monitor entry points from https://rk86.ru/monitor/
const branchComments: Partial<Record<Cpu, Record<string, {comment: string; anchor: string}>>> = { "8080": monitor8080 };

export function operandPreview(file: Entry, end: number, tokens: Token[]): {text: string; kind?: "data" | "code" | "system"; href?: string} {
    const target = tokens.find(token => token.operandBytes === 2)?.target;
    if (target === undefined) return {text: ""};
    const isBranch = tokens.some(token => branchMnemonic.test(token.text));
    const comment = isBranch && branchComments[file.cpu]?.[hex(target, 4)];
    if (comment) return {kind: "system", text: "; " + comment.comment, href: "https://rk86.ru/monitor/#" + comment.anchor};

    let pos = file.offset + target - file.base;
    if (pos < file.offset || pos >= end) return {text: ""};

    if (isBranch) {
        const instructions: string[] = [];
        const asm8080 = file.mode === "Asm" && file.cpu === "8080";
        while (instructions.length < 6 && pos < end) {
            const instruction = decode(file.cpu, file.bytes, pos, file.base + pos - file.offset, end);
            const tokens = asm8080 ? asmInstructionTokens(file.bytes, pos, instruction) : instruction.tokens;
            instructions.push(tokens.map(token => token.text).join(""));
            pos += instruction.length;
        }
        return {kind: "code", text: "; " + instructions.join(", ")};
    }
    const bytes = file.bytes.subarray(pos, Math.min(pos + 16, end));
    return {kind: "data", text: "; " + Array.from(bytes, byte => hex(byte)).join(" ") + " - " +
        Array.from(bytes, byte => character(byte, file.encoding)).join("")};
}
