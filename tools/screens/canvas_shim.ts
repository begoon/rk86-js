// Minimal headless stand-in for the parts of the browser canvas API that
// src/lib/web/renderer.ts uses, so the real CanvasRenderer can paint into
// an RGBA buffer under bun:
//   - canvas.getContext("2d"), canvas.width/height (resizing clears)
//   - ctx.fillStyle ("#rrggbb"), ctx.fillRect
//   - ctx.drawImage(src, dx, dy) and the 9-argument scaled form
//     (nearest neighbour: the renderer turns smoothing off)
//   - ctx.globalCompositeOperation: source-over, multiply, difference
//   - ctx.setTransform with a translation only (reset by resizing)
//   - new Image() with a data:image/bmp;base64 src (1-bit BMP font)
//   - document.createElement("canvas")
// Everything the renderer draws is opaque, so composites work on RGB only
// and alpha is set to 255 wherever something is drawn.

type Composite = "source-over" | "multiply" | "difference";

interface Pixels {
    width: number;
    height: number;
    data: Uint8ClampedArray;
}

export class ShimCanvas implements Pixels {
    #width = 0;
    #height = 0;
    data: Uint8ClampedArray = new Uint8ClampedArray(0);
    #context = new ShimContext2D(this);

    constructor(width = 300, height = 150) {
        this.#width = width;
        this.#height = height;
        this.#allocate();
    }

    get width(): number {
        return this.#width;
    }
    set width(value: number) {
        this.#width = value;
        this.#allocate();
    }
    get height(): number {
        return this.#height;
    }
    set height(value: number) {
        this.#height = value;
        this.#allocate();
    }

    // As in the browser, setting either dimension resets the bitmap to
    // transparent black.
    #allocate(): void {
        this.data = new Uint8ClampedArray(this.#width * this.#height * 4);
        this.#context.setTransform(1, 0, 0, 1, 0, 0);
    }

    getContext(kind: string): ShimContext2D | null {
        return kind === "2d" ? this.#context : null;
    }
}

function parseColor(style: string): [number, number, number] {
    const match = /^#([0-9a-f]{6})$/i.exec(style);
    if (!match) throw new Error(`canvas shim: unsupported fillStyle ${style}`);
    const value = parseInt(match[1], 16);
    return [(value >> 16) & 0xff, (value >> 8) & 0xff, value & 0xff];
}

export class ShimContext2D {
    fillStyle = "#000000";
    globalCompositeOperation: Composite = "source-over";
    imageSmoothingEnabled = true;
    #translateX = 0;
    #translateY = 0;

    constructor(readonly canvas: ShimCanvas) {}

    setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void {
        if (a !== 1 || b !== 0 || c !== 0 || d !== 1) throw new Error("canvas shim: only translations are supported");
        this.#translateX = e;
        this.#translateY = f;
    }

    #blend(offset: number, r: number, g: number, b: number): void {
        const data = this.canvas.data;
        switch (this.globalCompositeOperation) {
            case "source-over":
                data[offset] = r;
                data[offset + 1] = g;
                data[offset + 2] = b;
                break;
            case "multiply":
                data[offset] = Math.round((data[offset] * r) / 255);
                data[offset + 1] = Math.round((data[offset + 1] * g) / 255);
                data[offset + 2] = Math.round((data[offset + 2] * b) / 255);
                break;
            case "difference":
                data[offset] = Math.abs(data[offset] - r);
                data[offset + 1] = Math.abs(data[offset + 1] - g);
                data[offset + 2] = Math.abs(data[offset + 2] - b);
                break;
            default:
                throw new Error(`canvas shim: unsupported composite ${this.globalCompositeOperation}`);
        }
        data[offset + 3] = 255;
    }

    fillRect(x: number, y: number, w: number, h: number): void {
        const [r, g, b] = parseColor(this.fillStyle);
        const { width, height } = this.canvas;
        x += this.#translateX;
        y += this.#translateY;
        const x0 = Math.max(0, Math.round(x));
        const y0 = Math.max(0, Math.round(y));
        const x1 = Math.min(width, Math.round(x + w));
        const y1 = Math.min(height, Math.round(y + h));
        for (let py = y0; py < y1; py++) {
            for (let px = x0; px < x1; px++) this.#blend((py * width + px) * 4, r, g, b);
        }
    }

    drawImage(source: Pixels, ...args: number[]): void {
        let sx = 0;
        let sy = 0;
        let sw = source.width;
        let sh = source.height;
        let dx: number;
        let dy: number;
        let dw: number;
        let dh: number;
        if (args.length === 2) {
            [dx, dy] = args;
            dw = sw;
            dh = sh;
        } else if (args.length === 8) {
            [sx, sy, sw, sh, dx, dy, dw, dh] = args;
        } else {
            throw new Error(`canvas shim: drawImage with ${args.length + 1} arguments is not supported`);
        }
        dx += this.#translateX;
        dy += this.#translateY;
        const { width, height } = this.canvas;
        for (let py = 0; py < dh; py++) {
            const ty = Math.round(dy) + py;
            if (ty < 0 || ty >= height) continue;
            const srcY = sy + Math.floor((py * sh) / dh);
            for (let px = 0; px < dw; px++) {
                const tx = Math.round(dx) + px;
                if (tx < 0 || tx >= width) continue;
                const srcX = sx + Math.floor((px * sw) / dw);
                const s = (srcY * source.width + srcX) * 4;
                this.#blend((ty * width + tx) * 4, source.data[s], source.data[s + 1], source.data[s + 2]);
            }
        }
    }
}

