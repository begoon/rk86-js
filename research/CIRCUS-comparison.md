# Игра Цирк: CIRCUS.RKR vs CIRK.GAM

Two catalog entries of «Игра Цирк» (Попов С.Н., 1986, «ВЕРСИЯ 1.2»):

| File       | Range     | Checksum | E6 marker |
|------------|-----------|----------|-----------|
| CIRCUS.RKR | 0000–1DE0 | E393 → 9145 after the fix | no |
| CIRK.GAM   | 0100–1D1F | B466     | yes       |

**Outcome:** CIRCUS.RKR was patched and CIRK.GAM was removed. Both are
the same build; CIRK.GAM had an extra bug in the title banner, and both
shared a corrupted block of game code.

## Layout

CIRCUS.RKR loads at 0000 with an empty first page (zeros that execute
through into 0100) and ends at 1DE0. CIRK.GAM loads at 0100 and ends at
1D1F. The program looks compiled (arguments passed on the stack:
`LHLD var / PUSH H / … / CALL routine`); its static variables start at
1D2B.

In the overlapping range only 27 bytes differ:

| Address   | CIRCUS.RKR | CIRK.GAM | What it is |
|-----------|------------|----------|------------|
| 0B20      | `20`       | `C3`     | CIRK: `JMP 0B23` |
| 10B2      | `CA`       | `DA`     | `CALL 10CA` vs `CALL 10DA`, title banner |
| 1B51–1B54 | `00 00 00 00` | `23 E3 23 E3` | inside the corrupted block |
| 1D2B–1D51 | saved values | zeros  | variables |

## Saved variables

CIRCUS.RKR was saved after a game had been played, so its title showed
«ОЧКИ: 2300». The program initialises what it needs; CIRK.GAM has zeros
there. They were zeroed in the fix.

## 0B20: harmless

In CIRCUS.RKR the routine at 0B20 starts with `20 23 0B`: `20` acts as
a NOP on the 8080, then `INX H`, `DCX B`. The code right after is
`MVI A,01 / POP B / LXI H,269B`, which reloads BC and HL (and `INX`/`DCX`
do not touch flags), so it behaves the same as CIRK's `JMP 0B23`.

## CIRK.GAM: title banner bug

The title prints each row of the big «ЦИРК» lettering with
`LXI H,0BD1 / CALL 01A8 / CALL <after text>` followed by the row's text;
the call pushes the text address and jumps past it. The call target is
always the first byte after the text (for example `CALL 10FA` at 10E1
for the text at 10E4–10F9).

For the 4th row the text is at 10B4–10C9, so the target is 10CA.
CIRCUS.RKR calls 10CA; CIRK.GAM calls 10DA (`CA` → `DA`, one flipped
bit). 10DA is the last byte of `CALL 0ACD`, so CIRK.GAM skips the code
that positions and prints the 4th row («##### ##  # #     # #») and
leaves an extra word on the stack. In the emulator and in the catalog
screenshot CIRK's banner has 4 rows instead of 5.

## Both files: corrupted block at 1B49

The block 1B19–1B86 is a byte-for-byte mirror of 1C58–1CC5, apart from
the `JNC` target (1B86 vs 1CC5). The mirror at 1C88 reads:

```
1C88  21 00 00   LXI  H,0000
1C8B  E5         PUSH H
1C8C  CD 48 0B   CALL 0B48      ; erase the figure
1C8F  21 01 00   LXI  H,0001
1C92  22 37 1D   SHLD 1D37      ; 1D37 = 1
1C95  21 00 00   LXI  H,0000
1C98  22 35 1D   SHLD 1D35
```

The same 9 bytes at 1B4C–1B54 were garbage in both files:

| | 1B4C–1B54 |
|---|---|
| CIRCUS.RKR | `00 D1 0B DE 28 00 00 00 00` |
| CIRK.GAM   | `00 D1 0B DE 28 23 E3 23 E3` |
| mirror (1C8B–1C93) | `E5 CD 48 0B 21 01 00 22 37` |

The same `LXI H,0 / PUSH H / CALL 0B48` sequence appears about a dozen
times in this part of the program, which confirms the reconstruction.
With the garbage, this path leaves the stack unbalanced and does not set
1D37, so it most likely crashes or misbehaves whenever it runs.

## Patch (CIRCUS.RKR)

Address = load address (the program loads at 0000); file offset =
address + 4.

| Address   | File offset   | Was | Now |
|-----------|---------------|-----|-----|
| 1B4C–1B54 | 0x1B50–0x1B58 | `00 D1 0B DE 28 00 00 00 00` | `E5 CD 48 0B 21 01 00 22 37` |
| 1D2B–1D51 | 0x1D2F–0x1D55 | saved variables | zeros |

29 bytes change in all (8 in the block, 21 non-zero variables). The
trailer keeps its form `00 E6 sumH sumL`; the checksum changes from
`E393` to `9145`.

## Verification

`bun src/lib/terminal/rk86_terminal.ts --headless …
static/files/CIRCUS.RKR`:

- 1B49–1B55 is now identical to 1C88–1C94.
- The title shows all five rows of «ЦИРК» and «ОЧКИ: 0».
- Holding З starts the game («ВРЕМЯ: 72 ОЧКИ: 0 …»).
- The repaired path itself was not exercised: in about 100 seconds of
  random play (arrows and space) neither 1B41 nor its mirror 1C80 was
  reached, so it seems to be a rare move.
- The title score changes from «ОЧКИ: 2300» to «ОЧКИ: 0» because of the
  variable reset, not because of the repaired block: a copy with only the
  block repaired still shows 2300, a copy with only the variables reset
  shows 0 (the saved score was `08FC` at 1D4F). With no key presses,
  `--exit-address` shows that neither 1B19–1B55 nor the mirror
  1C58–1C88 runs within 8 seconds.

## Note on the start key

The title loop (12A3–12E9) draws the figures, plays a sound, waits, and
only then checks the keyboard (`F812`, then `F803`), so it checks every
few seconds. The headless terminal holds a key for 50 ms and repeats at
a fixed period; at a 100 ms period the checks of CIRCUS.RKR always fell
between presses and it looked as if it ignored keys. With a 137 ms
period it starts normally. In the browser the key just needs to be held.
