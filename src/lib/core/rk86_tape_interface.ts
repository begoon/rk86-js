export interface TapeInterface {
    write_bit(bit: number): void;
    // The level at the tape input, or undefined when no tape is playing.
    read_bit?(): number | undefined;
}
