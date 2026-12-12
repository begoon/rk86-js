// Keeps the debugger's loaded symbol file across reloads, per program
// (localStorage `rk86:debugger:symbols[:<program>]`: {file, text}). Files
// above MAX_TEXT are kept for the session only.

const KEY = "rk86:debugger:symbols";
const MAX_TEXT = 512 * 1024;

const key = (program: string) => (program ? `${KEY}:${program}` : KEY);

export function loadSymbolFile(program = ""): { file: string; text: string } | null {
    try {
        const raw = localStorage.getItem(key(program));
        if (!raw) return null;
        const parsed = JSON.parse(raw) as { file?: unknown; text?: unknown };
        if (typeof parsed.file !== "string" || typeof parsed.text !== "string") return null;
        return { file: parsed.file, text: parsed.text };
    } catch {
        return null;
    }
}

export function saveSymbolFile(program: string, file: string | null, text = ""): void {
    try {
        if (file === null || text.length > MAX_TEXT) localStorage.removeItem(key(program));
        else localStorage.setItem(key(program), JSON.stringify({ file, text }));
    } catch {
        // Storage full or unavailable — the symbols stay for this session.
    }
}
