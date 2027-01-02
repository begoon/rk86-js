import { attrToRgb, hasCellOffset, rgbToCssHex, type ColorMode } from "../core/rk86_colors.js";
import type { Machine } from "../core/rk86_machine.js";
import type { Renderer } from "../core/rk86_renderer_interface.js";
import { GLYPH_LINES as CHAR_HEIGHT, character_attribute, glyph_segments, type GlyphSegment } from "../core/rk86_glyph_lines.js";
import { cell_underlined, decode_screen } from "../core/rk86_screen_cells.js";

export type { Renderer };

export interface LightPenCell {
    left: number;
    top: number;
    width: number;
    height: number;
}

const CHAR_WIDTH = 6;
const CURSOR_HEIGHT = 1;

// The part of the frame an old TV shows, in dots and scan lines. TVs
// overscan: with the standard monitor's 78x30 frame of 10-line rows
// roughly columns 6-73 and rows 2-28 were visible (the monitor itself
// writes only to columns 8-71, rows 3-27). The window is that many dots
// and lines wide; a smaller frame is shown whole. The crop is taken
// 60/40 from the left/right and 2/3 : 1/3 from the top/bottom, as the
// picture sat a bit right and down of the frame start.
const TV_VISIBLE_DOTS = 68 * CHAR_WIDTH;
const TV_VISIBLE_LINES = 27 * 10;

export interface TvWindow {
    left: number;
    top: number;
    width: number;
    height: number;
}

export function tvWindow(width: number, height: number, charHeight: number): TvWindow {
    const dots = width * CHAR_WIDTH;
    const lines = height * charHeight;
    const visibleDots = Math.min(dots, TV_VISIBLE_DOTS);
    const visibleLines = Math.min(lines, TV_VISIBLE_LINES);
    return {
        left: Math.round(((dots - visibleDots) * 3) / 5),
        top: Math.round(((lines - visibleLines) * 2) / 3),
        width: visibleDots,
        height: visibleLines,
    };
}

// i8275 byte classification (used in both visible and transparent FA modes):
//   $00-$7F  normal char
//   $80-$BF  field attribute (latches color/blink; FA cell blanked or
//            replaced by FIFO byte depending on the chip's F-bit)
//   $C0-$EF  character attribute: glyph of the low seven bits, partly
//            blanked and underlined by the code
//   $F0-$FF  special control — end of row (≥$F8 also ends frame DMA)
//
// Visible FA mode (transparent_attr = false): chip reads `width` source
// bytes per row, FA cells are blanked.
//
// Transparent FA mode (transparent_attr = true): FA byte is replaced by
// the next DMA-fetched byte via a 16-char FIFO. Chip consumes `width + K`
// source bytes per row where K is the FA count; row ended by F1+.
//
// Cell-offset (mono/color1/color2 only): in visible mode, cell N's color
// is taken from cell N+1's FA attrs — i.e. the FA byte colors the cell
// IMMEDIATELY BEFORE it in screen order. color3 (Апогей) keeps the FA
// byte's attrs on the FA cell and following cells (no offset).

export class CanvasRenderer implements Renderer {
    private machine!: Machine;
    private ctx!: CanvasRenderingContext2D;
    private font!: HTMLImageElement;
    private fontSource = "";
    private fontByColor = new Map<number, HTMLCanvasElement>();
    private cache: number[] = [];

    private cachedWidth = 0;
    private cachedHeight = 0;
    private cachedCharHeight = 0;
    private cachedUnderlineScanline = -1;
    private cachedLineOffset = false;
    private segments: GlyphSegment[] = [];
    // Segments of the character attribute codes, by CCCC.
    private attributeSegments: GlyphSegment[][] = [];
    private cachedVideoBase = -1;
    private cachedColorMode: ColorMode | "" = "";
    private cachedTvCrop = false;
    // Canvas origin in frame pixels (scaled): non-zero with the TV crop.
    private originX = 0;
    private originY = 0;

