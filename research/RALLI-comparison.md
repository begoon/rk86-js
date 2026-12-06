# RALLI.RK on Radio-86RK: screen shifted by 5, Партнёр ports

| File     | Range     | Title screen |
|----------|-----------|--------------|
| RALLI.RK | 0000–0FFF | «Ралли», Захаров Д.А., Москва 1989, ASSM *МИКРОН*, «для Микроши и Радио-86РК», ZD CORP |

Nothing is patched yet. This note records what the file does and what a
fix would involve.

## Summary

RALLI.RK draws everything 5 columns to the left of where the Radio-86RK
monitor puts its text, on both the title and the game screen. The cause
is in the program, not in the emulator. It is most likely a Партнёр-01.01
build, the same family as BARMEN.RK, PACMAN.RK, KLAD.RK, PITON.RK and
LOMAZE.RK (see BARMEN-comparison.md, PACMAN-FIX.md, KLAD-comparison.md,
PITON-comparison.md and MAZE-comparison.md). It also writes to addresses
that are a different chip on Партнёр; on a Radio-86RK they are the
VG75's registers.

## Screen origin 77BD

RALLI writes straight to video memory and assumes the screen's top-left
corner is 77BD (row 3, column 3 of the 78×30 buffer). That is Партнёр's
origin. The Radio-86RK monitor's corner is 77C2 (76D0 + 3·78 + 8).

- The title box is drawn from 77BD (`00F3 LXI B,77BD`) and spans
  columns 3–59.
- The road and the car in the game are 5 columns to the left too.
- Text printed through the monitor would land in the right place, but
  nearly all of RALLI's output is written directly to memory. The whole
  picture moves together, so nothing visibly clashes.

The emulator's display handling is not involved: RALLI uses no F0–FF
codes and no field attributes, and every frame starts at the start of
the buffer.

## Hardcoded screen addresses

The disassembly finds about 30 addresses inside video memory. All of them
appear to assume the 77BD origin:

| Address | Instruction | Address | Instruction |
|---------|-------------|---------|-------------|
| 0003 | `LXI D,76D1` (probably the screen clear) | 0375 | `LXI D,7909` |
| 005A | `LXI H,77D4` | 0386–0404 | 11 × `LXI D,793E…7943` |
| 0060 | `LXI H,77E5` | 0419 | `LXI D,78E8` |
| 0078, 009B | `LXI H,7D07` | 0460 | `LXI D,7984` |
| 00C4, 00DE | `LXI H,7C5A` | 046C | `LXI B,79B6` |
| 00F3 | `LXI B,77BD` (title box) | 04B5 | `LXI D,797D` |
| 011C | `LXI H,77FF` | 0E8C | `LXI H,7720` (may be data) |
| 0188 | `LXI H,7E62` | | |
| 018E | `LXI D,7EB0` | | |
| 0233 | `LXI D,78F4` | | |

Not every one is necessarily tied to the origin. 76D1, 7E62/7EB0 and
7720 could be clears or copies of whole areas, so each needs checking
before a +5 patch.

## Writes to D802 and D903

When the game starts, RALLI writes `CD` to D802 and `02`, `03` and `06`
to D903 (sites 0096, 00E9–00EE, 01BA, 02F6–036B).

- On Партнёр, D900 is the keyboard ВВ55. Writes like these to its
  control register set and clear single port C lines, so this is most
  likely its sound.
- On a Radio-86RK, C000–DFFF all select the VG75: D903 is its command
  register and D802 its parameter register.
- The VG75 reads a command by its top 3 bits. 86rk.ru's VG75 code
  (`august.crt_8275.js`) masks commands with E0h, so `02`, `03` and `06`
  are all Reset, which stops the display. RALLI never sends the Start
  Display command that would turn it back on.
- Expected on real hardware: the screen goes black, or at least glitches,
  as soon as the game makes a sound. This has not been tested on
  hardware or on 86rk.ru.
- This emulator treats only exactly `00` as Reset
  (`src/lib/core/rk86_memory.ts`) and ignores these bytes, so RALLI looks
  fine here.

## Other observations

- The game takes its keyboard input through the monitor, not the
  keyboard ВВ55 directly, so the keys work on a Radio-86RK.
- The title says «для Микроши и Радио-86РК». The Микроша's timer ВИ53
  sits at D800, so the D802/D903 writes might be meant for the Микроша.
  It has the same screen memory (76D0–7FFF, info/MIKROSHA.md), but its
  screen origin isn't documented here. Whether 77BD is the Партнёр's or
  the Микроша's origin is an inference, not verified.

## Options (not done)

1. Screen patch, like PACMAN-FIX.md: add 5 to every origin-relative
   address above. This is not a one-byte fix like BARMEN.RK.
2. Sound: skip the D802/D903 writes so the VG75 is never reset (the game
   goes silent), or redirect them to the Radio-86RK's sound output (a
   bigger patch).
3. Emulator: treat any command 00–1F as Reset, as the real chip and
   86rk.ru do. RALLI would then go blank here too, as it presumably does
   on hardware, so this only makes sense together with option 2.

## Verification

Run in the emulator headless (title and game screens, VG75 and DMA
writes logged), linear disassembly of the whole file, and a read of
86rk.ru's `august.crt_8275.js` for the command decoding.
