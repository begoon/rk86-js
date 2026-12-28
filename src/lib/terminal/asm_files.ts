import { readFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";

import { AsmError, type AsmOptions } from "asm8080";

// Assembler options for a source file on disk: `include` paths are resolved
// relative to the file that includes them, as the asm8080 command does.
export function asm_file_options(file: string): AsmOptions {
    return {
        file: resolve(file),
        readInclude(path, fromFile) {
            const resolvedFile = resolve(dirname(fromFile ?? file), path);
            return { source: readFileSync(resolvedFile, "utf-8"), resolvedFile };
        },
    };
}

// "file:line: message" for a source error, naming the included file when the
// error is there; "file: message" for anything else.
export function asm_error_text(file: string, e: unknown): string {
    if (!(e instanceof AsmError)) return `${file}: ${(e as Error).message}`;
    const where = e.file && e.file !== resolve(file) ? relative(process.cwd(), e.file) : file;
    return `${where}:${e.line}: ${e.message}`;
}
