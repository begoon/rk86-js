# PACMAN.RK: screen addresses shifted by 5

The catalog has two versions of «Игра Pacman»:

| File       | Range     | Checksum   | E6 marker |
|------------|-----------|------------|-----------|
| PACMAN.GAM | 6000–71B6 | 930D       | yes       |
| PACMAN.RK  | 6000–75FF | 6F76 → 4248 after the fix | no |

## Same game, different builds

The maze, the strings and the structure are the same, but the code is
reorganised throughout: 2,894 of the 4,535 shared bytes differ. PACMAN.RK
is a reassembled later version, not a byte patch of PACMAN.GAM.

PACMAN.GAM is titled «PACMAN-87», keeps a 4-digit score and starts with
3 lives. PACMAN.RK is about 1 KB larger and adds:

- a «BEST REZULT:» line with the best score (kept at 75CB–75CF);
- a 5-digit score;
- Ctrl+C at the «YOUR RANG(0-9)?» prompt exits to the monitor (F836);
- Space at the prompt keeps the default rank;
- P pauses the game until C is pressed.

## The bug

On the standard monitor the screen's top-left corner is 77C2
(76D0 + 3·78 + 8). The maze and the labels are printed through the
monitor (F818), so they land in the right place. The game logic reads and
writes video memory directly, and in PACMAN.RK every such address is
5 lower than in PACMAN.GAM:

| PACMAN.GAM | PACMAN.RK | What it is |
|------------|-----------|------------|
| 793A       | 7935      | lives digit after «ATT.-» |
| 7D0D       | 7D08      | Pacman start |
| 7A4C–7A52  | 7A47–7A4D | ghost starts |
| 7A6E–7A71  | 7A69–7A6C | score digits (RK: 7A68–7A6C, 5 digits) |
| 7ACF, 7B07 | 7ACA, 7B02 | tunnel-edge checks (split `CPI` on L and H) |
| 7ACE, 7B08 | 7AC9, 7B03 | tunnel exits |
| 7AE8–7AEE, 7B87 | 7AE3–7AE9, 7B82 | cells cleared at start |
| 7BF3       | 7BEE      | screen pointer stored at 75F0 at start |

The program was apparently adapted for a monitor whose screen starts at
77BD (3 columns of left margin instead of 8), like LESTN.RK
(see [LESTN-LESTN1-DROP.md](LESTN-LESTN1-DROP.md)). None of the monitor
ROMs in `static/files` has that layout.

Symptoms on the standard monitor:

- the lives digit overwrites the «A» of «ATT.-», shown as «@TT.-»;
- the game draws Pacman 5 cells left of the «O» printed with the maze, so
  two «O» are visible; ghosts and walls are out of step with the maze;
- the best-score code copies maze characters («---+») instead of digits.

**Later finding:** LOMAZE.RK, a Партнёр-01.01 port of MAZE.GAM (VG75 at
D800, keyboard ВВ55 at D900), clears the screen from 77BD as well, so
the −5 shift is most likely Партнёр's screen origin rather than damage
(see MAZE-comparison.md). This is an inference from the files.

## The fix

5 is added to every direct screen address: 40 instruction operands
(`LXI`, `LDA`, `STA`) and 2 split HL comparisons
(`MOV A,L / CPI lo / RNZ / MOV A,H / CPI hi`). Only the low byte changes
in each, so 42 bytes in all. They were found by disassembling the code and
taking every 16-bit operand in 77B0–7FFF, then checked against the
matching addresses in PACMAN.GAM.

Offset in file = address − 6000 + 4.

| Address | File offset | Was | Now |
|---------|-------------|-----|-----|
| 6014 | 0x0018 | `EE` | `F3` |
| 662F | 0x0633 | `35` | `3A` |
| 6639 | 0x063D | `35` | `3A` |
| 6650 | 0x0654 | `E3` | `E8` |
| 6653 | 0x0657 | `E5` | `EA` |
| 6656 | 0x065A | `82` | `87` |
| 6659 | 0x065D | `E7` | `EC` |
| 665C | 0x0660 | `E9` | `EE` |
| 665F | 0x0663 | `08` | `0D` |
| 667D | 0x0681 | `47` | `4C` |
| 6851 | 0x0855 | `6C` | `71` |
| 6861 | 0x0865 | `6C` | `71` |
| 6879 | 0x087D | `35` | `3A` |
| 68A1 | 0x08A5 | `6C` | `71` |
| 68A4 | 0x08A8 | `6B` | `70` |
| 68B4 | 0x08B8 | `6B` | `70` |
| 68BA | 0x08BE | `6B` | `70` |
| 68BD | 0x08C1 | `6A` | `6F` |
| 68CD | 0x08D1 | `6A` | `6F` |
| 68D1 | 0x08D5 | `35` | `3A` |
| 68D5 | 0x08D9 | `35` | `3A` |
| 68DA | 0x08DE | `6A` | `6F` |
| 68DD | 0x08E1 | `69` | `6E` |
| 68ED | 0x08F1 | `69` | `6E` |
| 68F3 | 0x08F7 | `69` | `6E` |
| 68F6 | 0x08FA | `68` | `6D` |
| 6901 | 0x0905 | `68` | `6D` |
| 697B | 0x097F | `82` | `87` |
| 6985 | 0x0989 | `82` | `87` |
| 6A3A | 0x0A3E | `35` | `3A` |
| 6A3E | 0x0A42 | `35` | `3A` |
| 6A76 | 0x0A7A | `35` | `3A` |
| 6A7A | 0x0A7E | `35` | `3A` |
| 70D9 | 0x10DD | `47` | `4C` |
| 70EE | 0x10F2 | `49` | `4E` |
| 7104 | 0x1108 | `4B` | `50` |
| 7119 | 0x111D | `4D` | `52` |
| 7130 | 0x1134 | `CA` | `CF` |
| 7139 | 0x113D | `03` | `08` |
| 7142 | 0x1146 | `02` | `07` |
| 714B | 0x114F | `C9` | `CE` |
| 7177 | 0x117B | `68` | `6D` |

The trailer keeps its form `00 E6 sumH sumL`; the checksum changes from
`6F76` to `4248`.

## Verification

Emulator runs on the patched file
(`bun src/lib/terminal/rk86_terminal.ts --headless --timeout N --screen out.txt --input "…" static/files/PACMAN.RK`):

- `*3000,Digit5,*6000`: «ATT.-2», ghosts leave the pen and move in the
  corridors, one Pacman; the same as PACMAN.GAM.
- `*3000,Digit5,*3000,KeyP,*6000`: the screen differs from a run without
  P, so the pause works.
- `*3000,Digit5,*1500,ArrowLeft,*4000,ArrowRight,*6000,ArrowLeft,*40000`:
  the score «10» shows next to the maze, after game over the screen shows
  «BEST REZULT: 10» and 75CB–75CF holds `00 00 00 31 30`. The unpatched
  file stores `2D 2D 2D 2B 00` («---+») there.

PACMAN.GAM is kept unchanged as the original «PACMAN-87».
