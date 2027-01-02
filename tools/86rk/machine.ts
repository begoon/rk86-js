// The Radio-86RK, the Mikrosha or the Apogey of 86rk.ru without a browser. The site's own scripts, copied to
// vendor/, run unmodified in a separate JavaScript context; only what the browser gives
// them is replaced:
//   - performance.now() is a virtual clock, and the interval behind
//     August.timer, which runs both the CPU and the frames, is called once per
//     virtual millisecond, so every run gives the same result;
//   - the canvas only keeps the picture of the last frame;
//   - the oscillators of the timer's sound only write down their frequency;
//   - DOM classes that august.js extends at load time are empty.
// The context keeps the site's changes to Object.prototype and the like away
// from our code.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";
import type { RGBAImage } from "../screens/png.js";

const VENDOR = join(import.meta.dir, "vendor");

// In the order the page loads them.
const SCRIPTS = [
    "august.js",
    "august.memory.js",
    "august.cpu_8080_8085.js",
    "august.ppi_8255.js",
    "august.dma_8257.js",
    "august.pit_8253.js",
    "august.crt_8275.js",
    "august.keyboard_86rk.js",
    "august.video_86rk.js",
    "app.js",
];

// august_crt_8275.char: what the VG75 puts out for a character position.
interface SiteChar {
    readonly char: number;
    readonly blank: boolean;
}

interface SiteKeyboard {
    layout: number;
    onkeydown(event: { keyCode: number; stop(): void }): void;
    onkeyup(event: { keyCode: number; stop(): void }): void;
}

export type SiteComputer = "radio_86rk" | "mikrosha" | "apogey";

interface SiteMachine {
    cpu(): { Regs: { PC: number }; Halted: number };
    tics(): number;
    memory(): { get(address: number): number; set(address: number, value: number): void };
    device(): { KEYBOARD: SiteKeyboard; CRT: { CharsPerRow: number; RowsNo: number; video_enable(): number } };
}

// Takes `app`, the part of the page the machine uses. The CRT is theirs, and
// also notes the characters it gives to the renderer.
const BOOT = `(async () => {
    const bytes = { rom: Uint8Array.from (host.rom), font: Uint8Array.from (host.font) }
    class headless extends emulator [host.computer] {
        get class_crt () {
            return class extends super.class_crt {
                get char () {
                    const c = super.char
                    host.onChar (c)
                    return c
                }
            }
        }
    }
    const Audio = {
        muted:    () => false,
        when:     () => 0,
        out:      () => {},
        AudioCtx: null,
        Gain:     null
    }
    const machine = await new headless ({
        Screen:    host.canvas,
        Rendering: { get: () => 0 },
        CrtEffect: { get: () => 0 },
        ROMDisk:   { get: () => 0 },
        Audio,
        active:    () => true,
        // Other files are extensions, which the site leaves out when they don't load.
        load:      async path => path.endsWith ("font.rom") ? bytes.font.buffer
            : /monitor[^/]*$/.test (path) ? bytes.rom.buffer : new ArrayBuffer (0)
    })
    Audio.app = { Comp: machine }
    await machine.run ()
    return machine
})()`;

export class SiteRk86 {
    #now = 0;
    #tick: (() => void) | null = null;
    #machine!: SiteMachine;
    #image: RGBAImage = { width: 0, height: 0, data: new Uint8ClampedArray(0) };
    #chars: SiteChar[] = [];
    // The frequency of the timer's sound at each change, 0 when it is silent.
    readonly tones: { ms: number; hz: number }[] = [];

    private constructor() {}

    // Starts the machine with the 2 KB monitor at its reset address. `font` is the ROM
    // of the character generator, the RK's by default.
    static async create(monitor: Uint8Array, computer: SiteComputer = "radio_86rk", font?: Uint8Array): Promise<SiteRk86> {
        const self = new SiteRk86();
        const context = self.#browser();
        context.host = {
            rom: [...monitor],
            font: [...(font ?? readFileSync(join(VENDOR, "font.rom")))],
            computer,
            canvas: self.#canvas(context),
            onChar: (c: SiteChar) => self.#chars.push(c),
        };
        vm.createContext(context);
        for (const path of SCRIPTS) {
            vm.runInContext(readFileSync(join(VENDOR, path), "utf-8"), context, { filename: path });
        }
        self.#machine = (await vm.runInContext(BOOT, context)) as SiteMachine;
        // The page chooses the layout: QWERTY.
        self.#machine.device().KEYBOARD.layout = 0;
        return self;
    }

