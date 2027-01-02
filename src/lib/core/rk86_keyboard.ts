import { fromHex, hex8 } from "./hex.js";

export interface KeyboardSnapshot {
    state: string[];
    modifiers: string;
}

// Where the keys of a computer are in its matrix.
export interface KeyboardLayout {
    // By KeyboardEvent.code: the line of the matrix, and the bit of the key
    // in the byte read from that line.
    keys: Record<string, [number, number]>;
    // Bits of the modifier keys in port C: СС, УС, РУС/ЛАТ.
    shift: number;
    ctrl: number;
    ruslat: number;
}

export const RK86_KEYBOARD: KeyboardLayout = {
    keys: {
        F8: [0, 0x01], // ↖︎ (home)
        F9: [0, 0x02], // СТР (clean screen)
        F5: [0, 0x04], // AP2 (ESC)
        F1: [0, 0x08], // Ф1
        F2: [0, 0x10], // Ф2
        F3: [0, 0x20], // Ф3
        F4: [0, 0x40], // Ф4
        Tab: [1, 0x01],
        Backquote: [1, 0x02],
        Enter: [1, 0x04],
        Backspace: [1, 0x08],
        ArrowLeft: [1, 0x10],
        ArrowUp: [1, 0x20],
        ArrowRight: [1, 0x40],
        ArrowDown: [1, 0x80],
        Digit0: [2, 0x01],
        Digit1: [2, 0x02],
        Digit2: [2, 0x04],
        Digit3: [2, 0x08],
        Digit4: [2, 0x10],
        Digit5: [2, 0x20],
        Digit6: [2, 0x40],
        Digit7: [2, 0x80],
        Digit8: [3, 0x01],
        Digit9: [3, 0x02],
        F6: [3, 0x04], // "*" (RUS), ":" (LAT)
        Semicolon: [3, 0x08],
        Comma: [3, 0x10],
        Minus: [3, 0x20],
        Period: [3, 0x40],
        Slash: [3, 0x80],
        F7: [4, 0x01], // "Ю" (RUS), "@" (LAT)
        KeyA: [4, 0x02],
        KeyB: [4, 0x04],
        KeyC: [4, 0x08],
        KeyD: [4, 0x10],
        KeyE: [4, 0x20],
        KeyF: [4, 0x40],
        KeyG: [4, 0x80],
        KeyH: [5, 0x01],
        KeyI: [5, 0x02],
        KeyJ: [5, 0x04],
        KeyK: [5, 0x08],
        KeyL: [5, 0x10],
        KeyM: [5, 0x20],
        KeyN: [5, 0x40],
        KeyO: [5, 0x80],
        KeyP: [6, 0x01],
        KeyQ: [6, 0x02],
        KeyR: [6, 0x04],
        KeyS: [6, 0x08],
        KeyT: [6, 0x10],
        KeyU: [6, 0x20],
        KeyV: [6, 0x40],
        KeyW: [6, 0x80],
        KeyX: [7, 0x01],
        KeyY: [7, 0x02],
        KeyZ: [7, 0x04],
        BracketLeft: [7, 0x08],
        Backslash: [7, 0x10],
        BracketRight: [7, 0x20],
        Quote: [7, 0x40],
        Space: [7, 0x80],
    },
    shift: 0x20,
    ctrl: 0x40,
    ruslat: 0x80,
};

// Each string is a data bit, from bit 0; the keys of the lines 0-7 are in it. The
// matrix is the same in Emu80 and in the 86rk.ru emulator.
const MIKROSHA_MATRIX = [
    "Space F5 Tab Backquote Enter F9 ArrowLeft ArrowRight",
    "ArrowUp ArrowDown F8 F1 F2 F3 F4 Insert", // Insert is Ф5: F5 is АР2, as on the RK
    "Digit0 Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7",
    "Digit8 Digit9 F6 Semicolon Comma Minus Period Slash",
    "F7 KeyA KeyB KeyC KeyD KeyE KeyF KeyG",
    "KeyH KeyI KeyJ KeyK KeyL KeyM KeyN KeyO",
    "KeyP KeyQ KeyR KeyS KeyT KeyU KeyV KeyW",
    "KeyX KeyY KeyZ BracketLeft Backslash BracketRight Quote Backspace",
];

export const MIKROSHA_KEYBOARD: KeyboardLayout = {
    keys: Object.fromEntries(
        MIKROSHA_MATRIX.flatMap((row, bit) =>
            row.split(" ").map((code, line): [string, [number, number]] => [code, [line, 1 << bit]]),
        ),
    ),
    shift: 0x80,
    ctrl: 0x40,
    ruslat: 0x20,
};

export class Keyboard {
    layout = RK86_KEYBOARD;
    state!: number[];
    modifiers!: number;

    private modifier(code: string): number {
        if (code === "ShiftLeft" || code === "ShiftRight") return this.layout.shift;
        if (code === "ControlLeft") return this.layout.ctrl;
        if (code === "F10") return this.layout.ruslat;
        return 0;
    }

    keydown = (code: string) => {
        this.modifiers &= ~this.modifier(code);
        const key = this.layout.keys[code];
        if (key) this.state[key[0]] &= ~key[1];
    };

    keyup = (code: string) => {
        this.modifiers |= this.modifier(code);
        const key = this.layout.keys[code];
        if (key) this.state[key[0]] |= key[1];
    };

    onkeydown = (code: string) => this.keydown(code);
    onkeyup = (code: string) => this.keyup(code);

    constructor() {
        this.reset();
    }

    reset() {
        this.state = [0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff];
        this.modifiers = 0xff;
    }

    export(): KeyboardSnapshot {
        const h8 = (n: number) => "0x" + hex8(n);
        return {
            state: this.state.map(h8),
            modifiers: h8(this.modifiers),
        };
    }

    import(snapshot: KeyboardSnapshot) {
        this.state = snapshot.state.map(fromHex);
        this.modifiers = fromHex(snapshot.modifiers);
    }
}
