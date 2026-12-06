# All BASIC interpreters in the catalog: duplicate check

Sixteen interpreter files were compared byte by byte (load images
aligned at 0000, differences counted over the longer range). Tools and
programs that only work with a BASIC (BASICPOISK.RK, BEST.RK,
SHAHMATY.RK, rk86-lightpen.json) were not part of the comparison.

**Outcome:** BASICMUS.RKR and BASICMICRON.RK were removed as
duplicates; BS_PSF.RKR's and BASICSER.RKR's descriptions were
rewritten. Everything else is kept.

## Closest pairs

| Bytes | Pair | Verdict |
|------:|------|---------|
| 3   | BASIC_BF.RK / BS_M_OLD.RKR       | same file since the PATCHES.md fix; kept both on request |
| 6   | BASICMICRON.RK / BAS_MICR.PKI    | duplicate, BASICMICRON.RK broken → removed |
| 6   | BASICMUS.RKR / BASICPSF.RK       | duplicate → BASICMUS.RKR removed |
| 100 | BASICSER.RKR / BASICSERVICE.RKR  | deliberate variant, kept |
| 218 | BASICPC.RKR / BS_M_OLD.RKR       | Микрон with «READY!», kept |
| 303 | BAS_MICR.PKI / MICR_PRT.PKI      | printer variant, kept |
| 326 | BASIC80.RKR / BASIC_RK.RKR       | see BASIC-comparison.md |
| 359 | BASIC_OK.PKI / BS_M_OLD.RKR      | see BASIC_OK-comparison.md |
| 367 | BASIC80.RKR / BS_SVVI.RKR        | kept |
| 592+ | everything else                 | different versions |

## BASICMUS.RKR vs BASICPSF.RK (6 bytes)

| Address   | BASICPSF.RK | BASICMUS.RKR | What it is |
|-----------|-------------|--------------|------------|
| 0027      | `02`        | `00`         | runtime counter (read at 01D4, 0CA8; written at 04CA) |
| 0038–003A | `JMP F662`  | `RET`        | RST 7 handler, never used on RK |
| 1B00–1B01 | `4F 2C`     | `98 00`      | leftover input-buffer bytes |

Two memory saves of the same interpreter. Both contain the built-in
description: `LIST` right after start prints the same text in both
(the old BASICMUS.RKR note implied only it did). Kept BASICPSF.RK,
which has the fuller description.

BS_PSF.RKR (0000–1A3F) is the same PSF BASIC 32K V3.2 without the
description: `LIST` after start prints nothing. Its note now compares
it with BASICPSF.RK.

## BASICMICRON.RK vs BAS_MICR.PKI (6 bytes)

| Address   | BAS_MICR.PKI | BASICMICRON.RK | What it is |
|-----------|--------------|----------------|------------|
| 0038–003A | `RET`        | `JMP F662`     | RST 7 handler |
| 1AA0–1AA2 | `STA 8002`   | `OUT 01 / NOP` | BEEP: toggles the sound bit |

BEEP (keyword table at 1EFF, handler 1A77) makes its tone by flipping
bit 0 of the keyboard ВВ55 port C at 8002. BASICMICRON.RK has
`OUT 01` there instead — apparently a Микро-80 port. On RK an `OUT n`
is a memory write to address `nn`, so each toggle writes into 0101,
inside the interpreter (`AF 32 17` at 0100).

Check: after `NEW?Y`, `BEEP 1,1`, `PRINT 123`, `LIST`:

- BAS_MICR.PKI: lines echo normally, `PRINT 123` prints 123, `LIST`
  works;
- BASICMICRON.RK: input echo turns into garbage
  (`PJ1,1RJ,1IJ1NJTJ J1J2J3J`, `L.123I.23S.3T.`).

## BASICSER.RKR vs BASICSERVICE.RKR (100 bytes)

BASICSER.RKR is BASIC-Сервис with deliberate edits:

| Address     | BASICSERVICE.RKR | BASICSER.RKR | Effect |
|-------------|------------------|--------------|--------|
| 1751–1761   | «*BASIC-сЕРВИС*» | «*РАДИО-86РК* BASIC» | start-up banner |
| 0268–026E   | `\r\n=>`         | `\n\rOK`     | prompt |
| 19CB        | `RZ`             | `RET`        | printer echo in putc (19C7: `LDA 04ED / ORA A`, then the printer ВВ55 at A000) is never reached |
| 1C2B        | `CPI 0A`         | `CPI 1A`     | in EDIT, ↓ instead of ПС |
| 082F, 08EC, 025F, 0275 | plain text | same text with bit 7 set | messages look the same on screen (output masks bit 7) |
| 01D4–0256, 11F3, 194F | — | — | variables and self-modified operands (e.g. the multiply routine's `LXI D` / `ACI` at 11ED–11F2) from a run |

Both run normally (`10 INPUT A`, `RUN`, wrong input gives «?ПОВТОРИТЕ
ВВОД», `LIST`). PLOT at 17F1 already uses 77C2 in BASICSER.RKR.

This is close to BASIC_PR.PKI, removed earlier (BASIC-comparison.md),
which was BASIC-Сервис with only the banner changed; BASICSER.RKR also
changes the prompt, the printer echo and the EDIT key, so it was kept.
