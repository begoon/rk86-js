import type { Cpu, Encoding } from "./decode";

export interface DataRegion { start: number; end: number }

export interface Entry {
    id: string;
    name: string;
    bytes: Uint8Array;
    offset: number;
    base: number;
    encoding: Encoding;
    cpu: Cpu;
    mode: "Hex" | "Disassembly" | "Asm";
    regions: DataRegion[];
}

export function uniqueName(name: string, entries: Entry[]) {
    const dot = name.lastIndexOf(".");
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const ext = name.slice(stem.length);
    let candidate = name;
    for (let n = 1; entries.some(e => e.name === candidate); n++)
        candidate = stem + "_" + n + ext;
    return candidate;
}

export function rkHeader(bytes: Uint8Array) {
    const i = bytes[0] === 0xe6 ? 1 : 0;
    const offset = i + 4;
    if (bytes.length < offset) return;
    const base = bytes[i] * 256 + bytes[i + 1];
    const end = bytes[i + 2] * 256 + bytes[i + 3];
    if (end >= base && end - base + 1 <= bytes.length - offset) return { offset, base };
}

export function sample(): Entry {
    return { id: "sample", name: "Sample", offset: 0, base: 0, cpu: "8080", encoding: "ASCII", mode: "Hex", regions: [],
        bytes: Uint8Array.from([0x21,9,0,0xcd,0x18,0xf8,0xc3,0x6c,0xf8,0x1f,0x72,0x61,0x64,0x69,0x6f,0x2d,0x61,0x64,0x69,0x6f,0x2d,13,10,7,0]) };
}

// Original sample shipped without the RK letter Р after the control byte 1F.
const originalSampleBase64 = "IQkAzRj4w2z4H2FkaW8tYWRpby0NCgcA";

const key = "rk86.hexview.v1";
export function save(entries: Entry[], active: string) {
    localStorage.setItem(key, JSON.stringify({active, entries: entries.map(entry => {
        let binary = "";
        for (const byte of entry.bytes) binary += String.fromCharCode(byte);
        return {...entry, bytes: btoa(binary)};
    })}));
}

export function restore(): { entries: Entry[]; active: string } | undefined {
    const value = localStorage.getItem(key);
    if (!value) return;
    const library = JSON.parse(value);
    const entries = library.entries.map((entry: Omit<Entry, "bytes" | "cpu" | "mode"> & { bytes: string; cpu: Cpu | "i8080"; mode?: Entry["mode"] }): Entry => ({
        ...entry, regions: entry.regions ?? [], cpu: entry.cpu === "i8080" ? "8080" : entry.cpu,
        mode: entry.mode === "Disassembly" || entry.mode === "Asm" ? entry.mode : "Hex",
        bytes: entry.id === "sample" && entry.bytes === originalSampleBase64
            ? sample().bytes
            : Uint8Array.from(atob(entry.bytes), c => c.charCodeAt(0))
    }));
    return { entries, active: library.active };
}
