# Игра Питон: PITON.GAM vs PITON.RK

Two catalog entries of «Игра Питон»:

| File      | Range     | Checksum | E6 marker |
|-----------|-----------|----------|-----------|
| PITON.GAM | 1100–12FF | DA47     | yes       |
| PITON.RK  | 1100–1289 | 31B3     | no        |

**Outcome:** PITON.GAM is kept, PITON.RK was removed. The code is the
same; PITON.RK has every screen address 5 too low, which breaks the
length counter. No bytes were changed.

## Layout

Both load at 1100 and start there. PITON.GAM runs to 12FF; everything
after 128D is zero padding. PITON.RK ends at 1289. Only 14 bytes
differ.

## 1. Screen addresses 5 lower in PITON.RK

The top-left corner of the visible screen is 77C2 (where the monitor's
`ESC Y` row 0, column 0 lands). PITON.GAM uses it; PITON.RK uses 77BD.

| Address | What | PITON.GAM | PITON.RK |
|---------|------|-----------|----------|
| 113D | top-left corner of the border | `LXI H,77C2` | `LXI H,77BD` |
| 114A | bottom border (row 24, 77C2 + 24·78) | `LXI H,7F12` | `LXI H,7F0D` |
| 1166 | starting position of the snake | `LXI H,7EE2` | `LXI H,7EDD` |
| 11F4 | last digit of the length counter | `LXI H,77E7` | `LXI H,77E2` |

The same −5 shift was found in PACMAN.RK (see PACMAN-FIX.md).

**Later finding:** LOMAZE.RK, a Партнёр-01.01 port of MAZE.GAM (VG75 at
D800, keyboard ВВ55 at D900), clears the screen from 77BD as well, so
the −5 shift is most likely Партнёр's screen origin rather than damage
(see MAZE-comparison.md). This is an inference from the files.

- **Border.** In PITON.RK the box starts at VG75 column 3 instead of 8,
  inside the left margin that a TV usually cuts off. The emulator
  shows it, so it just looks shifted left.
- **Length counter.** The string at 125F is `07 1B 59 20 3A` followed
  by « ДЛИНА - 000 »: row 0, column 26, i.e. it starts at 77DC and its
  last «0» is at 77E7. The code at 11F4 counts in that cell (`INR M`,
  wrapping `3A` to `30` with a carry to the left). PITON.RK counts in
  77E2, the space after «ДЛИНА», so the digits never change and the
  label character goes up by one per segment. The catalog screenshot
  of PITON.RK shows «ДЛИНА'- 000»: the space (20) incremented seven
  times is «'» (27).

## 2. Variables and settings

| Address | What | PITON.GAM | PITON.RK |
|---------|------|-----------|----------|
| 111E | low byte of the speed delay (`MVI C,..`) | `FF` | `EF` |
| 1284 | segments added per food item (only read, at 11CA) | `04` | `07` |
| 1285–1286 | random generator state | `E92C` | `0001` |
| 1287–128A | tail/head pointers into the body ring buffer 1400–16FF | saved values | saved values |

- The delay is `4000h − 6·256·speed + C`, so 16 more or fewer steps
  out of about 16 000 make no visible difference.
- 1285 in PITON.GAM is evidently saved after a game; `0001` in
  PITON.RK looks like the initial value. Either works as a seed.
- The pointers are re-initialised at start (1287 copied to 1289 at
  116E) and both files keep them inside the 1400–16FF ring.

## Verification

Byte comparison and side-by-side disassembly of the whole program.
The length-counter bug is visible in PITON.RK's catalog screenshot.
