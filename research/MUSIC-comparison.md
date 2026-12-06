# Музыкальная система МС 3.2: PMS.PKI vs MUZ_SYST.RKR vs MUSIC.RKR

| File         | Range     | Checksum | E6 marker |
|--------------|-----------|----------|-----------|
| PMS.PKI      | 0000–123F | 26A8     | yes       |
| MUZ_SYST.RKR | 0000–11EF | 109A     | no        |
| MUSIC.RKR    | 0000–123F | 1EA0     | no        |

**Outcome:** MUSIC.RKR was removed as a damaged copy of PMS.PKI. PMS.PKI
(the original) and MUZ_SYST.RKR (a memory dump of it with edited
messages) are kept; MUZ_SYST.RKR's description was rewritten.

All three show the same start-up screen («* МУЗЫКАЛЬНАЯ СИСТЕМА МС 3.2 *»,
«СВОБОДНАЯ ПАМЯТЬ: 15EA 35DE»), which is why the old notes said the
differences were "visually unclear".

## MUSIC.RKR = PMS.PKI with two damaged bytes

| Address | PMS.PKI | MUSIC.RKR |
|---------|---------|-----------|
| 020C    | `0E 1F` — `MVI C,1F`, then `CALL F809` (clear screen) | `09 1F` — `DAD B / RAR`: C is left with whatever it held, so a random character is printed instead of the clear-screen code |
| 038F    | `CALL 0BC4` — reads bytes from tape (0BC4 calls F806) | `CALL 08C4` — the middle of another routine (08C2 `CALL 097E`) |

Neither change makes sense as an edit; both look like corruption. The
second breaks whichever command goes through 038D (not run to confirm).
The start-up screen looks normal only because the screen is already
clear at that point.

## MUZ_SYST.RKR = PMS.PKI saved from memory after a run

99 bytes differ, none a code change:

- **Values the program writes into its own code.** The start-up code at
  0000 computes the memory top (35FC − 1E = 35DE) and stores it into
  the operands at 05A9/05AC (`SUI DE / SBI 35`; PMS.PKI has `00 00`).
  The player at 0A45–0A68 stores voice timings and jump opcodes into
  0A8A, 0A8F, 0A91, 0AB9 and 0A9C (`JNZ` → `JMP`) before each tune.
  Every one of these is rewritten before use, so the saved values do
  not matter. They show the file was written from memory after the
  program had run and played something.
- **Variables and buffers:** 0AD2–0ADC (PMS.PKI has leftover assembler
  source text there, `\tL06DE\t;\r\n\t`) and 1126–1129 (zeros in
  PMS.PKI; 1129 is set to 55 at 0209 anyway).
- **Text edits:**
  - 0DE4: «неправельные временные параметы» →
    «неправильный временной параметр»;
  - 11C7: the title's closing «*» replaced by a space, so the banner
    reads «МС 3.2» without the star.
- **Shorter file:** it ends at 11EF instead of 123F. In PMS.PKI the cut
  part (11EB–123F) is leftover source text (`\tJMP\tMONIT\r\n…`); the
  program uses that area only as working storage (11E9, 1251), so
  nothing is lost.
