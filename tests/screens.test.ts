import { expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { installCanvasShim, ShimCanvas, ShimImage } from "../tools/screens/canvas_shim.js";
import { decodePng, encodePng } from "../tools/screens/png.js";
import { rk86_font_image } from "../src/lib/core/rk86_font.js";

test("png round trip keeps pixels and is deterministic", () => {
    const width = 5;
    const height = 3;
    const data = new Uint8ClampedArray(width * height * 4);
    for (let i = 0; i < width * height; i++) data.set([i * 10, 255 - i, (i * 37) & 0xff, 255], i * 4);
    const png = encodePng({ width, height, data });
    expect(encodePng({ width, height, data })).toEqual(png);
    const decoded = decodePng(png);
    expect(decoded.width).toBe(width);
    expect(decoded.height).toBe(height);
    expect(Array.from(decoded.data)).toEqual(Array.from(data));
});

test("canvas shim decodes the font and composites like the renderer expects", () => {
    installCanvasShim();
    const font = new ShimImage();
    font.src = rk86_font_image();
    expect(font.complete).toBe(true);
    expect([font.width, font.height]).toEqual([8, 2048]);

    // "A" (0x41): tint it red with multiply, then check a lit and an unlit pixel.
    const tinted = new ShimCanvas(font.width, font.height);
    const ctx = tinted.getContext("2d")!;
    ctx.drawImage(font, 0, 0);
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = "#ff0000";
    ctx.fillRect(0, 0, font.width, font.height);
    const lit: number[] = [];
    for (let i = 0; i < tinted.data.length; i += 4) lit.push(tinted.data[i] + tinted.data[i + 1] * 1000);
    expect(lit.some((v) => v === 255)).toBe(true);
    expect(lit.every((v) => v === 0 || v === 255)).toBe(true);

    // difference over a filled cell inverts the glyph.
    const cell = new ShimCanvas(6, 8);
    const c = cell.getContext("2d")!;
    c.fillStyle = "#c0c0c0";
    c.fillRect(0, 0, 6, 8);
    c.globalCompositeOperation = "difference";
    c.drawImage(tinted, 2, 8 * 0x41, 6, 8, 0, 0, 6, 8);
    const reds = new Set<number>();
    for (let i = 0; i < cell.data.length; i += 4) reds.add(cell.data[i]);
    expect([...reds].sort((a, b) => a - b)).toEqual([0x3f, 0xc0]);
});

// The catalog screenshot check itself (tools/screens.ts). On failure the
// report path is in the output; `just screens-update` accepts changes.
test("catalog screenshots match the goldens", () => {
    const result = spawnSync(process.execPath, [join(import.meta.dir, "../tools/screens.ts")], { encoding: "utf-8" });
    if (result.status !== 0) console.log(result.stdout, result.stderr);
    expect(result.status).toBe(0);
}, 120_000);
