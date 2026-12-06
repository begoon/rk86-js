# Бейсик «Микрон»: BASIC_OK.PKI, BASIC_BF.RK, BS_M_OLD.RKR

| File         | Range     | Checksum                  | E6 marker |
|--------------|-----------|---------------------------|-----------|
| BASIC_OK.PKI | 0000–1FFF | 8CE1 → F24C after the fix | yes       |
| BASIC_BF.RK  | 0000–2000 | D66C → 45DA after the fix | no        |
| BS_M_OLD.RKR | 0000–2000 | (reference, unchanged)    | no        |

**Outcome:** all three kept. BASIC_OK.PKI and BASIC_BF.RK were broken
and got byte patches (see PATCHES.md); BS_M_OLD.RKR is the intact copy
they were checked against.

Catalog note on BASIC_OK.PKI before the fix: «Глючит, при работе может
выводит мусор и вываливаться в Монитор.» The screenshot showed garbage
in the top left corner and the banner shifted right and down.

## BASIC_BF.RK vs BS_M_OLD.RKR: five bytes

| Address   | BS_M_OLD.RKR | BASIC_BF.RK | What it is |
|-----------|--------------|-------------|------------|
| 0039–003A | `70 FA`      | `62 F6`     | RST 7 handler: `JMP FA70` / `JMP F662` |
| 1B91–1B93 | `CD 9E 03`   | `00 00 00`  | `CALL 039E` in the cold start |

039E is NEW: it zeroes the end-of-program marker at (2143), sets
2145/2147/2149 (start of variables, arrays, free memory) and resets the
stack and line pointers. With it NOPed out these pointers keep whatever
was in RAM. Typing the first program line then runs the insertion
block move at 02A1 (`MOV A,M / STAX B / RZ / DCX B / DCX H`) with a
destination near F7FF, and it copies downwards over the monitor
variables at 76xx, the screen and the interpreter itself. The screen
goes blank and the machine ends up in the Monitor or hangs.

The RST 7 difference is harmless: RK has no RST 7 source, and F662 is
just a different target address (BASIC_OK.PKI uses FA70, like
BS_M_OLD.RKR). Left as is.

**Fix:** 1B91 `00 00 00` → `CD 9E 03`. After it, `10 PRINT 123`,
`LIST` and `RUN` work with the «ЖДУ:» prompt.

## BASIC_OK.PKI: Микрон ported to another machine

BASIC_OK.PKI is BASIC_BF.RK (same NOPed `CALL 039E`) reworked for a
machine with RAM at E000–F7FF and its hardware just under the monitor:

| What            | BASIC_OK.PKI     | Радио-86РК       |
|-----------------|------------------|------------------|
| Screen          | E6D0, E7C2–EF62  | 76D0, 77C2–7F62  |
| Cursor address  | E600             | 7600             |
| Cursor position | E602             | 7602             |
| ВГ75 (i8275)    | F7C0/F7C1        | C000/C001        |
| Keyboard ВВ55   | F780/F781        | 8000/8001        |

On RK, E000–FFFF writes go to the ВТ57 DMA registers (mask E00F), so
the routine at 1F25 that sets the cursor (called on keyboard input)
reprograms DMA instead of the ВГ75. The catalog screenshot goldens do
not show it because their scenarios type nothing. The emulator then shows a 1×1 screen at 00D0 —
the garbage in the corner. Output still goes through the monitor's
F809, so the text appears, but at the position of the stale cursor.

It keeps 7605 (the monitor's "key pressed" byte) at 1F4F, which shows
the port was done by hand from an RK original.

Extras compared with BASIC_BF.RK (kept, they work on RK):

- cold start at 1FB4: `CALL F830` (memory top), stack and 0003 set
  from it, 025B = top − 50, then a banner «BASIC» and the «OK :» prompt;
- 0000 `JMP 1FB4`, 0038 `JMP FA70`;
- a sound routine at 1FCB, used for a beep at 1B74 (also via 1C3F);
- keyboard check at 1B60–1B84 and 1F44 (reads the ВВ55 directly);
- an input/delete routine at 1F90;
- changed tape code at 1EAE–1EEF;
- 05E5 `CALL F81B / CPI 1F / JZ F86C` and 04DD `JZ F86C`: СТР returns to
  the Monitor.

**Fix (18 bytes):** the NEW call as in BASIC_BF.RK, plus the screen,
cursor, ВГ75 and keyboard addresses moved back to RK (table in
PATCHES.md). After the fix nothing in the image refers to E000–F7FF
(the remaining operands in that range are floating-point constants and
tables). In the emulator BASIC_OK.PKI keeps a clean screen while typing,
prints «BASIC» / «OK :» at the normal position, and `10 PRINT 123`,
`LIST`, `RUN` work.

## Other Микрон files

BASICMICRON.RK and BAS_MICR.PKI (the «NEW?» variant) have a different
layout; at 1B91 they hold other code (`00 7E C3`), and they do not run
the stray block move. Not changed.

Later: BASICMICRON.RK was removed as a broken duplicate of BAS_MICR.PKI
(see [BASIC-family-comparison.md](BASIC-family-comparison.md)).
