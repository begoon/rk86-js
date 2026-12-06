# Игра Клад, версия 1.4: KLAD.RK vs KLAD.RKR

Two catalog entries of «Клад» 1.4 (Пуйсис-Пуйше Э.И., Рига, 1987):

| File     | Range     | Checksum | E6 marker |
|----------|-----------|----------|-----------|
| KLAD.RK  | 0000–334F | 859D     | no        |
| KLAD.RKR | 0000–334F | 8AA2     | no        |

**Outcome:** KLAD.RKR is kept, KLAD.RK was removed, and the «differs
by one byte» remark was dropped from KLAD.RKR's description. No bytes
were changed.

## The difference

One byte, at 11CB: `C2` in KLAD.RKR, `BD` in KLAD.RK. It is the low
byte of the screen base in the game's only drawing routine:

```
11C4  PUSH PSW / PUSH D / PUSH H
11C7  CALL 01A0          ; character code -> 019E (table at 01B2)
11CA  LXI  H,77C2        ; KLAD.RK: LXI H,77BD
11CD  LXI  D,004E        ; 78 bytes per row
11D0  ...                ; add B rows (B clamped to 0..24)
11E1  ...                ; add column C (clamped to 0..63)
11EB  LDA  019E / MOV M,A
```

The routine is called 25 times (0178–153C). Nothing else in the
program loads or stores screen memory, so the whole game field is
drawn through it. The title page is printed through the monitor and
is the same in both files.

## Effect

77C2 is the top-left corner of the visible screen (where the monitor's
row 0, column 0 is). With 77BD the whole field is drawn 5 columns to
the left, into the left margin that a TV usually cuts off. The field
moves as one piece, so the game itself plays the same; in the
emulator, which shows the margin, it just looks shifted (the catalog
screenshots show this).

The same −5 shift was found in PACMAN.RK (fixed, see PACMAN-FIX.md)
and PITON.RK (removed, see PITON-comparison.md). All three are `.RK`
copies, so they probably come from one source.

**Later finding:** LOMAZE.RK, a Партнёр-01.01 port of MAZE.GAM (VG75 at
D800, keyboard ВВ55 at D900), clears the screen from 77BD as well, so
the −5 shift is most likely Партнёр's screen origin rather than damage
(see MAZE-comparison.md). This is an inference from the files.

## Verification

Byte comparison of the two files and disassembly of the drawing
routine and its callers.
