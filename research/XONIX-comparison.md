# Ксоникс: XONIX2.RKR vs XONIX.GAM

| File       | Range     | Checksum | E6 marker |
|------------|-----------|----------|-----------|
| XONIX2.RKR | 0000–07C2 | 6D16     | no        |
| XONIX.GAM  | 0000–0775 | 8448     | yes       |

**Outcome:** both kept. XONIX2.RKR is XONIX.GAM with a final-score
add-on; its description («Файл сильно отличается от XONIX.GAM») was
wrong and was rewritten. Nothing is broken in either file.

The code lines up byte for byte (no shift); 83 bytes differ, almost all
of them the new routine past the end of XONIX.GAM.

## Differences

| Address   | XONIX.GAM | XONIX2.RKR | Effect |
|-----------|-----------|------------|--------|
| 053D–0542 | `LXI H,0520 / CALL F818` | `CALL 0776` + 3 `NOP` | the end-of-game screen goes through the new routine |
| 0551      | `LXI H,76D0` | `LXI H,76D1` | the routine at 0550 (called from 0350 at game start) blanks screen memory from 76D1 instead of 76D0; that byte is outside the visible area, no effect |
| 06D8      | `00` | `0C` | after the title text («НАЧАЛО ИГРЫ - 'ПРОБЕЛ'», with ESC Y) the cursor goes home; this is the «_» in the top-left corner of XONIX2.RKR's title screenshot |
| 0776–07C2 | — | new routine + text | see below |

## The add-on at 0776

```
0776 LXI H,0520 / CALL F818   ; the old message: clear screen, «начало игры - 'пробел'»
077C LXI H,07AB / CALL F818   ; ESC Y row 5, «\n\r Вы набрали очков:»
0782 LHLD 100B                ; BCD score of the last round
0785 LDA 100E / ADD L / DAA   ; + BCD total (100E–100F)
078B LDA 100F / ADC H / DAA
0792 LXI H,100D / MVI A,0 / ADC M / MOV C,A / CALL F809   ; top digit
079C POP H / F815 H / F815 L  ; four more digits
07A5 MVI C,0C / CALL F809     ; cursor home
07AA RET
```

Then the original code at 0543 waits for Space as before.

**Check.** Run headless with Space pressed and no further input until
the game ends (100 emulated seconds): XONIX2.RKR shows «НАЧАЛО ИГРЫ -
'ПРОБЕЛ'» and «ВЫ НАБРАЛИ ОЧКОВ:00000»; XONIX.GAM shows only the first
line.

The two play screenshots in the catalog differ only by game state (in
XONIX2.RKR's a part of the field has already been cut off).

The other Xonix files (XON.GAM, XONIX1.GAM, XONIX-S.RKR, XONIXZM.GAM)
were compared in [DUPLICATES-CHECK.md](DUPLICATES-CHECK.md).
