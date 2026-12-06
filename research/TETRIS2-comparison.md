# Игра Тетрис: TETRIS2.RK vs TETR2.GAM

| File       | Range     | Checksum | E6 marker |
|------------|-----------|----------|-----------|
| TETRIS2.RK | 0000–0C8D | C672 → D07C after the fix | no |
| TETR2.GAM  | 0000–0C61 | D482     | yes       |

**Outcome:** TETRIS2.RK was patched (2 bytes) and TETR2.GAM was removed.
TETRIS2.RK is a reworked version of the same game with several fixes;
its only problem was the glass drawn 5 columns to the left. TETR2.GAM
was also listed in the catalog as «Игра Теннис».

161 bytes differ, most of them the title picture and saved values.

## What TETRIS2.RK changes

| Where | TETR2.GAM | TETRIS2.RK |
|-------|-----------|------------|
| 0000 | `JMP 0470` | `JMP 0C63` (added routine, see below) |
| 069A, key read in the game loop | `CALL F81B` | `CALL 0C79` |
| 07DE, rows checked for full lines | `MVI C,10` (16) | `MVI C,12` (18) |
| 0834, speed-up limit | `CPI 0A / JZ 083C` | `CPI 0A / JC 083C` |
| 00CF–0216, title picture | «TETRIS» made of `7F` | «ТЕТРИС» made of `17` |

### 0C63: 16 KB support

```
0C63  CALL F830          ; memory top
0C66  MOV A,H / CPI 75
0C69  JZ 0470            ; 32 KB: start
0C6C  LXI H,0026 / MVI M,38
0C71  MVI L,2D / MVI M,3D
0C75  JMP 0470
```

On a 16 KB machine (screen at 36D0) it moves the two screen pointers
0025 and 002C down by 4000h by rewriting their high bytes.

### 0C79: slower key repeat

```
0C79  CALL F81B / CPI FF / RZ / CPI 20 / RZ
0C82  MOV B,A / LXI H,0FFF / (count down) / MOV A,B / RET
```

After any key except Space it waits a while, so moving and turning do
not repeat too fast.

### 07DE: line clearing covers the whole glass

The routine scans up from the bottom row (pointer 002C) with C = rows
left; on a full row (20 cells of `17`) it copies every row above down
by one, C times. The glass is 18 rows high (counted in the emulator),
so C must be 18 (`12`). TETR2.GAM has 16, so the two top rows are
never checked and are not shifted down when a line clears.

### 0834: speed-up

Each cleared line subtracts 3 from the delay 002A until the limit 10.
The level sets the starting delay to 01, 1E, 50, 78, A0 or C8.
TETR2.GAM stops only on exactly 10, which only A0 ever reaches: from
every other level the delay goes past 10, wraps below zero to about
FE (the slowest speed) and starts again; on level 01 the game becomes
very slow after the first line. TETRIS2.RK stops once it is below 10.

## The bug in TETRIS2.RK (fixed)

The glass position comes from two pointers: 0025 (top-left) and 002C
(bottom). TETR2.GAM has `787C` and `7DA1`; TETRIS2.RK had `7877` and
`7D9C`, 5 lower. The help text and «РЕКОРД» are printed through the
monitor and stay in place, so the left wall ran into them («ПРОБЕЛ -
ВНИЗ» erased the wall on its row). This is the −5 shift also seen in
PACMAN.RK, PITON.RK, KLAD.RK and LOMAZE.RK, most likely Партнёр's screen
origin (see MAZE-comparison.md). No other screen address differs
between the two files.

Patch (file offset = address + 4):

| Address | File offset | Was  | Now  |
|---------|-------------|------|------|
| 0025    | 0x0029      | `77` | `7C` |
| 002C    | 0x0030      | `9C` | `A1` |

The high bytes are unchanged, so the 16 KB branch still works. The
trailer keeps its form `00 E6 sumH sumL`; the checksum changes from
`C672` to `D07C`.

## Saved values

- 0003–0022: screen cells of the falling piece. TETRIS2.RK's are in
  39xx, so it was saved on a 16 KB machine; they are set again for each
  new piece.
- 03A3: record (TETR2.GAM 0148, TETRIS2.RK 0000); 03F1: score;
  046F: counter of cleared lines.

## Verification

`bun src/lib/terminal/rk86_terminal.ts --headless … static/files/TETRIS2.RK`:

- after level 0 and ВК the glass is in the same place as in TETR2.GAM
  and the text no longer touches it;
- dropping pieces with Space stacks them inside the glass up to the top,
  then «ИГРА ОКОНЧЕНА … РЕКОРД: 0007»;
- the catalog game screenshot was retaken.

The 16 KB branch and the line clearing were not exercised in the
emulator (it is a 32 KB machine; no line was completed).
