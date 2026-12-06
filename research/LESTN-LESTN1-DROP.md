# Игра Лестница-1: LESTN.RK, LESTN1.GAM, LESTNICA.GAM

The catalog had three files of «Игра Лестница-1» (author Ю.Б. Симонов).
Only LESTNICA.GAM is kept; LESTN.RK and LESTN1.GAM were removed.

| File         | Range     | Checksum | E6 marker |
|--------------|-----------|----------|-----------|
| LESTN.RK     | 0000–1F1F | 6E47     | no        |
| LESTN1.GAM   | 0000–1F1F | D4B3     | yes       |
| LESTNICA.GAM | 0100–1F1F | AE8B     | yes       |

## LESTN1.GAM vs LESTNICA.GAM: the same program

- LESTN1.GAM loads at 0000 and starts with an empty page: `55 00 01`
  and then zeros, which execute through into 0100. LESTNICA.GAM loads
  straight at 0100 without that page.
- From 0100 on the code is byte-for-byte identical. The only
  differences are 63 bytes in 0800–085F, the variable area. The code
  initialises it at startup (for example `0103: LXI H,0814; MVI M,07`),
  so the differences are runtime state left over from when each copy
  was saved.
- Both reach the game screen («ТИХОЕ МЕСТО») in the emulator, with a
  correct status line:
  `УРОВЕНЬ 01   ПОПЫТКИ 07   ОЧКИ 0000   ВРЕМЯ 38`.

LESTN1.GAM therefore duplicates LESTNICA.GAM.

## LESTN.RK: a broken modification

It is the LESTN1.GAM image (same load address and empty first page)
with 8 code bytes changed:

| Addr             | LESTN.RK                     | LESTN1 / LESTNICA |
|------------------|------------------------------|-------------------|
| 0100             | `LXI SP,D6FF`                | `LXI SP,69FF`     |
| 015C, 07C5, 07D0 | `LXI H,77BC`                 | `LXI H,77C1`      |
| 016F, 0187       | `CPI 9B`                     | `CPI A0`          |
| 018E             | `LXI B,2801`                 | `LXI B,3001`      |
| 06E6             | `JZ F836` (cold monitor start, clears the screen) | `JZ F86C` (warm prompt) |

Someone tried to move the playfield 5 columns to the left and change
the exit. Two problems:

1. **The stack is not in RAM.** D6FF is inside the VG75 window on both
   the Радио-86РК (C000–DFFF) and the Микроша (D000–D7FF). D6FD, where
   return addresses land, decodes as the VG75 status register, so each
   `RET` gets a garbage high byte. In the emulator the title screen
   appears, but pressing P never starts the game (it ends at SP=D6FD,
   PC=015E, even after a 9 s wait). This would also fail on real
   hardware.
2. **The layout change is incomplete.** With only the stack fixed back
   to 69FF, the game starts and the field is drawn 5 columns left as
   intended, but the status line was not adapted and comes out garbled:
   `УРОВЕНЬ......01ПЫТКИ......07КИ......0000ЕМЯ......38`.

Making it work properly means reverting all 8 bytes, which turns it
back into LESTN1.GAM, so it was dropped rather than patched.

## How it was checked

- Memory images compared after loading each file into an 8 KB buffer
  at its load address.
- Emulator runs:
  `bun src/lib/terminal/rk86_terminal.ts --headless --timeout 14 --screen out.txt --input "*2500,KeyP,*9000" static/files/<FILE>`.