// Decodes an uncompressed 1-bit BMP (the RK86 font) into RGBA.
function decodeBmp(bytes: Uint8Array): Pixels {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (view.getUint16(0, false) !== 0x424d) throw new Error("canvas shim: not a BMP");
    const pixelOffset = view.getUint32(10, true);
    const headerSize = view.getUint32(14, true);
    const width = view.getInt32(18, true);
    const rawHeight = view.getInt32(22, true);
    const bitsPerPixel = view.getUint16(28, true);
    const compression = view.getUint32(30, true);
    if (bitsPerPixel !== 1 || compression !== 0) {
        throw new Error(`canvas shim: only uncompressed 1-bit BMP is supported (got ${bitsPerPixel} bpp)`);
    }
    const palette = 14 + headerSize;
    const colors = [0, 1].map((i) => [
        bytes[palette + i * 4 + 2],
        bytes[palette + i * 4 + 1],
        bytes[palette + i * 4],
    ]);
    const height = Math.abs(rawHeight);
    const stride = Math.ceil(width / 32) * 4;
    const data = new Uint8ClampedArray(width * height * 4);
    for (let y = 0; y < height; y++) {
        const row = pixelOffset + (rawHeight > 0 ? height - 1 - y : y) * stride;
        for (let x = 0; x < width; x++) {
            const bit = (bytes[row + (x >> 3)] >> (7 - (x & 7))) & 1;
            const [r, g, b] = colors[bit];
            const o = (y * width + x) * 4;
            data[o] = r;
            data[o + 1] = g;
            data[o + 2] = b;
            data[o + 3] = 255;
        }
    }
    return { width, height, data };
}

export class ShimImage implements Pixels {
    width = 0;
    height = 0;
    naturalWidth = 0;
    naturalHeight = 0;
    complete = false;
    data: Uint8ClampedArray = new Uint8ClampedArray(0);
    onload: (() => void) | null = null;
    #src = "";

    get src(): string {
        return this.#src;
    }

    // Decodes synchronously and fires onload at once, so the renderer
    // never paints a frame before its font is ready.
    set src(value: string) {
        this.#src = value;
        const match = /^data:image\/bmp;base64,(.*)$/.exec(value);
        if (!match) throw new Error("canvas shim: only data:image/bmp;base64 images are supported");
        const decoded = decodeBmp(Uint8Array.from(atob(match[1]), (c) => c.charCodeAt(0)));
        this.width = this.naturalWidth = decoded.width;
        this.height = this.naturalHeight = decoded.height;
        this.data = decoded.data;
        this.complete = true;
        this.onload?.();
    }
}

// Installs Image and document.createElement("canvas") as globals for the
// renderer. Only for the headless screenshot runner.
export function installCanvasShim(): void {
    const scope = globalThis as Record<string, unknown>;
    scope.Image = ShimImage;
    scope.document = {
        createElement(tag: string) {
            if (tag !== "canvas") throw new Error(`canvas shim: createElement(${tag}) is not supported`);
            return new ShimCanvas();
        },
    };
}
