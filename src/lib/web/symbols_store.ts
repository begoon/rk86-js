// Keeps the debugger's loaded symbol file across reloads (localStorage
// `rk86:debugger:symbols`: {file, text}). Files above MAX_TEXT are kept for
// the session only.

const KEY = "rk86:debugger:symbols";
const MAX_TEXT = 512 * 1024;

export function loadSymbolFile(): { file: string; text: string } | null {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as { file?: unknown; text?: unknown };
        if (typeof parsed.file !== "string" || typeof parsed.text !== "string") return null;
        return { file: parsed.file, text: parsed.text };
    } catch {
        return null;
    }
}

export function saveSymbolFile(file: string | null, text = ""): void {
    try {
        if (file === null || text.length > MAX_TEXT) localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, JSON.stringify({ file, text }));
    } catch {
        // Storage full or unavailable — the symbols stay for this session.
    }
}
