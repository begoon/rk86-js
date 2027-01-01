# Screenshot testing

Every program in `static/files/`, plus the test cards in
`tools/screens/cards/`, is run headless and captured at a few points in
emulated time. Each capture is stored twice, as decoded screen
text and as a PNG painted by the real canvas renderer. Changes to the
emulator core (CPU, memory, VG75/DMA handling, keyboard, runner) or to the
renderer then show up as differences against these goldens.

```bash
just screens                  # check all programs (about 3.5 s)
just screens ALIAZ1.RK        # check some programs
just screens-update           # accept the current output as the goldens
just screens-update ALIAZ1.RK # accept for some programs only
```

`bun test` runs the same check (`tests/screens.test.ts`), so `just test`
fails when a capture changes.

## What a run does

For each program `tools/screens.ts`:

1. builds a machine like the terminal does (classic profile, monitor
   `mon32.bin` unless the scenario says otherwise, colour mode `color1`,
   the web default);
2. loads the file. A JSON snapshot is restored; any other file is placed
   in memory and started by typing `G<entry>` + Enter into the monitor at
   1 s of emulated time, the way the web emulator's «Запустить программу»
   does (`monitor_go_sequence`);
3. feeds the scenario's key input after that Enter;
4. runs the CPU with `runner.run_until(ticks)` and, at every shot time,
   calls `CanvasRenderer.update()` and dumps the screen.

Times are emulated seconds since power-on, counted in CPU ticks at
1.78 MHz. Nothing reads the wall clock, so every run and every machine
gives the same bytes. Tape output is ignored.

## What is captured

`tests/screens/<program>/<t>s.txt` is the decoded screen from
`decode_screen()` (`src/lib/core/rk86_screen_cells.ts`), the i8275 cell
decoder that the canvas renderer uses too:

```
screen 78x30 char_height 10 underline 9 transparent 1 base 76D0 cursor 8,3 color color1 ready 1
<one line per row, glyphs mapped to Unicode with rk86char, trailing spaces trimmed>
attributes
<only when the frame has field attributes: one character per cell>
```

In the attribute layer `.` means no field attribute has been latched yet,
`|` is a field attribute cell itself, and any other character is
`0-9A-Za-z@#`[attrs & 0x3F]: D0 HGLT, D1 blink, D2 GPA0, D3 GPA1,
D4 reverse, D5 underline.

`tests/screens/<program>/<t>s.png` is the canvas at scale 1 (468×300 for
the standard 78×30 screen with 10-line rows). `src/lib/web/renderer.ts`
runs unchanged; `tools/screens/canvas_shim.ts` stands in for the browser
canvas: `fillRect`, `drawImage` with nearest-neighbour scaling, the
`multiply` and `difference` composites, a 1-bit BMP `Image` for the font
and `document.createElement("canvas")`. Everything is opaque and glyph
pixels are either 0 or 255, so the composites are exact and should match
Chrome pixel for pixel. `tools/screens/png.ts` writes palette PNGs with no
timestamps, so with the same zlib, equal pixels give equal bytes and the
check can compare files byte for byte. The compressed bytes also depend on
the zlib build inside Bun, so when the bytes differ the check decodes the
golden and compares pixels; only a pixel difference counts as a change.
`--update` likewise keeps a golden PNG whose pixels are unchanged, so a
zlib change in a Bun upgrade doesn't rewrite every PNG.

The two layers tell changes apart:

| text | pixels | likely cause |
| --- | --- | --- |
| same | changed | painting: renderer, colours, font, cursor or blink drawing |
| changed | changed | screen content: core, decoder, program behaviour, timing |
| changed | same | header only, for example cursor position or `ready` |

## Scenarios

`tools/screens/scenarios.json`:

```json
{
    "defaults": { "shots": [3, 6, 12] },
    "programs": {
        "EXAMPLE.GAM": {
            "input": "*2000,!,Space,*1500,!,KeyS,Enter,*2000,!",
            "monitor": "mon32-color.bin",
            "color": "color3"
        },
        "DEMO.RK": { "shots": [4, 8, 15] },
        "BROKEN.RK": { "skip": "why it is skipped" }
    }
}
```

