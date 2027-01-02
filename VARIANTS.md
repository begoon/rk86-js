# Other RK computers in this emulator

Research and plan for running the relatives of the Radio-86RK natively: the
Mikrosha, the Apogey BK-01 and the Partner 01.01. Started 2027-01-02.

**Conclusion.** The Mikrosha and the Apogey are feasible without slowing the
emulator down or weakening the debugger. The Partner is a different class of
work and won't be added (decided 2027-01-02).

## Status

- [x] 1. Route memory accesses to the chips by page; speed benchmark
- [x] 2. Mikrosha: VI53 timer, keyboard, second PPI, second character set
      (`?machine=mikrosha`)
- [x] 3. Apogey: three-channel sound, second character set, colour
      (`?machine=apogey`)
- [x] 4. Choice of the computer: on the page, `?machine=`, in the catalog, the terminal
      (`--machine`) and the web component (`machine`)
- [x] 5. The Partner: no. This isn't a universal emulator like Emu80: its strength is the
      library of games ported to the RK, and the computers close to the RK

## What was tried

The original monitor ROMs were booted on the unchanged core with only another
`MachineProfile`, and every original (`static/files/*.rkm` and `*.rka` now) was loaded and started, without key input:

| | Boots to its prompt | Programs that draw their own screen |
|---|---|---|
| Mikrosha | yes | 43 of 43 |
| Apogey BK-01 | yes | 21 of 22 (`spbattle.rka` waits for a key at the boot screen) |

So the CPU, the VG75, the DMA and the address decoding carry over. The screens
were only compared with the boot screen after 3 and 8 seconds: sound, keys,
fonts and correctness were **not** checked. The four Mikrosha games that survive
only as `.rkp` were not run.

The profiles used:

| Field | Mikrosha | Apogey BK-01 |
|---|---|---|
| `ram_end` | 7FFF | EBFF |
| `rom_start` | F800 | F000 |
| `boot_address` | F800 | F800 |
| `keyboard_ppi_base` | C000 | ED00 |
| `crtc_base` | D000 | EF00 |
| `dma_base` | F800 | F000 |
| `peripheral_window` | 800 | 100 |

The Apogey's DMA really answers writes in all of F000-FFFF; the single window size
of a profile covers F000-F0FF only.

## The Mikrosha: what was checked

- The writes of the CPU to memory and to the chips (without the ones next to the
  stack pointer), in order, for 5 seconds without keys: the same as in the
  86rk.ru emulator for all 43 `.rkm` originals.
- Text and pixels against Emu80 at 3 and 8 seconds: the same, or apart by the
  phase of an animation, in the games looked at. Not every difference was
  followed up.
- Pitches with keys pressed, against the frequencies 86rk.ru gives its
  oscillators: the same notes to within a few percent of their total time, where
  the sound comes from the timer. Some games (`peshera.rkm`) click the speaker with
  bit 1 of port C instead; those clicks are not in that log.
- In the browser: boot, `cybernoid.rkm`, keys in `tank.rkm`, the debugger.

Differences from the reference emulators, on purpose:

- Counters nobody programmed run freely. Ten games read counter 1 as their
  random number. 86rk.ru gives a constant 0, and there `tank.rkm` ends right after
  its instructions with «ШЕФ ДОВОЛЕН ВАМИ»; the same happens here with a constant.
- Reverse video works as on the RK, as on 86rk.ru; Emu80 leaves it out.

The Mikrosha's tape is slower: its Monitor writes half a bit in 1177 to 1301 ticks (the RK
and the Apogey in 767 to 826). Every `.rkm` and `.rka` of the catalog was loaded with the
Monitor's `I` command and compared with the file; only `columns.rkm` differs, because it
overwrites the work variables of the Monitor (760C-76CF).

Not done: the four `.rkp`.

## Hardware differences

From the Emu80 configurations and from our ports (`PATCHES.md`).

| | Mikrosha | Apogey BK-01 | Partner 01.01 |
|---|---|---|---|
| CPU clock | 1.78 MHz | 1.78 MHz | 2 MHz |
| VG75 clock | 1.33 MHz | 1.33 MHz | 1.5 MHz |
| RAM | 32 KB | 59 KB (0000-EBFF) | 64 KB, banked |
| ROM | 2 KB | 4 KB | two of 8 KB, and ROMs of the modules |
| Memory map | fixed | fixed | chosen through a PROM (D14), module windows |
| Keyboard | ports A and B swapped, modifiers on other bits | as on the RK | its own matrix |
| VI53 timer | D800, gated by port C of the keyboard PPI | EC00, three channels | on the colour card |
| Other sound | tape output | tape output | beeper |
| Second PPI | C800; bit 7 of port B chooses the character set | EE00, ROM disk | none on the board |
| Character sets | 2, chosen by the PPI | 2, and colour | its own font |
| Colour card | none | none | MCPG, 4 KB of its own RAM |
| Interrupts | none | none | every frame |

Ports of the Mikrosha: VG75 D000 (parameters) and D001 (commands), VT57
F804-F808, VI53 D800-D803. More in `info/MIKROSHA.md`; note that its table gives
the second PPI at C000 and the VG75 registers the other way round.

## Gaps in the emulator

1. **VI53.** Shared by all three computers, so the second one costs much less than
   the first. Its output should be worked out from the clock when it is needed,
   not counted on every instruction.
