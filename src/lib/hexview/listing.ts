import { decode, type Token } from "./decode";
import type { DataRegion, Entry } from "./library";

interface CodeRow {
    pos: number;
    length: number;
    tokens: Token[];
    region?: DataRegion;
}

export function codeRows(file: Entry, end: number, boundary: number, selectionStart?: number | null): CodeRow[] {
    const rows: CodeRow[] = [];
    let regionIndex = 0;
    for (let pos = file.offset; pos < end;) {
        while (file.regions[regionIndex]?.end < pos) regionIndex++;
        const region = file.regions[regionIndex];
        let row: CodeRow;
        if (region && region.start <= pos) {
            const length = Math.min(16, region.end + 1 - pos, end - pos);
            row = {pos, length, region, tokens: []};
        } else {
            // A jump into an operand starts a new instruction at that byte.
            let stop = pos < boundary ? boundary : end;
            if (selectionStart != null && pos < selectionStart) stop = Math.min(stop, selectionStart);
            row = {pos, ...decode(file.cpu, file.bytes, pos, file.base + pos - file.offset, stop, region?.start)};
        }
        rows.push(row);
        pos += row.length;
    }
    return rows;
}