    #browser(): Record<string, unknown> {
        const nothing = () => {};
        const tone = (hz: number) => this.tones.push({ ms: this.#now, hz });
        const context: Record<string, unknown> = {
            console: { log: nothing, error: console.error },
            performance: { now: () => this.#now },
            setInterval: (tick: () => void) => {
                this.#tick = tick;
                return 1;
            },
            clearInterval: () => (this.#tick = null),
            requestAnimationFrame: () => 0,
            cancelAnimationFrame: nothing,
            addEventListener: nothing,
            removeEventListener: nothing,
            document: { readyState: "loading", addEventListener: nothing },
            // The timer's sound: the oscillators only write down their frequency.
            GainNode: class {
                connect = (to: unknown) => to;
                disconnect = nothing;
            },
            OscillatorNode: class {
                connect = (to: unknown) => to;
                disconnect = nothing;
                start = nothing;
                stop = nothing;
                frequency = { setValueAtTime: tone };
            },
            // The page around the emulator, which app.js extends.
            app: class {},
        };
        for (const name of ["File", "Event", "Element", "DocumentFragment"]) context[name] = class {};
        context.window = context;
        return context;
    }

    #canvas(window: unknown) {
        const nothing = () => {};
        return {
            width: 0,
            height: 0,
            ownerDocument: { defaultView: window },
            prop: nothing,
            props: nothing,
            getContext: () => ({
                fillRect: nothing,
                putImageData: nothing,
                // The renderer keeps drawing into this one.
                createImageData: (width: number, height: number) => {
                    this.#image = { width, height, data: new Uint8ClampedArray(width * height * 4) };
                    return this.#image;
                },
            }),
        };
    }

    runFor(ms: number): void {
        for (let i = 0; i < ms; i++) {
            this.#now++;
            // The frame is drawn in one go, and only the last one is needed.
            const before = this.#chars.length;
            this.#tick?.();
            if (this.#chars.length > before) this.#chars.splice(0, before);
        }
    }

    // CPU ticks, without the ones the DMA took from the CPU.
    get ticks(): number {
        return this.#machine.tics();
    }

    get pc(): number {
        return this.#machine.cpu().Regs.PC;
    }

    read(address: number): number {
        return this.#machine.memory().get(address);
    }

    write(address: number, value: number): void {
        this.#machine.memory().set(address, value);
    }

    jump(address: number): void {
        this.#machine.cpu().Regs.PC = address;
    }

    // A key by its KeyboardEvent.keyCode.
    key(keyCode: number, down: boolean): void {
        const { KEYBOARD } = this.#machine.device();
        KEYBOARD[down ? "onkeydown" : "onkeyup"]({ keyCode, stop: () => {} });
    }

    // The glyph codes of the last frame by rows, 0 where the VG75 blanks the
    // cell. No rows while the display is off.
    glyphs(): number[][] {
        const { CRT } = this.#machine.device();
        if (!CRT.video_enable()) return [];
        return Array.from({ length: CRT.RowsNo }, (_, y) =>
            this.#chars
                .slice(y * CRT.CharsPerRow, (y + 1) * CRT.CharsPerRow)
                .map((c) => (c.blank ? 0 : c.char)),
        );
    }

    // The last frame, one pixel per dot (the site draws each dot as 2x2).
    image(): RGBAImage {
        const width = this.#image.width / 2;
        const height = this.#image.height / 2;
        const data = new Uint8ClampedArray(width * height * 4);
        const on = this.#machine.device().CRT.video_enable() !== 0;
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const to = (y * width + x) * 4;
                const from = (y * 2 * this.#image.width + x * 2) * 4;
                for (let c = 0; c < 3; c++) data[to + c] = on ? this.#image.data[from + c] : 0;
                data[to + 3] = 255;
            }
        }
        return { width, height, data };
    }
}
