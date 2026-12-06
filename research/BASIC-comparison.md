# Бейсик *РАДИО-86РК*: BASIC_PR.PKI vs BASIC_RK.RKR

| File             | Range     | Checksum | E6 marker |
|------------------|-----------|----------|-----------|
| BASIC_PR.PKI     | 0000–1CFF | 825A     | yes       |
| BASIC_RK.RKR     | 0000–1AB5 | 6CE7 → AC27 after the fix | no |
| BASICSERVICE.RKR | 0000–1CFF | 8F68 → CFA8 after the fix | no |
| BASIC80.RKR      | 0000–19FF | (reference, unchanged)    | no |

**Outcome:** the two catalog entries are different BASIC variants, not
copies of one file. BASIC_PR.PKI turned out to be BASICSERVICE.RKR
with another banner and was removed; BASICSERVICE.RKR and BASIC_RK.RKR
got a one-byte PLOT fix; BASIC_RK.RKR's description was rewritten.

The two files differ in 336 bytes. Compared with every BASIC in the
catalog, BASIC_PR.PKI is 16 bytes from BASICSERVICE.RKR and BASIC_RK.RKR
is about 330 bytes from the plain BASIC80.RKR.

## BASIC_PR.PKI = «BASIC-Сервис» with a different banner

BASIC_PR.PKI and BASICSERVICE.RKR are identical except:

| Address   | BASICSERVICE.RKR | BASIC_PR.PKI | What it is |
|-----------|------------------|--------------|------------|
| 1751–1761 | «*BASIC-сЕРВИС*» | «*РАДИО-86РК* BASIC» | start-up banner |
| 17F1      | `37` (`LXI H,37C2`) | `77` (`LXI H,77C2`) | PLOT screen base |

So BASIC_PR.PKI has all the Сервис additions (EDIT, AUTO, MLOAD, MSAVE
and others, a reworked line editor at 0476–04DC and 1995–19FF, the
«=>» prompt) behind a plain-BASIC banner. Kept: BASICSERVICE.RKR, with
the original banner and the PLOT fix below.

## BASIC_RK.RKR = plain BASIC with a few changes

Against BASIC80.RKR:

- **Prompt** «=>» instead of «OK» (message area around 0270).
- **No name byte on tape.**
  - CSAVE (0FFA) writes `D3 D3 D3` and then the name byte (`MOV A,M /
    CALL 0FEE` at 1003). BASIC_RK.RKR has `CALL 19F0 / NOP` there,
    which returns without writing anything.
  - CLOAD reads `D3 D3 D3` and compares the next byte with the requested
    name (`LXI H,024D / MVI A,08 / CALL 0FE1 / CMP M / JNZ` at 1927).
    BASIC_RK.RKR has `CALL 19FB` and NOPs; 19FB is the middle of an
    instruction that amounts to `MOV B,B / LDAX D / RET`.
  - Its tapes therefore have no name byte and do not load in the other
    versions, nor theirs in it. (From the code; save and load were not
    tested.)
  - The end of CSAVE is `RST 2 / RET` instead of `JMP F82D`.
- **Unused Morse player at 19EE–1AB5.** 19EE is a speed, 19EF a
  character; 19F0 plays the character from a table at 1A36 + code
  (codes 2C–7F, patterns with a leading marker bit) using the monitor's
  beep loop at FD27 for tones and a delay loop for gaps. Its only caller
  is the CSAVE hook, and with the stored character `C5` it returns at
  once, so it never sounds. This code is not found in any other catalog
  file.
- **Saved runtime values** at 0027, 0041 (the statement dispatch jump
  written at 0031) and 01CF–0277 (variables) are left from an earlier
  session; BASIC sets them as it runs.

## PLOT bug (fixed in BASICSERVICE.RKR and BASIC_RK.RKR)

PLOT (17D8) computes the cell address from `LXI H,..C2` at 17EF. 77C2 is
the screen's top-left on a 32 KB machine; BASICSERVICE.RKR and
BASIC_RK.RKR had 37C2, the 16 KB address, so on 32 KB the points went
into ordinary RAM. BASIC80.RKR and BASIC_PR.PKI have 77C2.

Patch (file offset = address + 4): 17F1 `37` → `77` in both files.
Checksums: BASICSERVICE.RKR `8F68` → `CFA8`, BASIC_RK.RKR `6CE7` →
`AC27`.

## Verification

`bun src/lib/terminal/rk86_terminal.ts --headless … --input "…PLOT 30,20,1…"`:
before the patch BASIC_RK.RKR drew nothing while BASIC_PR.PKI and
BASIC80.RKR drew the point; after the patch BASICSERVICE.RKR and
BASIC_RK.RKR draw it too. BASICSER.RKR, another close variant, was not
examined.