- `input`: key codes (`KeyA`, `Digit1`, `Space`, `Enter`, `ArrowUp`, …),
  `*N` and `!`, separated by commas. Input starts right after the `G`
  command's Enter (about 1.3 s after power-on; a snapshot's input starts
  at 1 s). The tokens run one after another:
  - a key is pressed and held until the program reads the keyboard and
    sees it pressed, then 50 ms more (for programs that debounce), then
    released; the next token waits until the program sees the release
    (at most 1 s: many programs stop scanning a key once they took it).
    So every key lands, however rarely the program polls, and one token
    is one press. A key the program doesn't read within 5 s fails the
    scenario with an error. This differs from the terminal's `--input`,
    which holds every key for a fixed 50 ms;
  - `Shift+` before a key, as in `Shift+Minus`, holds the shift key
    around it;
  - `:N` after a key, as in `Space:200`, holds it N ms after the program
    saw it, instead of 50 (for programs that check the key twice);
  - `*N` waits N ms. Use it where the program needs time after a key,
    for example to draw the next screen before a shot;
  - `!` takes a shot at that moment. In `*12000,!,ArrowRight,*3000,!`
    the shots are just before ArrowRight and 3 s after the program took
    it. Marker shots are named by their time, rounded to 0.01 s.
- `shots`: emulated seconds since power-on, for shots not tied to the
  input. Taken in addition to the `!` markers. Without `shots` a program
  gets the default times, unless its input has a `!`.
- `monitor`: a monitor ROM from `static/files/`, for example
  `mon32-color.bin` for the colour programs that expect visible
  field-attribute mode.
- `color`: `mono`, `color1`, `color2` or `color3`.
- `tv_crop`: `true` captures only the part of the frame an old TV shows
  (the КАДР ТВ option, `tvWindow` in `src/lib/web/renderer.ts`). Only the
  PNG is cropped; the text dump is the whole frame.
- `skip`: leave the program out, with the reason.

Without an entry a program gets the defaults. With the defaults alone,
Most games wait on their title screen for a key, so with the defaults
alone they would show the same screen at all three times. The games have
scenarios that get past the title: as a rule the captures show the title,
the settings or instructions screen, and the game in progress. 78 of the
214 catalog programs still show one screen in all captures, mostly
languages, utilities and demos, plus a few games that could not be
advanced (BULNIK.GAM halts after drawing) and
the multi-game packages, which are captured on their game selector.

Writing input for a game:

- Put a `!` after each pause whose result should be captured:
  `*2000,!,Space,*1500,!` shows the title, then the screen after Space.
  With fixed `shots` instead: input starts about 1.2-1.5 s after power-on,
  so wait about 2.5 s (`*2500`) before the first key when the title
  should still be on screen in the 3 s capture.
- Write each key once: it is held until the program takes it. Repeat a
  key only for a real repeated action, such as moving three steps.
- Menu letters are the Latin keys under the Cyrillic ones: П is KeyP,
  З is KeyZ.
- Keep the last capture at about 25 s or less, so the suite stays fast.

## Test cards

Catalog programs start with clean RAM and seldom leave anything visible
where the VG75 stops displaying, so they don't show changes to that
handling. For example, the F2/F3 end-of-frame fix changed no catalog
capture. Test cards are small programs written for the tests, in
`tools/screens/cards/*.asm`. They are assembled with `asm8080` at run time
and started through the monitor like any other program. Their goldens are
in `tests/screens/<name>.asm/`, and their scenarios are in
`scenarios.json` under the same name. They don't appear on the `/catalog`
page.

`vg75-card.asm` programs the VG75 and DMA itself and shows the next phase
on every key press (its scenario presses Space every 1.1 s and takes one
capture per phase):

