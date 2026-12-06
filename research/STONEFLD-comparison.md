# STONEFLD.RK on Radio-86RK: Партнёр field, header placed by the monitor

| File        | Range     | Title screen |
|-------------|-----------|--------------|
| STONEFLD.RK | 0000–092F | «*** STONEFIELD ***  DEVILS:  TIME:00  GEAR:  RATE:» above the field |

Nothing is patched yet. This note records what the file does and what a
fix would involve.

## Summary

STONEFLD.RK is another Партнёр-origin program (77BD, 5 columns left of
the Radio-86RK monitor's 77C2), like BARMEN.RK, PACMAN.RK, KLAD.RK,
PITON.RK, LOMAZE.RK, RALLI.RK and CHUDOV.RK (see RALLI-comparison.md and
CHUDOV-comparison.md). The field is consistent with itself, but the
header line is placed through the monitor while the game reads and
writes some header cells directly, so the two disagree by 5 columns. It
also writes to D903, as RALLI.RK does.

## The field: consistent, shifted

The border is written straight to video memory at Партнёр-origin
addresses, and the stones are written directly too:

| Address | Instruction | What it is |
|---------|-------------|------------|
| 010B, 0110 | `LXI H,780B` / `780C` | top border, row 4 column 3 |
| 011C | `LXI H,784A` | row 4 column 66 |
| 0128 | `LXI H,7F4B` | bottom border |
| 0134 | `LXI H,7F0D` | row 27 column 3 |
| 0139 | `LXI H,7EBF` | |
| 00A6 | `LXI H,785A` | |
| 02F3, 0483 | `LXI H,780A` | |
| 0760 | `LXI H,77BC` | row 3 column 2 |

The field spans columns 3–66 where the monitor's window is 8–71, but
nothing inside it is misaligned: the stones always sit inside the
border. That is why the catalog captures look clean.

## The header: placed by the monitor, used directly

- The labels and the three input prompts go through the monitor with
  `ESC Y`: strings at 0554, 0559 and 055E put the cursor in row 0,
  columns 30, 51 and 61 (after DEVILS:, GEAR: and RATE:). The monitor
  counts columns from 77C2, so the line lands 5 columns right of where
  the game expects it: on screen it spans columns 9–68, past the field's
  right border at 66.
- TIME digits: the routine at 07C0 (`LXI H,77E6`, carrying into 77E5)
  writes them to columns 43–44. On Радио-86РК those cells hold the
  first two letters of the `TIME:` label (columns 43–47), so the running
  clock overwrites "TI".
- 77DB (column 33, stored at 0583) and 77E0/77E1 (columns 38–39, read at
  0913/091B) are where the typed DEVILS value would be on Партнёр. Here
  the typed digits land 5 columns further right, so the game would read
  label text or spaces instead (inferred, not confirmed).

Headless runs with Space, Enter, 1, or 5/3/2 with Enter did not get the
game past the prompts, so the game in motion was not seen. A wrong
read-back of the typed values could explain that; this is a guess.

## Writes to D903

0892, 07DF, 07FA and 08A6 write `02`/`03` to D903. On Партнёр D900 is
the keyboard ВВ55 (most likely sound through its port C). On a
Radio-86RK D903 is the VG75 command register, and the chip reads
`02`/`03` as Reset (86rk.ru masks commands with E0h), which stops the
display. This emulator treats only `00` as Reset and ignores these
bytes. See RALLI-comparison.md.

## Not involved

The VG75/DMA display handling: STONEFLD uses no F0–FF codes and no field
attributes, and every frame starts at the start of the buffer.

## Fix (not done)

Add 5 to every direct screen address above, together with 77DB, 77E6
(and its carry into 77E5) and 77E0/77E1, so that the field and the
header cells line up with the monitor. The D903 writes would need the
same treatment as in RALLI.RK: skipped (silent) or redirected to the
Radio-86RK's sound output.

## Verification

Run in the emulator headless (field and header, attempts to answer the
prompts), disassembly of the border, timer, prompt and sound routines.