    private lastCursorX = 0;
    private lastCursorY = 0;
    private cursorDrawn = false;

    constructor(private readonly onLightPenMove?: (cell: LightPenCell) => void) {}

    connect(machine: Machine): void {
        this.machine = machine;
        this.ctx = machine.ui.canvas.getContext("2d")!;

        this.loadFont();

        const canvas = machine.ui.canvas;
        canvas.onmousemove = this.handleMousemove.bind(this);
        canvas.onmouseup = () => (machine.screen.light_pen_active = 0);
        canvas.onmousedown = (event) => {
            this.handleMousemove(event);
            machine.screen.light_pen_active = 1;
        };
    }

    // The font of the computer: one image with the character sets one under another.
    private loadFont(): void {
        this.fontSource = this.machine.font;
        this.fontByColor.clear();
        this.font = new Image();
        this.font.onload = () => this.resetCache(this.cache.length);
        this.font.src = this.fontSource;
    }

    private tintedFont(rgb: number): HTMLCanvasElement | null {
        if (!this.font.complete || this.font.naturalWidth === 0) return null;
        const cached = this.fontByColor.get(rgb);
        if (cached) return cached;
        const off = document.createElement("canvas");
        off.width = this.font.width;
        off.height = this.font.height;
        const offCtx = off.getContext("2d")!;
        offCtx.drawImage(this.font, 0, 0);
        // Font is a 1-bit BMP (white glyph on black). "multiply" tints
        // white pixels to the desired color while leaving black black.
        offCtx.globalCompositeOperation = "multiply";
        offCtx.fillStyle = rgbToCssHex(rgb);
        offCtx.fillRect(0, 0, off.width, off.height);
        this.fontByColor.set(rgb, off);
        return off;
    }

