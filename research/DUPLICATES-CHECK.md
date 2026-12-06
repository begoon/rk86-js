# Duplicates check across the whole catalog

A second full pass over all files, looking for copies and near-copies.

## Method

Every file was loaded into a 64K image at its load address. For every
pair, 8-byte shingles gave a containment score (share of one file's
shingles found in the other). Pairs with a high score, and pairs with
the same title but a low score, were aligned at the best shift and
diffed byte by byte; the differing ranges were disassembled and, where
it mattered, both files were run in the emulator.

## Removed

| Removed | Kept | Finding |
|---|---|---|
| PROGR1.RKR | PROGR0.RKR | Byte-identical body, but loaded at 1000. The code addresses 00FA–023E and strings at 01B0, so at 1000 it does nothing (`G1000` returns to the monitor). |
| DISMIC.PKI | ED-DSSM2.RKR | 0 differing bytes (ED-DSSM.RKR differs by 2, see [ED-DSSM-comparison.md](ED-DSSM-comparison.md)). |
| RDISK4.PKI | RDISK3.PKI | 4 bytes differ, 42B7–42BA, in the RAMDOS workspace (last file name/date). Directories are identical: grafika, solit\|r, okna, PR, ris-3, tab.kal., astronom, tabl.\|l. |
| RDISK8.PKI | RDISK6.PKI | All 5 files of RDISK8 (dawlenie, grafik, moment i, MMM1, pe~.k) are on RDISK6, which has 10. |
| CHESS_X.GAM | CHESS.GAM | Same code. The 97 differing bytes are game state only: board and move tables at 10xx, variables at 64B5–673E (last move «E4-» vs «NEW», messages). CHESS_X starts from a saved position. CHESS2.RKR is a different version and stays. |

RDISK1 and RDISK2 share 8 files but each has its own as well; both stay.

## Variants that stay

**XON.GAM vs XONIX1.GAM** — same program, 62 bytes differ:

| Address | XON.GAM | XONIX1.GAM | Effect |
|---|---|---|---|
| 006E | `MVI A,01` | `MVI A,81` | delay loop: XON is faster |
| 00A5 | `MVI A,2A` | `MVI A,53` | character written in place of code 08 under the player: «*» vs «S» |
| 0A8D–0AD8 | empty | filled | high-score table |

The old XONIX1 note («сильно отличается от XON.GAM») was wrong.

**PITON_X.RKR vs PITON.GAM** — same code:

- 121D: the border character is 17 (pseudographics) instead of 2B «+».
- 1284–1287 are variables saved with different values; 1284 (07 vs 04)
  is the snake length shown when the game starts.
- PITON_X ends at 1288, five bytes short of PITON's 128D. Those bytes
  (1289–128D) are variables that the code writes before reading
  (1171 → 1289, 11CD → 128B, 1124 → 128C), so the shorter file works.
  Checked in the emulator: both start and play.

**PITON2.RK** is PITON with a graphical title screen (entry 0ABC).

**ASM-ED.RK vs ASM_ED.RKR** — the remaining differences after the patch
in PATCHES.md are the build: text buffer 3600 vs 1900, stack, and the
title strings («редактор»/«assembler» vs «ED.\*mikron\*»/«ASSM.\*mikron\*»).

**MARS.RKR vs mars3-lpe.rkr** — 272 bytes: the light-pen adaptation.

## Same title, different programs

CIRCUS.RKR vs RIKOSHET.RK (5009 of 7649 bytes differ), BARMEN.RK vs
TAPPER.GAM (different versions), PROGR2 vs PROGR3, and the various
Tetris, Tennis, Pacman, Skachki and Стакан files share little or no code.

## Bundles

Several files are collections with a menu that include programs also
present on their own. Both are kept: the bundle is its own artifact and
its copies are modified, while the standalone file is what people run.
The bundle notes now name the standalone programs:

| Bundle | Contains | Match |
|---|---|---|
| XONIXZM.GAM | ZMEYA.RK (at +1411), XONIX.GAM (at +0) | 48 and 504 bytes differ |
| C.PKI | EDMASM.PKI | 233 of 4096 bytes differ |
| PAKET.GAM | PACMAN.GAM (at +11236 from 6000) | 693 of 4535 bytes differ |
| SPITON.GAM | PITON.GAM (modified, at 1100) | |
| SVVI.RKR | something close to CHERV.RKR | partial (0.40) |
