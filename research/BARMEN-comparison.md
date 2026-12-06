# Игра Бармен: BARMEN.RK vs TAPPER.GAM

Two catalog entries of «Бармен» (ALG, Интеграл/Коломна, 1988):

| File | Range | Title screen |
|---|---|---|
| BARMEN.RK | 0000–0E8F | VERSION "R-86" 16/32 K |
| TAPPER.GAM | 0000–0FFF | MOBILE VERSION 1.5 77C2/4E |

**Outcome:** both are kept. They are two builds of the same program.
BARMEN.RK was patched (1 byte); see PATCHES.md.

## Same source, reassembled

0000–011F is identical. After that, TAPPER.GAM has inserted code, and
its blocks are shifted by +109 to +265 bytes. That is why the plain
8-byte shingle score is only 0.37. An instruction-level diff with
absolute addresses masked out shows the same program with these
changes.

## TAPPER.GAM finds the screen itself

The routine at 0120 (60 instructions, not in BARMEN.RK) works like
this:

1. It clears the screen and prints marker characters through the
   Monitor (F809).
2. It scans memory for them (from 1089 upward).
3. It stores the screen origin at 0E85 and the line width at 0E8E.

The title shows the result: «77C2/4E» is origin 77C2 and 78
columns. About 20 places where BARMEN.RK uses a fixed screen offset
(`LXI D,…`, `LXI H,…`, `LXI B,…`) instead compute it from the measured
width (`LDA 0E8E / SUI 03`, `ADI 03`, `MOV L,A` …).

Other differences:

- The default «BARMEN GIVE» key is HOME instead of ↓.
- The sound routine is bracketed by DI/EI.
- There is an extra key check (`CPI 7B`).

The file was saved after a run (the found values 77C2/4E are in it)
and is a full 4K block.

## BARMEN.RK: wrong origin for 32K

At 062C BARMEN.RK calls F830 (top of memory). If bit 14 of the result
is set (32K), it takes 77BD as the screen origin, otherwise 37C2. The
standard visible origin is 77C2 (row 3, column 8 of the 76D0 frame).
The 16K value 37C2 agrees with that, and so does TAPPER.GAM's
measurement. 77BD is 5 too low, the same shift as in PACMAN.RK and
LESTN.RK.

Effect: the play field is drawn 5 columns left (starting at column 3
of the frame, inside the margin that a real monitor usually hides),
while SCORE, printed through the Monitor, stays put.

Patch: 0633 `BD` → `C2`. After it, the emulator play screen matches
TAPPER.GAM character for character in layout. Only the customers'
positions differ, because they move at random.
