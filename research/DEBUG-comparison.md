# Отладчик DP*STF* V2.0: DEBUG.PKI vs DEBUG.RK

| File      | Range     | Checksum | E6 marker |
|-----------|-----------|----------|-----------|
| DEBUG.PKI | 6100–73FF | A68D     | yes       |
| DEBUG.RK  | 6100–73FF | 745B     | no        |

**Outcome:** DEBUG.PKI is kept, DEBUG.RK was removed, and the «differs
by a few bytes» remark was dropped from DEBUG.PKI's description. No
bytes were changed. (DEBUG.PKI's checksum A68D equals MAZE.GAM's by
coincidence; both trailers match the computed sums.)

Both load and start at 6100. 7 bytes differ.

## Партнёр changes in DEBUG.RK (5 bytes)

| Address | DEBUG.PKI | DEBUG.RK | What it is |
|---------|-----------|----------|------------|
| 642A | `08 03` (0308) | `03 03` (0303) | screen top-left as (row, column), read at 653B |
| 65D6 | `LXI H,0308` | `LXI H,0303` | the same value, stored in 749B at start |
| 6548 | `LXI D,1D18` | `LXI D,1D1D` | offset added at 653B before sending `ESC Y` row, column |
| 66EF | `STA 7605` | `STA 760E` | clear the monitor's "key held" flag after waiting for release (66E6) |
| 6409 | `JMP F86C` | `JMP F836` | jump-table entry: exit to the monitor |

- Row 3, column 8 is the top-left of the visible screen on Радио-86РК
  (77C2 = 76D0 + 3·78 + 8). Row 3, column 3 is 77BD, the −5 shift seen
  in PACMAN.RK, PITON.RK, KLAD.RK, LOMAZE.RK and TETRIS2.RK, most likely
  Партнёр-01.01's screen origin (see MAZE-comparison.md). The `ESC Y`
  offset is changed to match (0308 + 1D18 = 0303 + 1D1D = 2020), so the
  cursor commands are the same and the screens look alike.
- On Радио-86РК the monitor's "key held" flag (`pressed_key`) is 7605;
  760E is the high byte of `temp_sp`. A different variable layout fits
  a Партнёр monitor (inference).
- F86C is the monitor's warm start, F836 the cold start; both work.

## Corruption in DEBUG.RK (2 bytes)

| Address | DEBUG.PKI | DEBUG.RK | What it is |
|---------|-----------|----------|------------|
| 6104 | `1B` | `18` | help screen: `1F 1B 59 20 25` = clear, `ESC Y` row 0, column 5 |
| 6178 | `68` («Х») | `6B` («К») | help text «4-ТРАСС. ПЕРЕХОДОВ» |

- At 6104 two bits are flipped: instead of `ESC Y` the help sends `18`
  (cursor right) and prints «Y %» as text. DEBUG.RK's help screenshot
  shows «Y %» at the top left.
- At 6178 one bit is flipped: «ПЕРЕХОДОВ» becomes «ПЕРЕКОДОВ».

## Verification

Byte comparison and disassembly of every differing spot; the help
screen difference is visible in the catalog screenshots.
