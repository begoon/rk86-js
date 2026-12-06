# Редактор памяти, программатор ПЗУ и ППЗУ: HEXEDIT1.RKR vs HEXEDIT2.RKR

Two catalog entries of the same program:

| File         | Range     | Checksum | E6 marker |
|--------------|-----------|----------|-----------|
| HEXEDIT1.RKR | 0000–0E9F | 3760     | no        |
| HEXEDIT2.RKR | 0000–0E9F | F4D0 → 724D after the fix | no |

**Outcome:** HEXEDIT2.RKR was patched (3 bytes taken from HEXEDIT1.RKR)
and HEXEDIT1.RKR was removed. Each file had its own bugs; HEXEDIT2 had
one, HEXEDIT1 several.

## How the program works

Both files are the same relocatable program:

- The loader at 0000 calls `F830` (memory top), picks a destination
  page, copies the 0C47-byte body from 0250 there (6900 in the
  emulator), and adds the page number to every byte marked in the
  relocation bitmap at 00C0 (one bit per body byte, most significant bit
  first). Header: 000A = body length, 000C = body offset, 000E = bitmap.
- It then lowers the monitor's memory top (`F833`), prints
  «NEW START ADDRESS: 6900» and returns to the monitor (`F86C`). The
  program is started with G6900.
- Addresses inside the body are relative to its start, so a body
  address `X` is file image address `X + 0250`. Variables live just past
  the body (0C91–0CAE, not in the file).

The main menu dispatches through a table at image 0BBF:
`D` → 0063, `E` → 0617, `P` → 07A1, `.` → 0027.

The two files differ in 393 bytes: mostly text encoding, plus about ten
code spots.

## HEXEDIT1.RKR problems

- **«.» (exit to monitor) is broken.** The handler at body 0027 clears
  the screen and does `JMP F82F` instead of `JMP F86C`. F82F is the
  middle of the monitor's jump table (the high byte of the `JMP` at F82D;
  the bytes there are `FA C3 52 FF`). In the emulator, pressing «.»
  leaves you in the menu instead of the monitor.
- **The checksum («К.С.:») is never calculated.** At body 0287 HEXEDIT2
  has `CALL F82A`; HEXEDIT1 has `NOP NOP NOP`, so it prints whatever is
  in BC.
- **No display-controller restart.** At body 0667, 06EC and 0752
  (apparently after EPROM programming and verifying) HEXEDIT2 calls
  `F82D` (re-initialise the VG75); HEXEDIT1 has NOPs. On real hardware
  the screen may stay off after programming; this cannot be checked in
  the emulator.
- **Text encoding.** Every Cyrillic letter (KOI-7 0x60–0x7E) has bit 7
  set, except the first letter of each string. The monitor drops bit 7
  when printing, so it looks the same. One real typo: «ПРОГБАММИРУЕМ»
  (`F2` → `E2` at image 0C3D). HEXEDIT1 also says «<CR>» where HEXEDIT2
  says «<ВК>».

## HEXEDIT2.RKR bug (fixed)

After the compare command, answering Y to «НУЖНА ЛИ РАСПЕЧАТКА ОТЛИЧИЙ»
crashed:

- Two bytes of the relocation bitmap at image 01B0–01B1 were `04 08`
  instead of `82 04` — the same bits shifted left by one, so the low
  byte of two operands was relocated instead of the high byte, and one
  operand was not relocated at all.
- One operand at image 09CB (body 077B) read `LHLD 0C9A` instead of
  `LHLD 0C9D`. 0C9A is a one-byte variable (`STA`/`LDA`), while 0C9D is
  the two-byte address variable that every other access uses.

Relocated code in the emulator (destination 6900), dumped from memory:

| Address | HEXEDIT1 (correct) | HEXEDIT2 before the fix |
|---------|--------------------|-------------------------|
| 707A    | `LHLD 759D`        | `LHLD 759A`             |
| 707E    | `LHLD 7596`        | `LHLD 0C96` (not relocated) |
| 7084    | `LHLD 759B`        | `LHLD 0C04` (low byte relocated) |
| 708B    | `JMP 6C6D`         | `JMP 03D6` (into the loader area) |

### Patch

Address = load address (the program loads at 0000); file offset =
address + 4.

| Address | File offset | Was  | Now  | What it is |
|---------|-------------|------|------|------------|
| 01B0    | 0x01B4      | `04` | `82` | relocation bitmap |
| 01B1    | 0x01B5      | `08` | `04` | relocation bitmap |
| 09CB    | 0x09CF      | `9A` | `9D` | `LHLD 0C9A` → `LHLD 0C9D` |

The trailer keeps its form `00 00 E6 sumH sumL`; the checksum changes
from `F4D0` to `724D`.

### Verification

`bun src/lib/terminal/rk86_terminal.ts --headless …
static/files/HEXEDIT2.RKR`:

- After loading, memory 707A–708D disassembles to
  `LHLD 759D / XCHG / LHLD 7596 / DAD D / XCHG / PUSH H / LHLD 759B /
  MOV B,H / MOV C,L / POP H / DCX D / JMP 6C6D`, the same as HEXEDIT1.
- `G6900` shows the menu; `D` opens «РЕДАКТОР ПАМЯТИ»; `.` returns to
  the monitor prompt.
- The difference printout itself was not exercised in the emulator.

## Unresolved differences

- **Body 070F (image 095F), inside the EPROM programming loop:**
  HEXEDIT1 has `NOP`, HEXEDIT2 has `INR B`. Which is right cannot be told
  without the programmer hardware; HEXEDIT2's `INR B` was kept.
- **Body 056E (image 07BE), handling bytes 80–FF:** HEXEDIT2 sends them
  to the same branch as control characters (`JM 0580`); HEXEDIT1 prints
  them as normal characters (`JM 0576`). Probably the ASCII column of
  the dump.
