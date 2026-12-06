# Игра Spy's Demise: SDEMISE.GAM vs SPYSDEM.RK

Two catalog entries of «Spy's Demise» (Богданов С. и Богданов В.,
*BSV* CORP, Moscow 3/1990):

| File        | Range     | Checksum | E6 marker |
|-------------|-----------|----------|-----------|
| SDEMISE.GAM | 0000–1888 | E410     | yes       |
| SPYSDEM.RK  | 0000–18AA | 9365     | no        |

**Outcome:** both are kept and no bytes were changed. SDEMISE.GAM is
the Радио-86РК original. SPYSDEM.RK is the same program with every
hardware address changed for another machine; its catalog description
now says so. The stray characters at the bottom of SDEMISE.GAM's
screenshot came from an emulator bug, fixed separately (see the end).

## Differences

The code up to 1888 is the same program; the 106 differing bytes are
all hardware addresses, plus two routines added at the end of
SPYSDEM.RK (1889–18AA).

| What | SDEMISE.GAM | SPYSDEM.RK |
|------|-------------|------------|
| VG75 (display) | C000/C001 | D800/D801 |
| DMA controller | E004/E008 | DB04/DB08 |
| DMA start      | 76D0      | 76DA |
| End-of-screen marker `F3` | 7FF3 | 7FF8 |
| VG75 4th parameter | `03` | `39` |
| Sound          | ВИ53 timer at A000 (A003 control words 98/99/B6, A002 channel 2 count), switched through 8002 | ВИ53 writes go to FAFA, gate writes to F8F8 (both ROM, so they do nothing); `CALL 18A0` toggles D902 instead |
| `CALL F809` after clearing the screen (0B3B) | direct | `CALL 1890`: F809, then writes `8C` to 76DA |

Both set the VG75 to 78 columns × 38 rows of 8-line characters
(`4D 25 77 ..`) and the DMA to 2340 bytes (30 rows), with autoload.

Some two-byte stores of the original (the program looks compiled:
`LXI H,port / PUSH H / LXI H,value / POP D / STAX D / INX D / ...`),
for example `0046` to A002/A003 at 110D and `0000` to 8002/8003 at
1135, became `LXI H,D902 / MVI M,xx / RET` (or `NOP` padding at
166C and 1686).

Added routines in SPYSDEM.RK:

```
1890  CALL F809 / PUSH PSW / MVI A,8C / STA 76DA / POP H / RET
18A0  PUSH H / PUSH PSW / LXI H,D902 / MOV A,M / CMA / MOV M,A /
      POP PSW / POP H / RET          ; flip the speaker bit
```

## Which machine

VG75 at D800, a ВВ55 at D900 and the DMA controller at DB00 match the
Партнёр-01.01 memory map as far as I remember it; the repo has no
document for that machine. MARS.RKR and mars3-lpe.rkr are other
Партнёр programs in the catalog (see PATCHES.md).

## Why SPYSDEM.RK still runs on Радио-86РК

On Радио-86РК the whole C000–DFFF window selects the VG75 (mask E001):

- D800/D801 reach the VG75, so the screen is set up correctly.
- DB04/DB08 and D902 also land on the VG75 parameter register, where
  extra parameters are ignored. The DMA keeps the monitor's setup
  (76D0, 30 rows), so the picture is the same as the original's.
- There is no sound at all.

SDEMISE.GAM makes music on a Радио-86РК with the ВИ53 add-on at A000.
The emulator models neither ВИ53 sound nor the Партнёр beeper, so both
are silent there.

## Stray characters in the screenshot (emulator bug)

The VG75 is set to 38 rows but the DMA only supplies 30, so rows
30–37 would read past 7FFF into the keyboard ВВ55. The original puts
`F3` at 7FF3, the last of the 2340 DMA bytes. In the Intel 8275
datasheet `F2`/`F3` are «end of screen» (`F3` with stop DMA). The
emulator treated `F2`/`F3` as «end of row» and only `F8`–`FF` as end
of screen, so rows 30–37 showed bytes read from the ВВ55: the stray
characters at the bottom left and the right edge of SDEMISE.GAM's
screenshot. In SPYSDEM.RK the `F3` lands at the start of row 30 (DMA
from 76D0), which hid most of them.

The emulator now ends the frame at `F2`/`F3`; with that change the
stray characters are gone.

## Verification

Byte comparison and side-by-side disassembly of all differing regions;
both programs run in the headless terminal to the title and the
«YOUR RANG (1-9)» prompt. Sound was not checked (not emulated).
