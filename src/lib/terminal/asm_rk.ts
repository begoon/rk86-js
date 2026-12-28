import { asm, wrapRk86File, type AsmOptions } from "asm8080";

export interface AssembledRk {
    // The .rk tape image: big-endian start and end, the bytes, then E6 and
    // the big-endian checksum.
    rk: Uint8Array;
    start: number;
    end: number;
    // Where the first section of the source begins, the address the local
    // terminal starts from. The browser starts from `start` instead.
    entry: number;
}

// Assembles i8080 source into an .rk tape image, the format the browser
// emulator loads. The image covers the lowest to the highest assembled
// address, with gaps between sections filled with zeros. The emulator runs
// an .rk file from its start address, so the code must begin at the lowest
// address. Throws AsmError for source errors.
export function asm_to_rk(source: string, options?: AsmOptions): AssembledRk {
    const sections = asm(source, options).filter((s) => s.data.length > 0);
    if (sections.length === 0) throw new Error("ассемблер не вернул ни одного байта");
    const sorted = [...sections].sort((a, b) => a.start - b.start);
    for (let i = 1; i < sorted.length; i++) {
        const [a, b] = [sorted[i - 1], sorted[i]];
        if (b.start <= a.end) {
            const hex = (n: number) => n.toString(16).toUpperCase().padStart(4, "0");
            throw new Error(`секции перекрываются: ${hex(a.start)}-${hex(a.end)} и ${hex(b.start)}-${hex(b.end)}`);
        }
    }
    const start = sorted[0].start;
    const end = Math.max(...sorted.map((s) => s.end));
    const payload = new Uint8Array(end - start + 1);
    for (const s of sorted) payload.set(s.data, s.start - start);
    return { rk: wrapRk86File(payload, start, end, "rk"), start, end, entry: sections[0].start };
}
