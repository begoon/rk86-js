type KeyValue = number | string;

export interface SequenceAction {
    keys: KeyValue | KeyValue[] | string;
    duration: number;
    action: "press" | "down" | "up" | "pause";
}

export function monitor_go_sequence(address: number): SequenceAction[] {
    const digits = [...address.toString(16).toUpperCase()].map((c) => (c >= "0" && c <= "9" ? `Digit${c}` : `Key${c}`));
    return ["KeyG", ...digits, "Enter"].map((keys) => ({ keys, duration: 100, action: "press" }));
}

function normalizeKeys(keys: KeyValue | KeyValue[] | string): KeyValue[] {
    if (typeof keys === "number") return [keys];
    if (Array.isArray(keys)) return keys;
    // string: split by comma or space, trim, filter empty
    return keys.split(/[,\s]+/).map((s) => s.trim()).filter(Boolean);
}

export function convert_keyboard_sequence(sequence: SequenceAction[]): SequenceAction[] {
    const queue: SequenceAction[] = [];
    sequence.forEach(({ keys: keys_, duration, action }) => {
        const keys = normalizeKeys(keys_);
        if (action === "press") {
            keys.forEach((key) => {
                queue.push({ keys: [key], duration, action: "down" });
                queue.push({ keys: [key], duration, action: "up" });
            });
        } else {
            queue.push({ keys, duration, action });
        }
    });
    return queue;
}

export interface KeyReceiver {
    onkeydown(code: string): void;
    onkeyup(code: string): void;
    reset(): void;
}

// Types a key sequence on the CPU clock. Wall-clock timers lose keys when the
// CPU runs slower than real time (a background tab, a busy computer): a key
// goes down and up before the monitor polls the keyboard. Call tick() from
// the runner's on_batch_complete.
export class KeyboardInjector {
    private events: { at_ticks: number; action: "down" | "up"; codes: string[] }[] = [];
    private held = new Set<string>();

    constructor(
        private keyboard: KeyReceiver,
        private clock: { total_ticks: number; TICKS_PER_WALL_MS: number },
        private key_code: (key: KeyValue) => string = String,
    ) {}

    get pending(): boolean {
        return this.events.length > 0;
    }

    // Replaces a sequence that is still being typed.
    inject(commands: SequenceAction[]): void {
        this.cancel();
        let at_ticks = this.clock.total_ticks;
        for (const { keys, duration, action } of convert_keyboard_sequence(commands)) {
            if (action === "down" || action === "up") {
                this.events.push({ at_ticks, action, codes: (keys as KeyValue[]).map(this.key_code) });
            }
            at_ticks += +duration * this.clock.TICKS_PER_WALL_MS;
        }
    }

    tick(): void {
        if (!this.pending) return;
        // The page releases all keys when it loses focus; hold ours down.
        this.held.forEach((code) => this.keyboard.onkeydown(code));
        while (this.pending && this.events[0].at_ticks <= this.clock.total_ticks) {
            const { action, codes } = this.events.shift()!;
            for (const code of codes) {
                if (action === "down") {
                    this.held.add(code);
                    this.keyboard.onkeydown(code);
                } else {
                    this.held.delete(code);
                    this.keyboard.onkeyup(code);
                }
            }
        }
        if (!this.pending) this.held.clear();
    }

    cancel(): void {
        if (!this.pending) return;
        this.events = [];
        this.held.clear();
        this.keyboard.reset();
    }
}
