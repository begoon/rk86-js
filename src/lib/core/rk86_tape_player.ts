// Plays the bytes of a tape file back as the signal at the tape input
// (bit 4 of port C). The position comes from the CPU tick counter, so the
// speed is right in turbo mode too, and a paused machine pauses the tape.

const SYNC = 0xe6;
// Zero bytes before the first sync byte.
const LEADER = 256;
// Zero bytes after the last byte: the program sees the end of its last bit.
const TRAILER = 2;
// A bit is two halves, the inverted level and then the bit itself. The
// Monitors of the RK and the Apogey write halves of 767 to 826 ticks; the
// Mikrosha's are longer (Computer.tape_half_bit_ticks).
export const HALF_BIT_TICKS = 800;

// What is on the tape for a file: the leader, the sync byte and the rest.
// Files saved by the emulator start with E6; .rk files mostly leave it out.
export function tape_image(content: ArrayLike<number>): number[] {
    let start = 0;
    while (start < content.length && content[start] === 0) start += 1;
    const has_sync = content[start] === SYNC;
    const data = Array.from(content).slice(has_sync ? start + 1 : 0);
    return [...new Array(LEADER).fill(0), SYNC, ...data, ...new Array(TRAILER).fill(0)];
}

// Why a file can't be played, or undefined when it can.
export function tape_file_problem(content: ArrayLike<number>): string | undefined {
    if (content.length === 0) return "файл пуст";
    if (String.fromCharCode(...Array.from(content).slice(0, 4)) === "RIFF") {
        return "это звукозапись WAV, а нужен файл с байтами ленты (.bin, .rk, .gam, .pki)";
    }
    return undefined;
}

export class TapePlayer {
    readonly length: number;
    private readonly image: number[];

    constructor(
        content: ArrayLike<number>,
        private readonly start_ticks: number,
        private readonly half_bit_ticks = HALF_BIT_TICKS,
    ) {
        this.image = tape_image(content);
        // Without the leader and the trailer.
        this.length = this.image.length - LEADER - TRAILER;
    }

    // The level at the tape input, or undefined when the tape has ended.
    level(ticks: number): number | undefined {
        const half = Math.floor((ticks - this.start_ticks) / this.half_bit_ticks);
        const byte = this.image[half >> 4];
        if (byte === undefined) return undefined;
        const bit = (byte >> (7 - ((half >> 1) & 7))) & 1;
        return half & 1 ? bit : bit ^ 1;
    }

    ended(ticks: number): boolean {
        return ticks - this.start_ticks >= this.image.length * 16 * this.half_bit_ticks;
    }

    // Bytes played so far, from the first sync byte on.
    played(ticks: number): number {
        const bytes = Math.floor((ticks - this.start_ticks) / (16 * this.half_bit_ticks)) - LEADER;
        return Math.max(0, Math.min(this.length, bytes));
    }
}