    update(): void {
        const { screen, memory } = this.machine;
        const mode = screen.color_mode;
        if (this.fontSource !== this.machine.font) this.loadFont();

        const geometryChanged =
            screen.width !== this.cachedWidth ||
            screen.height !== this.cachedHeight ||
            screen.char_height !== this.cachedCharHeight ||
            screen.tv_crop !== this.cachedTvCrop;
        if (geometryChanged) {
            this.cursorDrawn = false;
            const frameWidth = screen.width * CHAR_WIDTH;
            const frameHeight = screen.height * screen.char_height;
            const view = screen.tv_crop
                ? tvWindow(screen.width, screen.height, screen.char_height)
                : { left: 0, top: 0, width: frameWidth, height: frameHeight };
            this.machine.ui.resize_canvas(view.width * screen.scale_x, view.height * screen.scale_y);

            // Resizing resets the context: draw in frame coordinates and
            // let the canvas clip what's outside the window.
            this.originX = view.left * screen.scale_x;
            this.originY = view.top * screen.scale_y;
            this.ctx.setTransform(1, 0, 0, 1, -this.originX, -this.originY);
            this.ctx.imageSmoothingEnabled = false;
            this.ctx.fillStyle = "#000000";
            this.ctx.fillRect(0, 0, frameWidth * screen.scale_x, frameHeight * screen.scale_y);

            this.cachedWidth = screen.width;
            this.cachedHeight = screen.height;
            this.cachedCharHeight = screen.char_height;
            this.cachedTvCrop = screen.tv_crop;
            this.resetCache(screen.width * screen.height);
        }

        if (screen.video_memory_base !== this.cachedVideoBase) {
            this.resetCache(screen.width * screen.height);
            this.cachedVideoBase = screen.video_memory_base;
        }

        if (mode !== this.cachedColorMode) {
            this.resetCache(screen.width * screen.height);
            this.cachedColorMode = mode;
        }

        if (
            geometryChanged ||
            screen.underline_scanline !== this.cachedUnderlineScanline ||
            screen.line_offset !== this.cachedLineOffset
        ) {
            this.resetCache(screen.width * screen.height);
            this.cachedUnderlineScanline = screen.underline_scanline;
            this.cachedLineOffset = screen.line_offset;
            this.segments = glyph_segments(screen.char_height, screen.underline_scanline, screen.line_offset);
            this.attributeSegments = [];
            for (let code = 0xc0; code < 0xf0; code += 4) {
                this.attributeSegments.push(
                    glyph_segments(screen.char_height, screen.underline_scanline, screen.line_offset, code),
                );
            }
        }

        const cursorVisible = screen.cursor_state && !screen.display_off;
        this.restoreCursorCell(screen.cursor_x, screen.cursor_y, cursorVisible);

        const blinkOff = screen.blink_off;
        const offset = hasCellOffset(mode) && !screen.transparent_attr;
        const rows = decode_screen(this.machine);
        const charset = screen.charset * 0x80;
        for (let y = 0; y < screen.height; ++y) {
            const rowBase = y * screen.width;
            const cells = rows[y];

            // Render. For offset modes (mono/color1/color2 in visible
            // mode), cell N's display *colour* comes from cell N+1's
            // attrs, which differ when N+1 is an FA or a character
            // attribute cell (last cell of the row uses its own). The offset applies only to HGLT/GPA bits —
            // RVV and LTEN have no offset counterpart. R and U use
            // the cell's own latched attrs unconditionally. RVV is
            // suppressed on FA cells (chip's VSP signal blanks them).
            for (let x = 0; x < screen.width; ++x) {
                const cell = cells[x];
                const ch = (cell.blink && blinkOff ? 0 : cell.ch) + charset;
                let colorAttrs = cell.attrs;
                if (offset && x + 1 < screen.width) {
                    colorAttrs = cells[x + 1].attrs;
                }
                const rgb = attrToRgb(mode, colorAttrs);
                const reverse = !cell.isFA && (cell.attrs & 0x10) !== 0;
                const underline = cell_underlined(cell) && !(cell.code && cell.blink && blinkOff);
                const attribute = cell.code ? character_attribute(cell.code) + 1 : 0;
                // Cache key packs ch (8 bits, the top one is the set), rgb (24 bits), two
                // flag bits above the rgb range (bit 32 / bit 33) and the
                // character attribute (0 = none, bits 34-37).
                // Plain * / + keeps JS in float-int land — safe up to 2^53.
                const cacheKey =
                    ch +
                    rgb * 0x100 +
                    (reverse ? 0x100000000 : 0) +
                    (underline ? 0x200000000 : 0) +
                    attribute * 0x400000000;
                if (this.cache[rowBase + x] !== cacheKey) {
                    const segments = attribute ? this.attributeSegments[attribute - 1] : this.segments;
                    this.drawChar(x, y, ch, rgb, reverse, underline, segments);
                    this.cache[rowBase + x] = cacheKey;
                }
            }
        }

        this.drawCursor(screen.cursor_x, screen.cursor_y, cursorVisible);
    }

    private resetCache(size: number): void {
        this.cache = [];
        for (let i = 0; i < size; ++i) this.cache[i] = -1;
    }