2. **Sound.** The hardest part. `SpeakerSynth` takes the edges of one 1-bit
   speaker; the Apogey mixes three channels. The VI53 goes on during the DMA stops,
   while the speaker uses `SoundClock`, which leaves them out on average. Both have to
   be put on one time scale.
3. **Keyboard.** One `key_table` and one wiring of the ports, in `Keyboard` and
   `Memory.ppi_read()`.
4. **Fonts.** One font, `rk86_font_image()`. The cache of the renderer has to know the
   character set.
5. **The RK is assumed** by the terminal and the web component (always
   `RK86_CLASSIC`), by the built-in symbols of the debugger (`rk86_symbols.ts`), by
   the charmap, and by the CPU clock, which is written down twice (`Runner.FREQ` and
   `CPU_FREQ` in `web/sound.ts`).
6. **Snapshots** need the state of the VI53, the second PPI and the character set,
   and must still load the old formats.
7. **Interrupts** (Partner only). `i8080.ts` reports EI and DI but never accepts an
   interrupt, and HLT holds the PC.

### The debugger

The Mikrosha and the Apogey have a flat 64 KB, so breakpoints, history, heatmap,
search and the memory map keep working. They need symbols for each monitor and the
VI53 in the «Периферия» tab.

The Partner's banks break the rule that an address names one byte. `read_raw()`,
breakpoints, history, heatmap, search, symbols and snapshots all depend on it. This
is the main reason to postpone it.

## Speed

`just bench` on the development Mac, medians of three runs of each version in turn:

| | Before the page table | After |
|---|---|---|
| `donut.rk` | 245 times the real computer | 249 |
| `tseh86.rk` | 270 | 279 |

The checksums of the memory are the same. Measure both versions on the same idle
computer: the numbers mean nothing elsewhere. Phones and the drawing of the screen have
not been measured.

## Design

- `Memory` has a table of 256 pages that tells which chip answers reads and
  writes (`map_pages()`). Pages of plain memory skip the chips. A new chip is a new
  number in the table and its own read and write methods.
- The state of the VG75, the VT57 and the keyboard PPI stays in `Memory`: every one
  of these computers has exactly one of each, and snapshots, debugger and tests
  use it there. The VI53 and the second PPI should be objects of their own.
- The computers are built in and fixed: what differs besides addresses (timer,
  keyboard, fonts, ROM) belongs to them. Profiles made by the user still only
  move addresses.
- The RK must not change: screen goldens, snapshots and the benchmark's checksum
  stay as they are.

## Checking against other emulators

- **Emu80** has `mikrosha`, `apogey` and `partner`, with ROMs and fonts:
  `just emu80-compare gold.rkm 5 9 --machine mikrosha --keys 4:Space`.
- **86rk.ru**: `just emu86rk-compare` takes the same options. Its copy in
  `tools/86rk/vendor/` can be the Radio-86RK, the Mikrosha and the Apogey
  (`--machine apogey`).
- **Our ports.** 86 originals (47 Mikrosha, 22 Apogey, 17 Partner) have a version for
  the RK in the catalog, so an original and its port can run side by side.
- **Apogey, results.** All 22 originals make the same CPU writes in the same order as
  on 86rk.ru for 5 s without keys, leaving out E10A (a counter of the monitor's
  keyboard routine, which depends on how long Enter was held) and the first write of
  `mars-bk.rka` (what A held at the start). With keys, most screens are the same
  there and in Emu80 after 4 and 7 s; `digger`, `froggi15`, `liqsky`, `marafon` and
  `spbattle` differ in moving pictures and weren't followed up. Pitches agree in the
  six games compared. None of them plays two counters at once, so the mix is only
  checked by a unit test. The loudness of the mix is a guess.
- **Sound**: `SiteRk86.tones` has the frequencies 86rk.ru sets, to compare with the
  edges `runner.sound` gets; the rest needs listening.

The ROMs and fonts of the Mikrosha and the Apogey are in `static/computers/`; publishing
them on rk86.ru was agreed on 2027-01-02.

## Originals in the catalog

161 files of other computers are in the catalog: 88 of the Apogey, 73 of the Mikrosha.

- 64 originals of the games ported to the RK here, with the key scenarios of their ports.
  `shturm.rka` isn't there: it sets SP to 76CD, the stack of the RK's monitor, and
  restarts for ever here, on 86rk.ru and in Emu80.
- 97 more from the `GAMES` folders of 86rk.ru, each run with its own key scenario
  (`tools/screens/scenarios.json`). `tools/catalog_versions.txt` says which of them are
  versions of RK programs. Seven variants of files that are there were left out:
  BDASHALL, BDASHFRM, PACMAN2 and the files without colour of GONKI!, RIKOSHET!, UDAV!
  and XONIXZM!. `football.rka` starts at 0100, not at its load address.

What else there is, counted by contents on 2027-01-02:

| | Files | Different programs | Where |
|---|---|---|---|
| Mikrosha | 681 | 506 | 504 on 86rk.ru, most in its `UNSORTED`; none in Emu80 |
| Apogey | 464 | 187 | 184 on 86rk.ru, 141 in Emu80, 104 in the TOSEC set of rk86-unsorted |

These counts include the originals above, and versions of the same game. Six are in the
RK's catalog byte for byte.
