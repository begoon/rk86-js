import { describe, expect, test } from "bun:test";
import { deflateSync } from "node:zlib";
import { emu80Rows, trimScreen } from "../tools/emu80_compare.js";
import { decodePng, encodePng } from "../tools/screens/png.js";

describe("emu80_compare", () => {
    test("trims blank rows and the common indent, as Emu80 does", () => {
        expect(trimScreen(["", "   ab  ", "", "  c", "   "])).toEqual([" ab", "", "c"]);
        expect(trimScreen(["  ", ""])).toEqual([]);
    });

    test("translates Emu80's symbols to ours", () => {
        expect(emu80Rows("★↣↓┃━↢✿¤\n")).toEqual(["✿▶▼│─◀⌐$"]);
    });
});

describe("decodePng", () => {
    // Every row filter, in an RGBA image as Emu80 writes it.
    test("undoes the row filters", () => {
        const width = 3;
        const pixels = Array.from({ length: 5 * width * 4 }, (_, i) => (i % 4 === 3 ? 255 : (i * 37) % 251));
        const at = (x: number, y: number) => (x < 0 || y < 0 ? 0 : pixels[y * width * 4 + x]);
        const raw: number[] = [];
        for (let y = 0; y < 5; y++) {
            raw.push(y);
            for (let x = 0; x < width * 4; x++) {
                const [a, b, c] = [at(x - 4, y), at(x, y - 1), x < 4 ? 0 : at(x - 4, y - 1)];
                const p = a + b - c;
                const paeth = [a, b, c].reduce((best, v) => (Math.abs(p - v) < Math.abs(p - best) ? v : best));
                raw.push((at(x, y) - [0, a, b, (a + b) >> 1, paeth][y]) & 0xff);
            }
        }
        // encodePng's container with the header and the data replaced.
        const chunk = (type: string, data: Uint8Array) => {
            const size = Buffer.alloc(4);
            size.writeUInt32BE(data.length);
            return Buffer.concat([size, Buffer.from(type, "latin1"), data, Buffer.alloc(4)]);
        };
        const header = Buffer.from([0, 0, 0, width, 0, 0, 0, 5, 8, 6, 0, 0, 0]);
        const png = Buffer.concat([
            encodePng({ width: 1, height: 1, data: new Uint8Array(4) }).subarray(0, 8),
            chunk("IHDR", header),
            chunk("IDAT", deflateSync(Uint8Array.from(raw))),
            chunk("IEND", new Uint8Array(0)),
        ]);
        expect([...decodePng(new Uint8Array(png)).data]).toEqual(pixels);
    });
});
