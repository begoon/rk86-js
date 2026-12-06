# ZMEYA.RK on Radio-86RK: field shifted by 4, food placed by the monitor

| File     | Range     | Title screen |
|----------|-----------|--------------|
| ZMEYA.RK | 0000–083F | «Игровая программа <ЗМЕЯ>», СКБ ФКР РРТИ *DESIGN*, 1986 |

Nothing is patched yet. This note records what the file does and what a
fix would involve.

## Summary

ZMEYA.RK draws its walls and title 4 columns to the left of where the
Radio-86RK monitor puts its text, but places the food through the
monitor. The two disagree by 4 columns, so some food lands outside the
field. This is not the 5-column Партнёр shift (77BD) of BARMEN.RK,
PACMAN.RK, KLAD.RK, PITON.RK, LOMAZE.RK and RALLI.RK (see
RALLI-comparison.md); the machine the game was written for isn't known.

## Direct screen addresses: origin 77BE

The game writes straight to video memory assuming the screen starts at
77BE (row 3, column 4 of the 78×30 buffer). The Radio-86RK monitor's
corner is 77C2 (76D0 + 3·78 + 8).

| Address | Instruction | What it is |
|---------|-------------|------------|
| 05D2 | `LXI H,77BE` | game field (walls), columns 4–63 |
| 05EB | `LXI H,7AE5` | snake start |
| 05F1 | `LXI H,7B81` | snake start |
| 0230 | `LXI H,77BB` | scan that counts `(`/`)` bytes up to 7FFF |
| 05C0 | `LXI H,7860` | title picture (drawn by the routine at 0300) |

## Food placed through the monitor

Food items `()` are printed with the monitor's `ESC Y` cursor positioning
(F818), after checking with F821 that both cells are free (0672–06A4):

- The string at 01F6 is `1B 59 <row> <col>`, then `08 28 29` (cursor
  left, `()`).
- The random position comes from 0630: row 2–22, column 2–59
  (`MVI A,14` / `MVI A,39`, then `ADI 22`).
- The monitor counts columns from 77C2, so the food lands at screen
  columns about 9–68. The inside of the field is columns 6–61 (walls at
  4–5 and 62–63).

Result:

- Some food lands outside the right wall. In the game screen captured in
  the emulator, items sit at columns 66–69, past the wall, where the
  snake can't reach them.
- Columns 6–8 at the left of the field never get food.

On the machine the game was written for, the monitor's home and 77BE
were presumably the same place, and the food fell inside the walls.

## Likely gameplay effect (inferred, not tested)

The routine at 022D counts `(`/`)` bytes from 77BB to the end of video
memory, so it includes food outside the walls. If the game ends a level
when that count reaches zero, a level with unreachable food can never be
finished.

## Not involved

- The VG75/DMA display handling: ZMEYA uses no F0–FF codes and no field
  attributes, and every frame starts at the start of the buffer.
- Ports: ZMEYA writes nothing to D800/D900, so the VG75 Reset problem of
  RALLI.RK doesn't apply.

## Fix (not done)

Add 4 to the direct screen addresses above (77BE, 77BB, 7AE5, 7B81, and
maybe 7860 for the title) so that the field lines up with the monitor's
coordinates. Other direct addresses, if any, need checking in the same
way. This is a handful of bytes, closer to BARMEN.RK's fix than to
PACMAN-FIX.md.

## Verification

Run in the emulator headless (title screen and the game screen after
Space), disassembly of the drawing, placement and counting routines.
