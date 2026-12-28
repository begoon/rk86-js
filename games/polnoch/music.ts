// The tunes for play_slice in polnoch.asm: 4 bytes a slice.
const CPU = 1_777_777, LOOP = 40, SLICE = 0.125;
const names = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const frequency = (note: string) => {
    const [, name, octave] = note.match(/^([A-G]#?)(\d)$/)!;
    return 440 * 2 ** ((names.indexOf(name) - 9) / 12 + +octave - 4);
};
// Ticks a pulse adds to the loop.
const upper = (w: number) => 30 + 15 * w, lower = (w: number) => 42 - 10 + (25 + 15 * w) / 2;
export function slice(high: string, low: string, w1: number, w2: number) {
    const T1 = CPU / frequency(high), half = CPU / frequency(low) / 2;
    const p1 = Math.round((T1 * (1 - lower(w2) / half) - upper(w1)) / LOOP), p2 = Math.round((half * (1 - upper(w1) / T1) - lower(w2)) / LOOP);
    const n = Math.round((SLICE * CPU) / half);
    if (p1 < 2 || p1 > 255 || p2 < 2 || p2 > 255 || n > 255) throw new Error(`out of range: ${high} ${low}`);
    return [p1, p2, n, (w1 << 4) | w2];
}
// A bar is 8 eighths of two slices; "-" holds the note, which fades.
function tune(bars: [melody: string, chord: string][]) {
    const out: number[] = [];
    let note = "", age = 0;
    for (const [melody, chord] of bars) {
        const notes = melody.split(" "), bass = CHORDS[chord].split(" ");
        if (notes.length !== 8) throw new Error(`not 8 eighths: ${melody}`);
        notes.forEach((name, i) => {
            if (name !== "-") { note = name; age = 0; }
            for (const w2 of [7, 4]) out.push(...slice(note, bass[i % bass.length], FADE[Math.min(age++, FADE.length - 1)], w2));
        });
    }
    return out;
}
const FADE = [13, 10, 8, 7, 6, 5, 4, 3];
const CHORDS: Record<string, string> = {
    Am: "A2 E3 A3 E3", F: "F2 C3 F3 C3", E: "E3 B2 G#3 B2", Dm: "D3 A2 F3 A2", C: "C3 G2 E3 G2", G: "G2 D3 G3 D3", A: "A2 E3 C#4 E3",
};
export const tuneTitle = tune([
    ["E5 - - D5 C5 - B4 -", "Am"], ["A4 - - B4 C5 - A4 -", "Am"], ["A4 - C5 - F5 - E5 -", "F"], ["E5 - D5 - B4 - G#4 -", "E"],
    ["E5 - - D5 C5 - B4 -", "Am"], ["A4 - D5 - F5 - - E5", "Dm"], ["D5 - C5 - B4 - G#4 -", "E"], ["A4 - - - A4 - - -", "Am"],
    ["G4 - C5 - E5 - G5 -", "C"], ["F5 - - E5 D5 - B4 -", "G"], ["C5 - - D5 E5 - C5 -", "Am"], ["B4 - - C5 B4 - G#4 -", "E"],
    ["A4 - C5 - F5 - A5 -", "F"], ["A5 - G5 - F5 - D5 -", "Dm"], ["E5 - - D5 C5 - B4 -", "E"], ["A4 - - - - - - -", "Am"],
]);
// The same beginning in the major.
export const tuneEnd = tune([["E5 - - D5 C#5 - E5 -", "A"], ["A5 - - - - - - -", "A"]]);
