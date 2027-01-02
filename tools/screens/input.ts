// Scripted key input shared by tools/screens.ts and tools/record.ts.

import type { Machine } from "../../src/lib/core/rk86_machine.js";

// The scenario input, run so that every key lands. A key stays pressed
// until a keyboard read by the program returns it pressed, then KEY_HOLD_MS
// more (for programs that debounce), and is released; the next token waits
// until a read returns it released (at most RELEASE_WAIT_MS), so two
// presses can't merge. "Shift+Minus" holds the shift key around the other
// one. "*N" waits N ms, "!" takes a shot. A key nobody
// reads within KEY_TIMEOUT_MS fails the scenario.
export const SHOT_MARK = "!";
const SHIFT = "Shift+";
const KEY_HOLD_MS = 50;
const KEY_TIMEOUT_MS = 5000;
const RELEASE_WAIT_MS = 1000;

// Port C bits of the modifier keys.
function modifierBits({ keyboard }: Machine): Record<string, number> {
    const { shift, ctrl, ruslat } = keyboard.layout;
    return { ShiftLeft: shift, ShiftRight: shift, ControlLeft: ctrl, F10: ruslat };
}

// "Space:200" holds the key for 200 ms instead of the usual time.
function parseKey(token: string): { code: string; shift: boolean; hold: number } {
    const [key, hold] = token.split(":");
    const shift = key.startsWith(SHIFT);
    return {
        code: shift ? key.slice(SHIFT.length) : key,
        shift,
        hold: hold === undefined ? KEY_HOLD_MS : Number(hold || NaN),
    };
}

export class InputDriver {
    private index = 0;
    private phase: "next" | "wait" | "press" | "release" = "next";
    private until = 0;
    private since = 0;
    private seen = false;
    private code = "";
    private shift = false;
    private hold = KEY_HOLD_MS;
    done: boolean;

    constructor(
        private readonly machine: Machine,
        private readonly tokens: string[],
        private readonly shoot: () => void,
    ) {
        for (const token of tokens) {
            if (token === SHOT_MARK || token.startsWith("*")) continue;
            const { code, hold } = parseKey(token);
            if (!machine.keyboard.layout.keys[code] && modifierBits(machine)[code] === undefined) {
                throw new Error(`unknown key in input: ${token}`);
            }
            if (!Number.isFinite(hold) || hold < 0) throw new Error(`bad hold time in input: ${token}`);
        }
        this.done = tokens.length === 0;
    }

    // Called from Memory.read for every CPU read.
    observe(address: number, value: number): void {
        if (this.phase !== "press" && this.phase !== "release") return;
        const { memory } = this.machine;
        const port = address & memory.ppi_mask;
        const pressed = this.phase === "press";
        const modifier = modifierBits(this.machine)[this.code];
        if (modifier !== undefined) {
            if (port === memory.ppi_port_c && ((value & modifier) === 0) === pressed) this.seen = true;
            return;
        }
        if (port !== memory.keyboard_data_address) return;
        const [column, bit] = this.machine.keyboard.layout.keys[this.code];
        if ((~memory.buf[memory.keyboard_select_address] & (1 << column)) === 0) return;
        if (((value & bit) === 0) === pressed) this.seen = true;
    }

    // Called on every batch boundary (10 ms of emulated time).
    step(now: number, ticksPerMs: number): void {
        while (!this.done) {
            if (this.phase === "wait") {
                if (now < this.until) return;
            } else if (this.phase === "press") {
                if (!this.seen) return this.checkTimeout(now, ticksPerMs, "key");
                if (this.until === 0) this.until = now + this.hold * ticksPerMs;
                if (now < this.until) return;
                this.machine.keyboard.onkeyup(this.code);
                if (this.shift) this.machine.keyboard.onkeyup("ShiftLeft");
                this.phase = "release";
                this.seen = false;
                this.since = now;
                return;
            } else if (this.phase === "release") {
                // Programs often stop scanning a key's column once they have
                // taken it, so the wait for the release is capped.
                if (!this.seen && now - this.since <= RELEASE_WAIT_MS * ticksPerMs) return;
            }
            this.phase = "next";
            if (this.index >= this.tokens.length) {
                this.done = true;
                return;
            }
            const token = this.tokens[this.index++];
            if (token === SHOT_MARK) {
                this.shoot();
            } else if (token.startsWith("*")) {
                const ms = parseInt(token.slice(1), 10);
                if (!Number.isFinite(ms) || ms < 0) throw new Error(`bad delay in input: ${token}`);
                this.phase = "wait";
                this.until = now + ms * ticksPerMs;
            } else {
                ({ code: this.code, shift: this.shift, hold: this.hold } = parseKey(token));
                if (this.shift) this.machine.keyboard.onkeydown("ShiftLeft");
                this.machine.keyboard.onkeydown(this.code);
                this.phase = "press";
                this.seen = false;
                this.since = now;
                this.until = 0;
                return;
            }
        }
    }

    private checkTimeout(now: number, ticksPerMs: number, what: string): void {
        if (now - this.since <= KEY_TIMEOUT_MS * ticksPerMs) return;
        throw new Error(
            `${what} ${this.code} (input token ${this.index}) not read by the program in ${KEY_TIMEOUT_MS} ms`,
        );
    }
}

export function splitInput(input: string | undefined): string[] {
    return (input ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
}