| Capture | Phase |
| --- | --- |
| 1.8 s, 2.9 s | row end codes F0 F1 F4 F5 F8 F9 FC FD (bit 1 clear) with text after them, transparent and visible mode, also F0 in column 0 and in the last column; after the stop-DMA codes the next row starts right after the code |
| 4 s – 11.7 s | one frame end code each, F2 F3 F6 F7 FA FB FE FF (bit 1 set), transparent mode, with text after it and on rows below; with bit 0 set the next frames start after the code |
| 12.8 s | F2 in visible mode |
| 13.9 s – 17.2 s | field attributes 80-BF: transparent, visible, 8 scan lines (underline line 7), 12 scan lines (underline line 5) |
| 18.3 s | 64×25 geometry with text in the corners |

`vg75-dma-card.asm` shows where the DMA starts a frame. Each phase fills
a 78×30 buffer with the row letter in column 0 and column digits after
it, puts one code in it and reprograms the VG75 and DMA:

| Capture | Phase |
| --- | --- |
| 1.8 s | F3 at row 10 column 40: the screen starts at row 10 column 41 and wraps through the buffer start |
| 2.9 s | F2 at the same place: rows 0-10 up to column 39, no shift |
| 4 s | F7 at the same place, the same as F3 |
| 5.1 s | FF at row 0 column 48 with 34 rows, as ATTACK.RK does: the screen starts at row 0 column 49 |

`tv-crop-card.asm` fills the monitor's buffer with dots and draws a box
on the edges of the TV window (columns 6-73, rows 2-28). Its scenario
turns on `tv_crop`, so the 2 s capture is 68×27 cells with the box as
its border.

To add a case, add a phase record and a text table to a card, or add a
new card, then add or extend its scenario.

## When the check fails

The run lists each changed capture as `text`, `pixels` or both, writes
the actual output to `tests/screens.out/<program>/` (gitignored) and
prints the path of `tests/screens.out/index.html`. That page shows the
golden, the actual image and a diff (unchanged pixels dimmed, changed
pixels red) side by side, with the changed text rows below.

If the change is intended, for example a renderer fix, accept it with
`just screens-update` (or for the affected programs only) and commit the
new goldens with the change, saying in the commit message why they
changed. If it is not intended, it is a regression.

## Performance

On the development Mac a full run (219 catalog programs and the test
card, 675 captures) takes about 3 s with 8 worker processes and about
13 s in one process (`--jobs 1`); emulation alone runs at roughly 350×
real time. The goldens take about 1.7 MB (0.8 MB PNG, 0.9 MB text).

## Code involved

- `tools/screens.ts`: runner, comparison, report; `--update`,
  `--jobs N`, program names.
- `tools/screens/canvas_shim.ts`, `tools/screens/png.ts`: headless canvas
  and PNG.
- `tools/screens/scenarios.json`: per-program input and settings.
- `tools/screens/cards/*.asm`: test cards (see above).
- `src/lib/core/rk86_runner.ts`: `run_until(ticks, on_batch_complete)`,
  the synchronous loop. It shares `step()` and `batch_hooks()` with
  `execute()`, so headless and paced runs are tick-for-tick identical.
- `src/lib/core/rk86_screen.ts`: `blink_off` / `tick_blink()`, the field
  attribute blink phase (320 ms), driven by CPU ticks like the cursor
  (it used to sample `Date.now()`). Held visible in turbo, like the
  cursor.
- `src/lib/core/rk86_screen_cells.ts`: `decode_screen()`, the i8275 cell
  decoder moved out of the canvas renderer.
- `src/lib/core/rk86_charmap.ts`: `rk86char()`, moved out of the
  terminal.

## Not covered yet

- The terminal renderer (`TerminalRenderer` in `rk86_terminal.ts`) still
  has its own copy of the cell decoding and is not captured.
- Sound, tape and the light pen.
- The shim has not been compared with Chrome automatically. A one-off
  check: open the same program in the browser at scale 1 and compare the
  canvas `getImageData` with the PNG.
- Scenario input for the programs that stop on a title screen (see
  above).