    private drawChar(
        x: number,
        y: number,
        ch: number,
        rgb: number,
        reverse: boolean,
        underline: boolean,
        segments: GlyphSegment[],
    ): void {
        const { scale_x, scale_y, char_height } = this.machine.screen;
        const dstX = x * CHAR_WIDTH * scale_x;
        const rowH = char_height * scale_y;
        const dstY = y * rowH;
        const dstW = CHAR_WIDTH * scale_x;
        // Background: colour fill if reverse, black otherwise. Fill the
        // full row pitch so the inter-row gap matches (relevant when the
        // reverse-video bar should extend across the gap).
        this.ctx.fillStyle = reverse ? rgbToCssHex(rgb) : "#000000";
        this.ctx.fillRect(dstX, dstY, dstW, rowH);
        const fontSrc = this.tintedFont(rgb);
        if (fontSrc) {
            // Cell is filled with rgb when reversed; tinted-font glyph
            // pixels are rgb on black bg. "difference" turns glyph→black
            // while leaving the cell bg (rgb − 0 = rgb) untouched.
            if (reverse) this.ctx.globalCompositeOperation = "difference";
            for (const { line, glyph, count } of segments) {
                this.ctx.drawImage(
                    fontSrc,
                    2, CHAR_HEIGHT * ch + glyph, CHAR_WIDTH, count,
                    dstX, dstY + line * scale_y, dstW, count * scale_y,
                );
            }
            if (reverse) this.ctx.globalCompositeOperation = "source-over";
        }
        if (underline) {
            // LTEN bar at the scan line programmed via SCN3 high nibble.
            // Clamped to the cell so out-of-range values don't bleed into
            // the next row. In reverse mode the bar is black so it stays
            // visible on the colour bg.
            const { underline_scanline } = this.machine.screen;
            if (underline_scanline < char_height) {
                this.ctx.fillStyle = reverse ? "#000000" : rgbToCssHex(rgb);
                this.ctx.fillRect(dstX, dstY + underline_scanline * scale_y, dstW, scale_y);
            }
        }
    }

    // The cursor covers a scan line of its cell, possibly one of the glyph:
    // when it moves or blinks off, the cell it was in is drawn again.
    private restoreCursorCell(x: number, y: number, visible: boolean): void {
        const { width, height } = this.machine.screen;
        if (this.cursorDrawn && (!visible || this.lastCursorX !== x || this.lastCursorY !== y)) {
            if (this.lastCursorX < width && this.lastCursorY < height) {
                this.cache[this.lastCursorY * width + this.lastCursorX] = -1;
            }
            this.cursorDrawn = false;
        }
    }

    private drawCursor(x: number, y: number, visible: boolean): void {
        if (!visible) return;
        const { scale_x, scale_y, char_height, underline_scanline } = this.machine.screen;
        // The chip draws the underline cursor on the underline scan line.
        const line = Math.min(underline_scanline, char_height - CURSOR_HEIGHT);
        this.ctx.fillStyle = "#ffffff";
        this.ctx.fillRect(
            x * CHAR_WIDTH * scale_x,
            (y * char_height + line) * scale_y,
            CHAR_WIDTH * scale_x,
            CURSOR_HEIGHT * scale_y,
        );
        this.lastCursorX = x;
        this.lastCursorY = y;
        this.cursorDrawn = true;
    }

    private handleMousemove(event: MouseEvent): void {
        const canvas = this.machine.ui.canvas;
        const box = canvas.getBoundingClientRect();
        if (box.width === 0 || box.height === 0 || !canvas.width || !canvas.height) return;

        // object-fit: contain letterboxes the bitmap inside the canvas
        // element — map the mouse to the rendered content rect, not the
        // element box (at 1:1 in debugger mode fit = 1 and they coincide).
        const fit = Math.min(box.width / canvas.width, box.height / canvas.height);
        const contentLeft = box.left + (box.width - canvas.width * fit) / 2;
        const contentTop = box.top + (box.height - canvas.height * fit) / 2;

        const clamp = (v: number, max: number) => Math.min(Math.max(v, 0), max);
        const mouseX = clamp((event.clientX - contentLeft) / fit, canvas.width - 1) + this.originX;
        const mouseY = clamp((event.clientY - contentTop) / fit, canvas.height - 1) + this.originY;

        const { scale_x, scale_y, char_height } = this.machine.screen;
        const cellWidth = CHAR_WIDTH * scale_x;
        const cellHeight = char_height * scale_y;
        const x = Math.floor(mouseX / cellWidth);
        const y = Math.floor(mouseY / cellHeight);
        this.machine.screen.light_pen_x = x;
        this.machine.screen.light_pen_y = y;
        this.onLightPenMove?.({
            left: contentLeft - box.left + (x * cellWidth - this.originX) * fit,
            top: contentTop - box.top + (y * cellHeight - this.originY) * fit,
            width: cellWidth * fit,
            height: cellHeight * fit,
        });
    }
}
