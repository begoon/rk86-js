# CHUDOV.RK on Radio-86RK: field at 77BD, targets placed by the monitor

| File      | Range     | Title screen |
|-----------|-----------|--------------|
| CHUDOV.RK | 1100–14C0 | «!**! ЧУДОВИЩЕ !**!», then СКОРОСТЬ (0..9), СИЛА (1..9, N), НАПРАВЛЕНИЯ (4,8) |

Patched on 2026-12-31: see «CHUDOV.RK» in ../PATCHES.md for the changed
bytes. This note describes the original file.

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

## Other faults found while patching

- **The monster is not a fault.** It is stored as `CF` (`MVI M,CF` at 11F2
  and 131A, `CPI CF` at 126B), a VG75 character attribute: a blinking,
  highlighted glyph 4F («О»). The first scan line of its row isn't blanked and
  shows line 1 of the glyph, two dots above the letter, and the last one
  shows line 0, a dash below it. Our emulator used to
  draw C0-EF as blank cells, which made the monster invisible.
- **The game waits for a key.** The routine at 137C calls F81B, then
  `ANI E0` / `JZ`. With no key F81B returns `FF`, so the routine goes on to
  F803, which blocks. The code around it expects a poll: 1252 (`XTHL`)
  repeats the last direction when no known key came, 1428 holds a delay
  computed from the speed, and the loop at 1169 stirs the random generator
  until Enter. Blocking makes every one of these pointless, and the layout
  is always the same.
- **The hero jumps.** 11E7 loads the hero's cell from 142D before anything
  has set it (7C72 in the file), while the first move starts from 7E8F.

## Rules, from the code

- The hero (`09`) pushes a row of blocks (`7F`) shorter than СИЛА + 1.
- The monster moves at random in 4 or 8 directions. If none is free, the
  player wins (1347). Touching it either way loses (1350).
- At time 4000 the player loses with «упадок сил» (1431).
- Enter starts a new game with the same settings, ПС (`0A`) goes back to
  the settings, `S` stops the hero.

## Fix (done)

- 5 added to the direct addresses at 1179, 1186, 119C, 11A7, 11DF, 11EF,
  1323, 132A and 1332. The `7E20` at 138E in the table above is title text
  (` ~`), not an address, and stays.
- The monster stays `CF`. The first version of the patch had `76` («Ж»).
- 137F is `RET`, so 137C returns the F81B code at once. Calling F812
  instead (137D: `1B` -> `12`) also works, but a held key then moves the
  hero only at the monitor's autorepeat rate.
- 11E7 is `NOP`s, so the hero is drawn at its starting cell.

## Verification

Original: headless run (title, the three prompts, the game screen) and
disassembly. Patched: automatic runs without keys, with a held key and with
random keys at several speeds and in both direction modes; being caught,
winning with blocks poked around the monster, Enter and ПС. Not tested on
real hardware.
