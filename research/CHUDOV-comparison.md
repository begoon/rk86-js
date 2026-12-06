# CHUDOV.RK on Radio-86RK: field at 77BD, targets placed by the monitor

| File      | Range     | Title screen |
|-----------|-----------|--------------|
| CHUDOV.RK | 1100–14C0 | «!**! ЧУДОВИЩЕ !**!», then СКОРОСТЬ (0..9), СИЛА (1..9, N), НАПРАВЛЕНИЯ (4,8) |

Nothing is patched yet. This note records what the file does and what a
fix would involve.

## Summary

CHUDOV.RK draws its field straight to video memory from 77BD, Партнёр's
screen origin, and places the targets through the monitor. On a
Radio-86RK the two disagree by 5 columns, so the targets are not aligned
with the field. This is the 5-column Партнёр shift of BARMEN.RK,
PACMAN.RK, KLAD.RK, PITON.RK, LOMAZE.RK and RALLI.RK, combined with the
monitor-placed objects seen in ZMEYA.RK (see RALLI-comparison.md and
ZMEYA-comparison.md).

## The field: origin 77BD

The `*` border is written directly from `1179 LXI H,77BD` (row 3,
column 3 of the 78×30 buffer) by the fill routine at 1361
(`MVI M,2A`, step B, count E). The Radio-86RK monitor's corner is 77C2
(76D0 + 3·78 + 8).

Other direct screen addresses, to be checked for the same origin:

| Address | Instruction |
|---------|-------------|
| 1179 | `LXI H,77BD` (field border) |
| 1186 | `LXI H,7F0D` |
| 119C | `LXI H,780B` |
| 11A7 | `LXI H,7EBF` |
| 11DF | `LXI H,7E8F` (`MVI M,09`) |
| 11EF | `LXI H,7BD1` (`MVI M,CF`) |
| 1323, 132A | `LDA 77E0`, `LDA 77DE` |
| 1332 | `LXI H,77E1` |
| 138E | `LXI H,7E20` |

## The targets: placed through the monitor

The loop at 11F9 places 120 targets (`MVI D,78`):

1. A random position comes from the shift-register routine at 13DD
   (H = row, L = column).
2. It is printed as `ESC Y` (string at 13F9) plus the row and column
   bytes through F818/F809.
3. The routine at 13F2 reads the cell under the cursor through the
   monitor's cursor address (`LHLD 7600`, `MOV A,M`). If it isn't empty
   the loop retries.
4. The target glyph `7F` is printed.

The status texts are printed with `ESC Y` too (strings at 1369, 13B2,
1464, 1477, 1491).

## What it looks like on Radio-86RK

Game screen captured in the emulator after speed 5, strength 5,
direction 4:

- The field border spans columns 3–66; its inside is columns 4–65.
- The targets fill columns 8–71, 5 columns to the right. Some land
  outside the right border at 67–71, including next to the status line
  at the top.
- The field's left strip, columns 4–7, never gets a target.
- There is an almost solid vertical line of targets at column 8. Random
  columns outside the monitor's range seem to end up in its column 0,
  screen column 8. On Партнёр that column would be the `*` border, where
  the free-cell check rejects them; here it is inside the field.
- The rows line up: both origins are in row 3. Only the columns are off.

## Not involved

The VG75/DMA display handling: CHUDOV uses no F0–FF codes and no field
attributes, and every frame starts at the start of the buffer.

## Fix (not done)

Change `77BD` → `77C2` at 1179 (file offset 0x007E: `BD` → `C2`; the
instruction `21 BD 77` starts at 0x007D) and add 5 to the other
direct addresses above that are tied to the origin, so that the field
moves under the monitor's coordinates. Each address needs checking,
since some may be absolute positions that already match.

## Verification

Run in the emulator headless (title, the three prompts, the game screen),
disassembly of the field drawing, target placement and random routines.
