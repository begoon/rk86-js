// Deterministic PNG encoder and a small decoder for the files it writes.
// No timestamps or other ancillary chunks: the same pixels always give
// the same bytes, so golden PNGs can be compared byte for byte.
//
// Frames use few colours, so they are written as 8-bit palette images
// (colour type 3, palette in order of first appearance); more than 256
// colours fall back to 8-bit RGB (colour type 2). Rows use filter 0.

import { deflateSync, inflateSync } from "node:zlib";

const SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        table[n] = c >>> 0;
    }
    return table;
})();

function crc32(bytes: Uint8Array): number {
    let c = 0xffffffff;
    for (const byte of bytes) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Uint8Array): Uint8Array {
    const out = new Uint8Array(12 + data.length);
    const view = new DataView(out.buffer);
    view.setUint32(0, data.length);
    for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
    out.set(data, 8);
    view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
    return out;
}

function concat(parts: Uint8Array[]): Uint8Array {
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let offset = 0;
    for (const part of parts) {
        out.set(part, offset);
        offset += part.length;
    }
    return out;
}

export interface RGBAImage {
    width: number;
    height: number;
    data: Uint8ClampedArray | Uint8Array;
}

export function encodePng(image: RGBAImage): Uint8Array {
    const { width, height, data } = image;
    const palette = new Map<number, number>();
    const indices = new Uint8Array(width * height);
    let paletted = true;
    for (let i = 0; i < width * height; i++) {
        const rgb = (data[i * 4] << 16) | (data[i * 4 + 1] << 8) | data[i * 4 + 2];
        let index = palette.get(rgb);
        if (index === undefined) {
            if (palette.size === 256) {
                paletted = false;
                break;
            }
            index = palette.size;
            palette.set(rgb, index);
        }
        indices[i] = index;
    }

    const header = new Uint8Array(13);
    const headerView = new DataView(header.buffer);
    headerView.setUint32(0, width);
    headerView.setUint32(4, height);
    header[8] = 8; // bit depth
    header[9] = paletted ? 3 : 2;

    const bytesPerPixel = paletted ? 1 : 3;
    const raw = new Uint8Array(height * (1 + width * bytesPerPixel));
    for (let y = 0; y < height; y++) {
        const row = y * (1 + width * bytesPerPixel);
        raw[row] = 0; // filter: none
        for (let x = 0; x < width; x++) {
            const i = y * width + x;
            if (paletted) {
                raw[row + 1 + x] = indices[i];
            } else {
                raw.set([data[i * 4], data[i * 4 + 1], data[i * 4 + 2]], row + 1 + x * 3);
            }
        }
    }

    const parts = [Uint8Array.from(SIGNATURE), chunk("IHDR", header)];
    if (paletted) {
        const plte = new Uint8Array(palette.size * 3);
        for (const [rgb, index] of palette) plte.set([rgb >> 16, (rgb >> 8) & 0xff, rgb & 0xff], index * 3);
        parts.push(chunk("PLTE", plte));
    }
    parts.push(chunk("IDAT", new Uint8Array(deflateSync(raw, { level: 9 }))));
    parts.push(chunk("IEND", new Uint8Array(0)));
    return concat(parts);
}

// Reads PNGs written by encodePng (8-bit, colour type 2 or 3, filter 0).
export function decodePng(bytes: Uint8Array): RGBAImage {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let offset = 8;
    let width = 0;
    let height = 0;
    let colorType = 0;
    let palette: Uint8Array = new Uint8Array(0);
    const idat: Uint8Array[] = [];
    while (offset < bytes.length) {
        const length = view.getUint32(offset);
        const type = String.fromCharCode(...bytes.subarray(offset + 4, offset + 8));
        const data = bytes.subarray(offset + 8, offset + 8 + length);
        if (type === "IHDR") {
            width = view.getUint32(offset + 8);
            height = view.getUint32(offset + 12);
            if (data[8] !== 8) throw new Error("png: only 8-bit images are supported");
            colorType = data[9];
        } else if (type === "PLTE") {
            palette = data;
        } else if (type === "IDAT") {
            idat.push(data);
        }
        offset += 12 + length;
    }
    if (colorType !== 2 && colorType !== 3) throw new Error(`png: colour type ${colorType} is not supported`);
    const bytesPerPixel = colorType === 3 ? 1 : 3;
    const raw = new Uint8Array(inflateSync(concat(idat)));
    const out = new Uint8ClampedArray(width * height * 4);
    for (let y = 0; y < height; y++) {
        const row = y * (1 + width * bytesPerPixel);
        if (raw[row] !== 0) throw new Error("png: only filter 0 is supported");
        for (let x = 0; x < width; x++) {
            const o = (y * width + x) * 4;
            if (colorType === 3) {
                const p = raw[row + 1 + x] * 3;
                out.set([palette[p], palette[p + 1], palette[p + 2], 255], o);
            } else {
                const s = row + 1 + x * 3;
                out.set([raw[s], raw[s + 1], raw[s + 2], 255], o);
            }
        }
    }
    return { width, height, data: out };
}
