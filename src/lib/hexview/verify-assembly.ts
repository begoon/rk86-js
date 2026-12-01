import { asm, AsmError } from "asm8080";
import { hex } from "./decode";

export function verifyAssembly(source: string, base: number, expected: Uint8Array): string {
    try {
        const sections = asm(source);
        if (sections.length !== (expected.length ? 1 : 0) ||
            (sections.length && sections[0].start !== base)) {
            return "asm8 output does not match the mapped address range.";
        }
        const data = sections[0]?.data ?? [];
        if (data.length !== expected.length) {
            return `asm8 produced ${data.length} bytes. Expected ${expected.length}.`;
        }
        const mismatch = expected.findIndex((byte, index) => byte !== data[index]);
        if (mismatch !== -1) {
            return `asm8 mismatch at ${hex(base + mismatch, 4)}: expected ${hex(expected[mismatch])}, got ${hex(data[mismatch])}.`;
        }
        return `assembles with asm8 to a byte-for-byte match (${data.length.toLocaleString()} bytes)`;
    } catch (error) {
        return error instanceof AsmError
            ? `asm8 error on line ${error.line}: ${error.message}`
            : "Could not assemble the source with asm8.";
    }
}
