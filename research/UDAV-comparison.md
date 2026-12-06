# Игра Удав: UDAV.GAM vs UDAW.GAM

Two catalog entries of «Игра Удав» (Попов С., ЛЭМЗ, 1986):

| File     | Range     | Checksum | E6 marker |
|----------|-----------|----------|-----------|
| UDAV.GAM | 0000–07FF | C273     | yes       |
| UDAW.GAM | 0000–07FF | 3A0F     | yes       |

**Verdict:** same game. UDAW.GAM is a deliberate adaptation of UDAV.GAM,
not a corrupted copy. Both work in the emulator. They differ in how they
read the keyboard, how they make sound, and game speed. Nothing needs
patching.

## Same program

The title, texts, «УДАВ» lettering and game logic are the same. The
1,361 differing bytes come from a re-assembly: from 0010 on, much of the
code sits one byte later, and all jump and call targets were updated to
match (for example `JMP 0560` → `JMP 055D`, `JZ 03B0` → `JZ 03B1`,
`CALL 0204` → `CALL 0206`).

## What UDAW.GAM changes

| | UDAV.GAM | UDAW.GAM |
|---|---|---|
| Arrow keys (0018) | reads the keyboard chip directly: `MVI A,FD / STA 8000 / LDA 8001`, bits 40/80/10/20 | asks the monitor: `CALL F81B`, then `CPI 18/1A/19/08` |
| Pause on УС (003E) | `LDA 8002 / ANI 40 / JNZ` — otherwise `CALL F803` waits for a key | the check is skipped (`JNZ` → `JMP` at 0043) |
| Sound (00A4, 01E2, 0680, 0702) | toggles bit 1 at 8002 (`MVI M,02` / `MVI M,00`) | toggles bit 1 at C002, each pulse wrapped in `DI` … `EI` |
| Delay per game step (`RST 1` at 0080, `MVI A` at 0084) | `MVI A,14` | `MVI A,38`, about 2.8× slower |
| Title-screen key wait (0550) | `LXI H,8000 / MVI M,00 / INX H / MOV A,M / CPI FF` | `CALL F81B / CPI FF` |

## Why it was probably done

- Reading keys through the monitor works on any machine. Reading 8000
  directly works only where the keyboard chip sits at 8000, as on the
  Радио-86РК; on the Микроша it is at C000.
- C002 is the Микроша's port C, where `info/MIKROSHA.md` lists the
  tape-recorder line.
- The added `DI`/`EI` drive the Радио-86РК speaker line (INTE).
- So UDAW looks like a version meant to run, and make sound, on both the
  Микроша and the Радио-86РК. ЛЭМЗ, credited in the game, is the factory
  that made the Микроша.

## Consequences on the Радио-86РК and in the emulator

- **UDAV.GAM is silent in the emulator.** The emulator only produces
  sound from `DI`/`EI` (INTE), and UDAV has none. Whether it makes sound
  on a real Радио-86РК is not confirmed: the monitor sets the lower half
  of port C as output (control word `8A` at F836), but it is not
  confirmed that PC1 is wired to the speaker.
- **UDAV.GAM controls feel snappier.** One `RST 1` delay is about
  20·256·15 ≈ 77k cycles (about 43 ms at 1.78 MHz), and it keeps the
  УС pause.
- **UDAW.GAM has sound, but is slower and can miss short key presses.**
  Its delay is about 56·256·15 ≈ 215k cycles (about 120 ms), and it checks
  the keyboard once per delay. The headless terminal holds each key for
  only 50 ms, so a single scripted press was often missed until it was
  repeated. A person normally holds a key longer, but a quick tap can
  still be missed.
- **UDAW.GAM's C002 writes hit the display controller.** On the
  Радио-86РК, C000–DFFF is the VG75 window (mask E001), so C002 is its
  parameter register. The emulator ignores these writes and the screen
  looks normal. On real hardware they are most likely harmless, but this
  is not confirmed.

## Emulator check

`bun src/lib/terminal/rk86_terminal.ts --headless --timeout N --screen out.txt --input "…" static/files/<FILE>`

- In both, the title appears, then «СКОРОСТЬ (0-9)?» and
  «СЛОЖНОСТЬ (1-9)?», then the play field.
- For UDAW.GAM each key had to be repeated (for example eight `Space`
  presses on the title, twelve `ArrowUp` presses in the game) because of
  the 50 ms key hold described above.
- Pressing up turns the snake upward in both (snake head «О» with a
  vertical «#» body in the middle column).
- A single key held 50 ms is enough for UDAV.GAM.

## Recommendation

Keep both, since they are different variants rather than a good copy and
a broken one, and add a line to each info.md saying how they differ:

- UDAV.GAM: original, direct keyboard reading, pause on УС, no sound.
- UDAW.GAM: keys read through the monitor, sound, slower, no pause, made
  to run on the Микроша too.
