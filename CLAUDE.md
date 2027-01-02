# Project

JavaScript emulator of the Radio-86RK (Intel 8080) computer. SvelteKit
+ TypeScript; also shipped as a `<radio86-emulator>` web component and
the `rk86` npm package (terminal emulator).

`docs/` is served by GitHub Pages at rk86.ru: `docs/` (root) = the
production build, `docs/beta/index.html` redirects old emulator links to the root, `docs/monitor/` = separately maintained.

The previous vanilla JS implementation lived under `classic/` and was
removed from `master`; the last commit containing it is the tip of the
`classic` branch. The `/classic/` URL is preserved as an HTML redirect
to the root via `src/routes/classic/+page.svelte`.

`/articles` and `/articles/` redirect to https://articles.rk86.ru/ (the
Радио magazine articles site, repo begoon/rk86-articles) via
`src/routes/articles/+page.svelte`. Deeper `/articles/…` paths are
missing on GitHub Pages, so `static/404.html` (served for every missing
path) redirects them there with the rest of the path, query and hash.

## Toolchain

`bun` as runtime/test-runner and `just` as the task runner. Single root
[`Justfile`](Justfile).

Install (macOS/Linux):

```bash
curl -fsSL https://bun.sh/install | bash    # bun
brew install just                            # just (or: cargo install just)
```

See [bun.sh/docs/installation](https://bun.sh/docs/installation) and
[just.systems/man/en/packages.html](https://just.systems/man/en/packages.html)
for other platforms.

### Commands

- `just` — `just test-js build` (default)
- `just install` — `bun install`
- `bun run dev` — dev server (http://localhost:5173)
- `bun run build` — static build to `build/`
- `bun run check` — svelte-check type checking
- `just test` — unit tests + i8080 CPU tests
- `just test-ci` — full CI suite
- `just screens [names]` / `just screens-update [names]` — catalog
  screenshot regression check / accept new goldens (see
  [SCREENSHOT-TESTING.md](SCREENSHOT-TESTING.md)); also run by `bun test`
- `just bench [names]` — speed of the core without a browser and a
  checksum of the result, to compare two versions
- `just emu80-compare <file> [seconds…]` — run a program here and in
  Emu80, and compare the screens (see "Comparing with Emu80")
- `just emu86rk-compare <file> [seconds…]` — the same with the emulator
  of 86rk.ru, without a browser (see "Comparing with 86rk.ru")
- `just record <story.json> <out.mp4>` — demo video of a program with
  sound and captions, played headless from a story file; the format is
  at the top of `tools/record.ts`, `tools/record/tally.json` is an
  example. Needs `ffmpeg` and `uv`
- `just release` / `just release-root` — production deploy to `docs/`
  (no BASE_PATH)
- `just serve [port]` — static HTTP server from `docs/`
- `just clean` — `git clean -fdx -e .claude`
- `just terminal-run [args]` — run terminal emulator locally
  (executes `src/lib/terminal/rk86_terminal.ts` under bun directly;
  does not use the regenerable `rk86.ts` bundle intermediate,
  which is produced only by `just terminal-build` when publishing)
- `just terminal-build` — bundle terminal to `packages/rk86/rk86.js`
- `just terminal-bump` / `just terminal-tag` — release the `rk86` npm
  package: bump in a PR, then push the `rk86-vX.Y.Z` tag; GitHub
  Actions publishes with trusted publishing (see RELEASING.md)
- `just component-build` — bundle the web component to
  `packages/radio86-emulator/radio86-emulator.js` (gitignored)
- `just component-bump` / `just component-tag` — release the
  `radio86-emulator` npm package the same way: bump in a PR, then push
  the `radio86-emulator-vX.Y.Z` tag (see RELEASING.md)
- `just build-asm` — assemble i8080 programs in `info/asm/`

### Comparing with Emu80

`just emu80-compare hwscroll.rk 3 6` (`tools/emu80_compare.ts`) runs a
catalog file, or any path including `.asm`, in both emulators and prints
the text screens side by side; PNGs, the pixel difference and
`index.html` go to `tests/emu80.out/<name>/` (gitignored). Seconds count
from the program's first instruction. Emu80 runs over ssh on `EMU80_HOST`
(default `hpz`), which needs the `emu80-mcp` command, and is driven
through its MCP server. Both get the same monitor ROM and CPU ticks; there
is no key input, and only the first tape block is loaded. A picture one
frame away counts as the same. Blinking and random pictures can still
differ: compare at several times before calling it a bug. Not part of
`bun test`.

To look at a program in Emu80 by hand, run it in the online
Emu80 by passing the file URL in `run`:

https://online.emu80.org/?platform=rk86&run=https://rk86.ru/files/hwscroll.rk

Any file published under https://rk86.ru/files/ can be loaded the same
way.

### Comparing with 86rk.ru

`just emu86rk-compare hwscroll.rk 3 6` (`tools/86rk_compare.ts`) does the
same with the 86rk.ru emulator; results go to `tests/86rk.out/<name>/`
(gitignored). `tools/86rk/machine.ts` runs the site's own scripts in a
`node:vm` context on a virtual clock, so it is local and deterministic.
The scripts are copied unmodified to `tools/86rk/vendor/` (MIT; version
and origin in its README.md): don't edit them, adapt `machine.ts`.
The screens are compared after the same time. Over a third of the catalog
they agree except for random and animated pictures and the extra byte
86rk.ru fetches after a stop code.

## Structure

```
src/lib/core/       — emulator core (CPU, memory, screen, keyboard,
                      sound interface, runner, disassembler)
src/lib/web/        — browser layer (boot, canvas renderer, Web Audio
                      sound, tape with save-to-file and
                      playback)
src/lib/terminal/   — terminal emulator (Node.js/Bun, Unicode screen
                      rendering; --headless, --turbo, --timeout,
                      --exit-halt, --exit-address, --screen,
                      --memory[-from|-to], --snapshot,
                      --input "Key…[,*ms…]", --tape <file> (plays when
                      a program starts to read the tape),
                      -g <addr> (CPU jump),
                      -G <addr> (route through monitor G command)
                      for e2e testing; terminal_debug.ts adds
                      --break/--watch <exprs> (stop, print reason,
                      registers, call stack, exit) and --trace <file>
                      [--trace-from <expr>] [--trace-limit <n>];
                      --online uploads file to UPLOAD_SERVER and
                      opens rk86.ru in browser;
                      a .asm is assembled first by asm_rk.ts and
                      uploaded as .rk, since the browser emulator
                      has no assembler)
src/lib/component/  — standalone <radio86-emulator> web component
src/routes/         — SvelteKit pages and UI components
src/routes/state.svelte.ts — reactive bridge between imperative
                             engine and Svelte
src/routes/catalog/ — program catalog page
static/             — static assets (assembler HTML, icons, ROM/
                      program files, catalog data)
tests/              — bun unit tests
tests/cpu/          — auto-generated table-driven CPU test data
                      (one file per instruction)
tests/generate_cpu_data.ts — generates tests/cpu/*_data.ts from
                             the CPU implementation
tests/rk86_terminal_e2e.test.ts — e2e tests that spawn the terminal
                                  and assert on screen/memory/
                                  snapshot dumps vs goldens in
                                  tests/data/
tests/screens/      — screenshot goldens: <program>/<t>s.txt (decoded
                      screen) and <t>s.png (canvas), written by
                      tools/screens.ts (SCREENSHOT-TESTING.md)
tests/data/         — golden snapshots (canonical JSON.stringify(…,
                      null, 4); tests/data/*.json is in
                      .prettierignore)
test/               — i8080 exerciser harness (not bun:test)
tools/              — build scripts (catalog generator, version);
                      screens.ts + screens/ = headless screenshot
                      runner, canvas shim, PNG codec, scenarios.json,
                      cards/*.asm test cards (VG75 codes, attributes)
packages/rk86/      — published npm package (terminal CLI)
vite.config.ts      — SvelteKit config (passed to sveltekit(); kit 3
                      has no svelte.config.js), runs tools/build_catalog.ts
                      + bundles the web-component on every build/dev,
                      Tailwind; dev middleware
                      staticIndexFallback rewrites /asm → /asm/
                      index.html (prod served by real webserver)
info/
  RK86.md           — full programmer's reference (memory map,
                      peripherals, monitor, video, keyboard);
                      Russian
  HELP.md           — tutorial-style emulator manual (loading,
                      file formats, snapshots, peripherals,
                      local development); Russian. Linked from
                      the toolbar "?" / GitHub Pages help page
  MIKROSHA.md       — Mikrosha notes
  SNAPSHOT.md       — JSON snapshot format
  GRAY.md           — the 128x50 mode with 16 grey levels (Shaos);
                      Russian
  asm/              — i8080 assembly examples
docs/
  (root)            — production build output
  beta/             — redirect for legacy emulator links
  monitor/          — hand-maintained monitor viewer
  classic/          — generated redirect to / (from /classic route)
  articles/         — generated redirect to articles.rk86.ru
  404.html          — GitHub Pages fallback (from static/404.html);
                      redirects /articles/* to articles.rk86.ru
loader/
  main.ts           — original Deno Deploy server, retained unchanged.
  main.go           — Go replacement: normal HTTP server on PORT (8000
                      locally), Vercel Go framework preset + Fluid compute.
  handler.go        — POST /load returns a 6-character ID; GET /file/
                      <name>?<id> serves bytes by bare-query ID with CORS.
  mongo.go          — shared MongoDB storage in the loader collection,
                      BSON binary data and a 60s expiry with a TTL index.
                      Reads enforce expiry before asynchronous cleanup.
  vercel.json       — deploy loader/ as a separate project in lhr1.
  README.md         — environment variables, local tests, deployment and
                      CLI configuration. Production: rk86.vercel.app;
                      the terminal CLI uses this endpoint.
```

## Generated files (gitignored)

- `.svelte-kit/`, `build/` — vite/SvelteKit output
- `rk86.ts` — terminal bundle intermediate (from `just terminal-build`)
- `src/lib/tape_catalog.ts` — file list from `static/files/`
- `src/lib/catalog_data.ts` — catalog metadata from
  `static/catalog/*/info.md`
- `src/lib/catalog_categories.ts` — category names in the order of
  `tools/catalog_categories.txt` (the only catalog module page code
  imports)
- `src/lib/rk86_version.ts` — build timestamp
- `src/lib/web/speaker_worklet_code.ts` — the speaker AudioWorklet
  bundled into a string (`tools/build_speaker_worklet.ts`)
- `static/catalog.json` — the same catalog metadata as plain JSON
  (fetched at runtime, see Conventions)
- `static/radio86-emulator.js` — bundled web component
- `tests/cpu/*_data.ts` — CPU test tables (regenerate with
  `bun tests/generate_cpu_data.ts`)

The `src/lib/*` files are auto-generated via `vite.config.ts`
on every build/dev.

## Conventions

- Source of truth for programs: `static/files/` — every file must have
  `static/catalog/<name>/info.md`.
- Catalog order: alphabetical by file name, except groups of related
  programs listed in `tools/catalog_groups.txt` (one group per line),
  which sit together at the place of their first file.
  `tools/build_catalog.ts` applies it to `catalog.json`; an unknown
  name or a file in two groups fails the build.
- Catalog categories (the `/catalog` section dropdown, field `category` of
  each entry): `tools/catalog_categories.txt`, one `<name>: <files>` line
  per category. Files titled «Игра…»/«Игры…» are games without being
  listed; any other file missing from the list, an unknown name or a
  file in two categories fails the build.
- Catalog fields `origin` (`{computer, year?, by?}`: the computer a program was
  written for when that isn't the RK, and who adapted it when) and `year`:
  `origin` comes from the game lists of `tools/mikrosha`, `tools/apogey` and
  `tools/partner`, and from `tools/catalog_origins.txt`, which wins; `year` is
  read from the «Автор: …» line by `tools/catalog_year.ts`, or listed with its
  source in `tools/catalog_years.txt`, which wins.
- `/catalog` lists the programs of one computer, the RK's by default (`?on=mikrosha`,
  `apogey` or `all`); a `#NAME` link chooses the program's own.
- `/catalog` keeps the search, category, origin and sort in the URL (`?q=`,
  `?cat=`, `?from=`, `?sort=title|year`), read after mount (the page is prerendered);
  each card and tile has `id=<file name>` for `#NAME` links (a `#NAME`
  link opens the details dialog in the tile view; «Поделиться» copies
  `/catalog#NAME`, and the emulator's selector links there with
  «открыть в каталоге»). «Скачать» in both is `DownloadButton.svelte`:
  a format menu (popover) that converts via `$lib/web/download_as.ts`;
  the file name in the details is the direct link to the file. Tiles are
  the default view; the choice is kept per browser (localStorage
  `rk86:catalog:view`). Run/load links open one named emulator tab
  (`target="rk86-emulator"`).
- «Машина времени» (`src/routes/catalog/TimeMachine.svelte`): the scale of
  years above the list of `/catalog`, one dot per program. It is a filter by
  year for both views (a second click on the year or «Показать все годы»
  clears it; the panel is outlined while a year is chosen); its dots follow
  the other filters. Programs without `year` are in the «Год неизвестен»
  strip. The year is in the URL (`?year=1991`, `?year=?` for unknown).
  Phones (up to 700 px) don't show the scale, only the heading of the
  chosen year, so that `?year=` links still make sense there.
- `static/files/polnoch.rk` (the game «Полночь») is built in its own
  repository, begoon/polnoch, checked out next to this one: copy the new
  `polnoch.rk` here and run `just screens-update polnoch.rk`. Its build and
  tests import `src/lib/` and `tools/screens/` from this checkout.
- `static/files/bolo.rk` (the game «Bolo») is built the same way in
  begoon/rk86-bolo: copy the new `bolo.rk`, update the version in
  `static/catalog/bolo.rk/info.md` and run `just screens-update bolo.rk`.
- `static/files/wayinhell.rk` (the game «Way in Hell») is built the same way
  in begoon/rk86-wayinhell: copy the new `wayinhell.rk`, update the version
  in `static/catalog/wayinhell.rk/info.md` and run
  `just screens-update wayinhell.rk`.
- `static/files/tseh86.rk` (the game «ЦЕХ-86») is built the same way in
  begoon/rk86-doom: copy the new `tseh86.rk`, update the version in
  `static/catalog/tseh86.rk/info.md` and run `just screens-update tseh86.rk`.
- `static/files/volcano2026.rk` (the game «VOLCANO 2026») is built the same way
  in begoon/volcano2: copy the new `volcano2026.rk`, update the version in
  `static/catalog/volcano2026.rk/info.md` and run
  `just screens-update volcano2026.rk`.
- `static/files/fanat.rk` (the game «ФАНАТ») is built the same way in
  begoon/fanat: copy the new `fanat.rk`, update the version in
  `static/catalog/fanat.rk/info.md` and run `just screens-update fanat.rk`.
- Programs of other computers are catalog files too: `.rkm` in `static/files/` is the
  Mikrosha's, `.rka` the Apogey's (`computerOfFile()`), and everything that opens the
  file switches to that computer. They are unmodified. An original and its port made
  here share the name (`kolobok.rka`, `kolobok.rk`); the same program under other
  names (`TAPPER.GAM barmen.rka barmen.rkm`) is a line of `tools/catalog_versions.txt`.
  `build_catalog.ts` links them (`versions`), puts the others after the RK's file and
  gives them the year listed for it. A file with the same name that is another
  program must not be linked: rename it (`gonki1.rka`, `shmel2.rka`). `computer` of an entry is where the file runs (absent for the
  RK), `origin` is where an RK program came from. They aren't converted to RK tape formats.
- Games ported from the Mikrosha (`boks.rk`, `caches.rk`, … — the list is
  `tools/mikrosha/games.ts`) are built from `static/files/*.rkm`
  (`tools/mikrosha/originals/*.rkp` for the four that survive only as Partner versions, `partner: true`)
  by `bun tools/build_mikrosha.ts`; `port.ts` moves the ports and monitor
  calls, `shim.asm` is the appended keyboard, sound and random-number code.
  Don't edit those `.rk` by hand; `--patches` prints the tables for
  `PATCHES.md`.
- Games ported from the Apogey BK-01 (`badroad.rk`, `battlesh.rk`, … — the
  list is `tools/apogey/games.ts`) are built the same way from
  `static/files/*.rka` by `bun tools/build_apogey.ts` (`shturm.rka` is in
  `tools/apogey/originals/`: it sets SP to the RK monitor's stack and restarts for
  ever on an Apogey, so it isn't in the catalog). `port.ts`
  walks the code from the entry and moves addresses only in instructions it
  reaches; screen addresses in data go in `words`, code it can't reach in
  `entries`. Don't edit those `.rk` by hand.
- Games ported from the Partner 01.01 (`aeroplan.rk`, `exolon.rk`, … — the
  list is `tools/partner/games.ts`) are built the same way from
  `tools/partner/originals/` by `bun tools/build_partner.ts`. Games for its
  colour card keep their own screen at 76D0; `shim.asm` shows another one at
  6BDC with every tile replaced by an RK symbol (`bank0`, `bank1`), and
  `sound.asm` plays the card's notes. Games without the card (`cavecobra.rk`,
  `spacesaver.rk`) use `text`, `attributes` and `extra` of `PartnerGame`
  instead. Don't edit those `.rk` by hand.
- Every byte patch of a file in `static/files/` is recorded in
  [`PATCHES.md`](PATCHES.md): symptom, cause, changed bytes, new
  trailer checksum and how it was verified.
- All text in UI is in Russian.
- Toolbar icons live in `src/lib/icons/*.svg` and are inlined as
  `data:` URLs through `icons["<name>"]` from `$lib/icons` (no per-icon
  requests). `static/i/` holds only the screenshots used by docs.
- Catalog metadata is not imported into page code: with
  `bundleStrategy: "inline"` any import lands in every page. The
  `/catalog` route gets it as page data (`catalog/+page.ts` fetches
  `catalog.json`), `CatalogSelector.svelte` fetches it on first open.
  Only the `CatalogEntry` type is imported from `$lib/catalog_data`.
- The search of `/catalog` and of the emulator's file selector is one module,
  `src/lib/catalog_search.ts`. The selector also has a computer switch (always «Все» when it
  opens) and links to the other `versions` of the selected file, which only select it.
- Live view (`src/routes/LiveView.svelte`): the catalog details dialog
  runs the file in a `<radio86-emulator focusable>` on click
  («▶ Живой просмотр», over the first screenshot). The component script
  (`static/radio86-emulator.js`) is added as a `<script type="module">` on
  the first use, not imported (`bundleStrategy: "inline"`). One instance
  at a time; it stops when the dialog closes or the entry changes. The
  emulator's file selector (`CatalogSelector.svelte`, Cmd/Ctrl+K, L) has a
  «Просмотр» button that opens it (`autostart`) in a modal over the
  selector; keys there stop at the modal (Esc closes it), and the page
  pauses its own emulator meanwhile (`onpreview`, restored on close).
  `canRunLive()` leaves out monitor ROMs and font data. The component's
  `file` attribute starts programs with the monitor `G` command, like the
  emulator; a focused component lets Tab and Esc through to the page.
- Welcome dialog (`src/routes/WelcomeDialog.svelte`): shown once, on the
  first visit to `/` without any query parameters, after the emulator has
  booted; localStorage `rk86:welcome` is set when it opens. «Приветствие»
  in the «Справка» menu opens it again. Its four games and their
  screenshots are listed in `GAMES` by catalog file name.
- The classic assembler iframe (`static/i8080asm/`) is mounted on the
  first open of its dialog, not at page load.
- `info/` is the documentation directory.
- Hex-dump file format: text files starting with the shebang
  `#!rk86` (bytes `23 21 72 6B 38 36`) are parsed as hex dumps —
  4-char offset prefix (informational), then space-separated hex
  bytes; `#`-comments are ignored. Optional tags `!name=…`,
  `!start=…`, `!entry=…` (in any comment line) override the file
  name (drives extension-based parser dispatch), the load address
  for raw `.bin`, and the entry point. Implemented in
  `src/lib/core/rk86_file_parser.ts`. Documented in `info/HELP.md`.
- Imports use `.js` extension in `.ts` files (SvelteKit/Vite
  requirement).
- `$lib` alias points to `src/lib/`.
- Debugger mode: combined view with 1:1 canvas (top-left),
  disassembler (right), breakpoint editor (bottom-left). Canvas
  click focuses keyboard input to emulator; clicking
  disassembler/breakpoint editor redirects input there. Canvas
  wrap shows a thin grey border, switches to green on hover/focus.
- Floating panels (visualizer, keyboard) are non-modal, draggable
  Svelte components.
- Disassembler is embedded-only (no standalone floating mode).
  The browser console has `window.rk86dbg` (`help()` lists regs,
  peek/poke, dis, eval, bp/bps/del, go/pause/step/over/out/back, asm,
  find, trace, record), defined in `+page.svelte#exposeDebugApi`.
- Debugger is a programmatic GUI debugger (`rk86_debugger.ts`),
  not a CLI. Public surface: `add`/`update`/`remove`/`toggleExecAt`,
  `step`/`stepOver`/`stepOut`/`runToCursor`/`go`, `attach`/`detach`,
  `subscribe(listener)`. Breakpoint shape: `{id, type:
  exec|read|write|opcode, address, length, count, hits, temp,
  active, sp?}`. `temp` bps are removed on hit. Step over runs to
  the next instruction only for CALL/Ccc/RST (a temp exec bp with
  `sp` = SP before the call, so recursion does not stop early);
  any other instruction is a plain step. Step out stops after the
  first taken return that pops the frame on top of the stack when
  it started (not the word at `[SP]`). Any stop, and `cancel()`
  (called on a manual pause), drops pending step/step-out state and
  the debugger's own temp bps. After a stop *before* an
  instruction, resume runs that instruction once without checks
  (guard keyed on PC). Read bps ignore the current instruction's
  own fetch bytes, and a read/write bp counts at most once per
  instruction. Stop reason: `lastStop` (`StopInfo`: kind
  breakpoint|step|step-over|step-out|run-to-cursor|pause|halt, the
  bp, for read/write the access with value/old value and the PC of
  the accessing instruction, tick/instruction deltas since the
  previous stop, stopwatch ticks), pushed through
  `subscribeStop()` into `debuggerState.stop` and shown as the
  status line of `BreakpointEditor.svelte` (the hit bp row is
  highlighted). Read/write stops are recorded in the "after" hook,
  once the instruction finished. `recordStop("pause"|"halt")` is
  called by the page on a manual pause and by the HLT trap
  (`ui.openDebugger`); `resetStopwatch()` restarts the stopwatch.
  Persisted in `localStorage` under
  `rk86:debugger:breakpoints` (schema-versioned; `temp` and
  `hits` excluded), with a separate set per loaded program under
  `rk86:debugger:breakpoints:<file name>`: `setProgram()` is
  called from the page when `ui.selectedFileName` changes, and the
  symbol file follows the same key scheme
  (`rk86:debugger:symbols:<file name>`).
- Execution history (`rk86_history.ts`, «Трасса» tab,
  `TraceView.svelte`): `Debugger.setRecording(on, capacity)` keeps a
  ring buffer of the last N instructions (registers, flags, IFF and
  opcode bytes before each, its ticks, up to two bytes it
  overwrote). `stepBack()` (⤺ button, F7) undoes the newest entry —
  registers, memory, `total_ticks`/`total_instructions` — and records
  a "step-back" stop. Peripheral side effects are not undone.
- Edits in the code/data panes (bytes, registers, flags, «Установить
  PC», inline assembler) can be undone with Ctrl/Cmd+Z
  (`Disassembler.undo`, 200 levels).
- The visualizer's opcode highlight is updated once per animation
  frame, not per instruction.
- Tracer attaches while the debugger panel is visible or any
  breakpoint is active (`Debugger.syncTracer`, re-run on every
  breakpoint change) — zero perf cost otherwise.
  `+page.svelte#toggleDebugger` calls `dbg.attach()` /
  `dbg.detach()` (the panel's wish). The tracer sets
  `runner.tracer` (per-instruction before/after) and
  `memory.tracer` (per-access for read/write breakpoints). A stop
  with the panel closed calls `ui.showDebugger`, which opens it.
  The per-instruction hook must stay cheap (opcode length via
  `i8080_length`, a table: `i8080_opcode` builds its whole table per
  call and made the debugger ~90× slower). While running with the
  panel open, `Disassembler.refreshLive()` runs every 250 ms
  (registers, memory, PC marker; the code pane follows PC while the
  cursor is on it, until the user scrolls). Mouse wheel scrolls the
  code and data panes. Debugger panes stop keydown/keyup propagation
  through `isolateKeys` (`src/routes/keys.ts`), which lets F1–F12
  through so the hotkeys work with a focused button.
- Memory tracer fires from `memory.read()`/`write()` only — NOT
  from `read_raw`/`write_raw`, so debugger panel edits and
  snapshot loads do not trip breakpoints. Per-access tracing
  catches every read/write of multi-byte instructions (e.g.
  `LHLD`, `PUSH`, `MVI M`); relying on `last_access_address`
  would only catch the last access of each instruction.
- Disassembler keyboard shortcuts (debugger-visible only): F5
  Go/Pause, F10 Step Over, F11 Step, Shift+F11 Step Out, F9
  toggle exec bp at cursor, Ctrl+F10 Run to cursor. Code pane
  (`Disassembler.handleKey`, called from `+page.svelte#onKeyDown`):
  ↑/↓ move the cursor by instruction, PgUp/PgDn page, Home → PC,
  Enter follows the cursor line's operand (code target, data
  address, return address of a RET at PC), Backspace / Alt+← back,
  Alt+→ forward (⇠/⇢ buttons; `navigateCode()` records history),
  Ctrl+G or `g` focuses the address field. Inside hex edit fields:
  Tab/Shift+Tab advance to next/prev byte, Enter commits, Esc
  cancels.
- Debugger symbols (`src/lib/core/rk86_symbols.ts`, class
  `Symbols`, one per page): built-in Monitor jump table (comments
  from `hexview/8080-monitor.json`, plus `<name>_impl` at each
  implementation address), Monitor entry points and work
  variables (info/RK86.md), `video_ram`, and peripheral registers
  of the active profile (`setProfile()` on profile change). User
  symbols from the ≡ button in the code toolbar (right click
  clears): an `.asm` source is assembled with asm8080 for labels
  (a label's comment becomes the symbol comment) and per-address
  source lines (shown green after each code line); other files
  are parsed as symbol lists (`NAME EQU 1234h`, `NAME = 0x1234`,
  `1234 NAME`, asm8 symbol tables). User symbols override built-in
  ones. The loaded file is kept in localStorage
  `rk86:debugger:symbols` ({file, text}, up to 512 KB) by
  `src/lib/web/symbols_store.ts`. The «names» checkbox at the end of
  the code toolbar (on by default, localStorage
  `rk86:debugger:names` = on/off) hides built-in Monitor and
  hardware names from display (`Symbols.setBuiltinShown`); they
  still resolve in expressions, and loaded user symbols stay. Views re-render on
  `debuggerState.symbolsVersion`. Symbols show as label rows above
  instructions and after operand addresses.
- Address fields (code/data panes, breakpoint addresses except
  opcodes) take expressions (`src/lib/core/rk86_expr.ts`): a token
  of hex digits is always a number (`BC` = 0xBC), registers `HL SP
  PC H L PSW` by name and any register as `%A`…`%DE`, symbols,
  `+`/`-`, parentheses, `[x]` = 16-bit word at x. Errors mark the
  field red with the message as its tooltip.
- The breakpoint editor has tabs: breakpoints, «Стек вызовов»
  (`CallStack.svelte` over `rk86_callstack.ts`: stack words from SP
  that point right after a CALL/Ccc/RST, a heuristic), «Поиск»
  (`MemorySearch.svelte`: pattern search — hex bytes, `??` wildcard,
  quoted text in the RK86 charset — and the cheat finder
  `CheatFinder`: start over a range, then keep equal / changed /
  unchanged / ↑ / ↓; both in `rk86_search.ts`) and «Периферия»
  (`Peripherals.svelte`: VG75, VT57 DMA, keyboard PPI and matrix).
- Breakpoint conditions: optional `condition` (persisted), an
  rk86_expr expression that also has `== != < > <= >= && || ! & |`,
  `{x}` = byte at x and `VAL` = byte read/written (read/write bps).
  A hit counts only when it is non-zero; an evaluation error counts
  as true and is kept in `Debugger.conditionErrors` (shown on the
  condition field). `Debugger.symbolLookup` resolves names. The
  «?» button in a row opens its condition line.
- Access heatmap: `Debugger.setHeatmap(on)` keeps per-address exec /
  data read / write counts (`heat`, Uint32Array ×3; reads of the
  current instruction's own bytes are not counted). The memory map's
  «доступ» mode shows it (red writes, green reads, blue exec, log
  scale), repainting every 500 ms; leaving the mode or closing the
  debugger turns counting off.
- Inline assembler: `a` on the code cursor or «Ассемблировать
  здесь…» in the context menu opens an input on the line (prefilled
  with the current instruction); Enter assembles with asm8080
  (`assembleAt` in `rk86_search.ts`, several instructions separated
  by `;`), writes the bytes with `write_raw` and moves on to the next
  instruction; Esc closes.
- Disassembler code+data row counts autosize via ResizeObserver
  (pane `clientHeight / line height`), with the regs row pinned
  in the middle by flexbox (`.disasm` flex column, panes
  `flex: 1 1 0`). Data view shows 16 bytes per row. The code pane
  has fixed column widths (chars 5ch, operands 24ch = "D, FFFF" + the
  longest Monitor name, hints 17ch) and a fixed width up to the end of
  the hint column (73ch, shrinking on narrow windows through the
  `minmax(0, max-content)` grid track); longer lines scroll sideways.
- Frozen states live in IndexedDB (`rk86` db, `freezes` store)
  via `src/lib/web/freeze_store.ts` — not localStorage,
  because each freeze (snapshot JSON + PNG thumbnail) easily
  exceeds the 5 MB localStorage cap. Cap: 20 entries.
- Assembler is the standalone asm8 playground under `static/asm/`
  (drop-in of `asm8/docs/`). The toolbar "Ассемблер" button opens
  `{base}/asm/` in a new tab. Example `.asm` files live at
  `static/asm/examples/*.asm` (one fetch per file on playground
  load — no bundled JS strings). The playground's "run"/"download"
  builds an **`.rk` file** (header: big-endian `start`+`end`;
  trailer: `E6` + big-endian `rk86_check_sum`) — programs with
  non-zero `org` don't carry leading-zero padding.
- Playground → emulator handoff:
  `localStorage["asm8-handoff:<uuid>"]` holds `{ts, url}` JSON (url
  = data URL carrying the `.rk`); emulator reads via
  `?handoff=<uuid>`, deletes the key one-shot. Stale keys (>1 h) are
  swept at the next playground write. This avoids browser URL-
  length limits (Chrome 431) for large programs that `?run=data:…`
  can't fit.
- `?run=` / `?file=` / `?handoff=` autorun all route through
  `machine.runLoadedFile()` (monitor G-injection) — unified with the
  toolbar "Запустить программу" button, not `cpu.jump(entry)`
  (ALIAZ1-style keyboard-state bugs).
- `asm8080` npm package (which is asm8) is also used by the terminal
  to assemble `.asm` files at load time. `asm_files.ts` supplies the
  file reader for `include` and formats source errors.
- UI state from engine callbacks flows through `state.svelte.ts`
  (reactive `$state` object). Two stores: `ui` (general
  engine-driven status) and `debuggerState` (mirror of
  `debugger.breaks` plus visibility flag).
- Machine methods (`reset`, `restart`, `pause`, `loadCatalogFile`,
  `runLoadedFile`, `uploadFile`) are assigned in `boot.ts`.
  `runLoadedFile` injects `G<addr>Enter` via `simulate_keyboard`
  rather than `cpu.jump` — the direct jump leaves the monitor mid-
  prompt-loop with inconsistent keyboard state that broke programs
  like ALIAZ1.
  The keys are typed by `KeyboardInjector` (`rk86_keyboard_injector.ts`,
  shared with the web component) on CPU ticks, from `on_batch_complete`:
  wall-clock timers lose keys in a background tab, where the CPU runs
  much slower than real time. A new sequence replaces an unfinished one,
  and a reset cancels it.
- Deterministic execution: `runner.execute()` is a wall-clock-paced
  «fair»-scheduler — each `setTimeout(0)` quantum runs CPU for at
  most `dt_ms × (FREQ / 1000)` ticks (i.e. real-time pacing at
  1.78 МГц) capped by a 5 ms main-thread budget. Turbo skips the
  wall-clock cap and just runs as many instructions as fit in a
  50 ms quantum, yielding with `setTimeout(0)` between them.
  Regardless of mode, `on_batch_complete` and `tick_cursor` fire on
  strict `BATCH_TICKS`-aligned CPU-tick boundaries (`BATCH_TICKS =
  FREQ / 100` ≈ 10 ms эмуляции) — что и держит терминальное
  `--input`-вмешательство (которое планируется по `at_ticks`)
  bit-identical между прогонами и между turbo-on/turbo-off.
- DMA stops: the VT57 holds the CPU for 4 clocks per character fetched,
  about 26% of the time with the monitor's screen. `Runner.step()` calls
  `screen.steal_ticks()` after an instruction that reaches
  `screen.next_dma_tick`; row *y* is fetched in row slot *y* of the frame, in
  the bursts of the VG75's start display command (`burst_count`,
  `burst_space`), none in the retrace, with channel 2 off or after a VG75
  reset. `runner.total_ticks` is time (sound, frames, tape, input use it);
  `runner.cpu_ticks` leaves the stops out (the debugger's per-instruction
  ticks). A row that isn't fetched in time (DMA underrun) only ends the
  stops of that frame: the lost picture isn't modelled. The bytes of each row
  are counted from the memory at the frame's start.
- Sound clock (`rk86_sound_clock.ts`): on the hardware the DMA stops fall inside
  the speaker's pulses and make a clean tone hoarse. The runner gives the sound
  adapter (`out()`, `sync()`) the time of `SoundClock` instead of `total_ticks`:
  CPU ticks times the average slowdown of the last frame, so the speed and the
  average pitch are the hardware's and the tone is clean. This is deliberate;
  nothing else uses this clock.
- Sound (`src/lib/web/sound.ts`): the runner reports every speaker
  edge (IFF change from EI/DI) with its CPU tick via `out()`, and the
  current tick at the end of each quantum via `sync()`. The edges go to
  an AudioWorklet in one message per quantum. There `SpeakerSynth`
  (`speaker_synth.ts`, pure, tested in `tests/speaker_synth.test.ts`)
  inserts each edge as a band-limited step (windowed-sinc, 32 taps, at
  the edge's fractional sample position) with a DC blocker, playing
  60 ms behind the CPU. An empty buffer holds playback until it refills;
  a CPU more than 250 ms ahead (turbo, background tab) is skipped to;
  clock drift is corrected by at most ±0.05% playback speed. The
  worklet is bundled into a string by `tools/build_speaker_worklet.ts`
  (run from `vite.config.ts`) and loaded from a Blob URL, because
  `bundleStrategy: "inline"` would leave a separate worklet file out of
  the build.
- Sound is on by default; the choice is stored in localStorage
  `rk86:sound` (`on`/`off`). `startSound()` in `+page.svelte` creates the
  `Sound` right after boot. Browsers keep its AudioContext suspended
  until the first user action, so `soundBlocked` is true until then:
  the chip reads «🔇 ЗВУК» with an explanatory tooltip, and window
  capture listeners for `pointerdown`/`keydown` call
  `runner.sound.unlock()`. While blocked, `Sound.sync()` drops edges.
  A click on the chip while blocked only unlocks, it does not turn
  sound off.
- Screenshot tests: `runner.run_until(ticks, on_batch_complete)` is the
  synchronous, timer-free loop (shares `step()`/`batch_hooks()` with
  `execute()`). `decode_screen()` in `core/rk86_screen_cells.ts` is the
  i8275 cell decoder used by the canvas renderer and the text goldens;
  `rk86char()` lives in `core/rk86_charmap.ts`. A change that alters
  goldens needs `just screens-update` and the new goldens in the same
  commit.
- Cursor blink is CPU-tick-driven too (`screen.tick_cursor`, called
  from the runner) — wall-clock `setTimeout` would desync with
  turbo.
- `machine.log(...)` is the injectable logger: web/terminal/
  component builders set it to `console.log`; tests set it to
  `() => {}` to silence "установлен размер экрана…" noise. Core
  modules use `this.machine.log(...)`, never `console.log`.
- Commands: one registry, the `commands` array in `+page.svelte`
  (type `Command` and `GROUPS` in `src/routes/commands.ts`). The
  toolbar (`Toolbar.svelte`), its dropdown menus, the on/off chips and
  the `Cmd/Ctrl+K` palette (`CommandPalette.svelte`) are all rendered
  from it — add a new action there, not as markup. Fields: `group`
  (Машина/Программа/Состояние/Инструменты/Ввод/Справка), `key`
  (letter after Cmd/Ctrl+K), `hotkey` (direct emulator key such as
  F10, display only), `quick` (icon on the toolbar, otherwise only in
  the group's ▾ menu), `chip` (text toggle at top right), `active`,
  `disabled`, `flash`, `keywords` (palette search aliases).
- «Каталог игр» after the toolbar's icon groups is a plain link to
  `/catalog` in a new tab (the `links` snippet of `Toolbar.svelte`), not
  a command.
- Toolbar tooltips are CSS (`data-tip`) under the hovered control;
  the corner `#hint` (`data-text`) is used only by the debugger canvas.
- Keyboard shortcuts: `Cmd/Ctrl+K` opens the command palette. With an
  empty search box a bound letter runs its command at once (`D`
  debugger, `A` assembler, etc.); Space, Cyrillic or an unbound
  character starts a search over labels, group names and `keywords`.
- Icon buttons in toolbar are non-focusable (`tabindex=-1`) to
  prevent accidental activation via Enter/Space.
- Dialogs blur active element on close to prevent focus returning to
  triggering button.
- `BASE_PATH` env var sets deployment base path.
- URL auto-load: `?file=` / `?run=` (load + run) and `?load=` (load
  only) in `boot.ts`. Value can be a catalog name, absolute URL, or
  `data:[;name=<filename>];base64,<payload>` data URL. `name=` hint
  drives extension-based parser selection; defaults to `inline.bin`.
  URL values are `decodeURIComponent`-ed before decoding; URL-safe
  base64 (`-_`) is normalized to standard (`+/`).
- URL `?monitor=<filename>` selects which monitor ROM to load at
  boot (default `mon32.bin`). Two ROMs ship in `static/files/`:
  - `mon32.bin` — vanilla, byte 0x2DC = `0x93` (i8275 SCN4 transparent
    field-attribute mode). Default. Right for programs authored with
    `[FA][char][FA][char]…` layout (e.g. `tree2025.rk`).
  - `mon32-color.bin` — patched, byte 0x2DC = `0xD3` (visible mode).
    Alternate for the colorized RK86 corpus (dizzy75, squash,
    boulder, rise, piton). Web: `?monitor=mon32-color.bin`.
    Terminal: `-m static/files/mon32-color.bin`.
- Both monitor ROMs are embedded in the web bundle: `fetch_file` in
  `boot.ts` serves names found in `EMBEDDED_MONITORS`
  (`src/lib/component/embedded_monitors.ts`, generated by
  `tools/build_embedded_monitors.ts`) without a network request, so the
  emulator boots from the single page request. Other files are fetched
  with retries (`FETCH_RETRY_DELAYS_MS`; network errors and HTTP 5xx are
  retried, 4xx is final).
- Plan and research for other RK computers (Микроша, Апогей, Партнёр):
  [`VARIANTS.md`](VARIANTS.md). `Memory` picks the chip for an access from
  a table of 256-byte pages (`map_pages()`, rebuilt by `set_profile()`);
  each chip has its own read and write methods.
- Computers (`src/lib/core/rk86_computers.ts`): `RK86`, `MIKROSHA` and `APOGEY`, fixed;
  `Memory.set_computer()` sets the addresses, the keyboard layout and wiring, the
  VI53 (`rk86_timer.ts`, worked out from `total_ticks` only when somebody reads or
  listens), its speaker (`rk86_timer_sound.ts`) and the character set
  (`screen.charset`). Profiles of the user only move addresses of the RK. With a
  timer EI and DI make no sound and the sound runs on `total_ticks`, not on
  `SoundClock`. `?machine=mikrosha` or `apogey` starts it; the ROMs and fonts
  are in `static/computers/<id>/`. `machine.useComputer()` (`boot.ts`) switches on the page:
  the КОМПЬЮТЕР gauge, the «Машина» menu, a `.rkm` file (Mikrosha), a `.rka` file
  (Apogey) or a catalog file (RK). The choice is kept only in the URL, not in localStorage, so that links to
  programs always open on the RK. Snapshots of other computers are format "3" with
  `computer`; the RK's stay "2".
- The terminal (`--machine`) and the web component (`machine` attribute) run the other
  computers too; the file's extension wins in the component, `--machine` in the
  terminal. Their ROMs are in the committed `src/lib/component/embedded_computers.ts`
  (rebuild with `bun tools/build_embedded_computers.ts` when `static/computers/` changes;
  a test compares them) and are installed by `install_computer()`. Don't import either
  from page code: pages fetch the ROMs. `screen_char()` in `rk86_charmap.ts` gives the text
  symbols of the character set on screen.
- Apogey BK-01: the speaker is the three VI53 counters mixed (`TimerMix`); INTE (EI
  and DI, `charset_inte`) chooses the character set, taken at each retrace
  (`screen.inte` → `screen.charset`).
- Hardware profiles (`src/lib/core/rk86_profile.ts`): `MachineProfile`
  = `{name, ram_end, rom_start, boot_address, keyboard_ppi_base,
  crtc_base, dma_base, peripheral_window}`. `RK86_CLASSIC` (ram_end
  7FFF, rom_start E000, boot F800, PPI 8000, CRTC C000, DMA E000,
  window 0x2000) is built-in, frozen, non-deletable. `Memory` takes the
  profile in its constructor (`set_profile()` recomputes `ppi_port_a/b/
  c`, `ppi_control`, `crtc_parameter/command`, `dma_ch0_address/count`,
  `dma_mode` and the decode masks `ppi_mask`/`crtc_mask`/`dma_mask`/
  `peripheral_window_mask` without touching `buf`). Masks =
  `peripheralWindowMask(window) | low-bits` (classic: 0xE003/0xE001/
  0xE00F); `peripheral_window` ∈ `PERIPHERAL_WINDOWS` (0x2000, 0x1000,
  0x800, 0x400, 0x200, 0x100) and bases must be aligned to it.
  Profiles/snapshots without `peripheral_window` normalize to 0x2000.
  Reset vector is `memory.profile.boot_address` everywhere (runner,
  boot.ts, component). RAM write rule is lenient:
  CPU writes land for `addr < rom_start`; `ram_end` drives only
  `zero_ram`, MemoryMap labels and validation. Web persistence in
  `src/lib/web/profile_store.ts`: `rk86:profiles` (`{version: 1,
  profiles}` custom only) + `rk86:profile:active` (name; absent =
  classic). Editor: `ProfileEditor.svelte`, toolbar button /
  `Cmd/Ctrl+K, M`; "Применить" calls `memory.set_profile()` then
  `machine.restart()`. Terminal and web component don't use
  custom profiles. Snapshot format "2" carries `profile` (hex-string
  addresses via `exportProfile`); `rk86_snapshot_restore` applies it
  (`memory.set_profile`) before `memory.import`, treats format-1
  snapshots (no `profile`) as classic, and ignores an invalid profile
  with a `machine.log` message. `memory.on_profile_changed` drives
  `ui.profileName`; the localStorage active profile is not touched by
  snapshot restore.
- i8275 F-bit (SCN4 byte 4 bit 6) captured by `memory.ts` → set on
  `screen.transparent_attr`. `renderer.ts` and `TerminalRenderer.update()`
  branch between visible (1 src byte/cell, FA blanks the cell) and
  transparent (FA byte + next byte → 16-char FIFO, FA cell shows
  the FIFO byte; a run of FAs takes one cell and shows the first non-FA
  byte after it) paths, both through `decode_screen()`. F0-FF are
  decoded by the two low bits (`vg75_ends_screen`, `vg75_stops_dma` in
  `rk86_screen_cells.ts`): bit 1 ends the frame, else the row; bit 0
  stops the DMA, so the next row starts right after the code (not in
  the last column, where the row is full anyway). The DMA runs free, as
  on the hardware and in Emu80, with no per-program exceptions: every
  frame starts where the previous one stopped fetching
  (`screen.dma_offset` into the channel 2 block, reset when the CPU
  programs the channel 2 address, kept in snapshots). Writing only the
  address leaves the counter (`memory.video_memory_size`) with what was
  left of the block, as on the chip: a program that never writes the
  counter again stays rolled once it is out of step with the frame. When the count
  runs out, autoload reloads channel 2 from channel 3
  (`memory.dma_reload_base/size`, kept in snapshots; a channel 2 write
  also writes channel 3 only while the mode register `dma_mode_value`,
  kept in snapshots, has autoload bit 7; any mode write resets the
  byte flip-flop). Frames run on CPU ticks in `screen.tick_frame`
  (runner batch hooks, and before every DMA register write and VG75
  status read, so they happen at their exact tick): at the start of the
  vertical retrace the live DMA moves to where the frame's fetches ended
  and IR (status bit 20h) is set, unless the VG75 interrupts are off
  (reset or C0-DF until start display or A0-BF); a status read clears IR,
  so a polling loop sees it once per frame, as on the i8275 and in Emu80. At the
  frame boundary the live DMA becomes `screen.frame_dma`, which
  `decode_screen()` fetches the frame on screen from. DMA writes during
  the retrace take effect from the next frame. Writes during the display
  take effect at once, in the middle of a row if need be
  (`screen.dma_changes`, at the place `frame_position()` gives), and the next
  frame starts where this one ends: a program that sets the address without
  waiting for a fresh IR gets a rolled picture, as in Emu80 (the first
  release of KOCHEGAR). If the VG75 asks for a byte while channel 2 is off
  (DMA underrun), the rest of the frame is blank and the next one starts at
  the CPU's address; so the screen is dark during tape input and output.
  So whether such a program rolls depends on the moment it starts: test it
  at several. Preset counters (E0-FF) holds the VG75 at the top of the
  frame until the next command (jump-fk, speed), and new SCN1-SCN4 keep the
  row it is at (`change_timing()`) (split_screen_scroll reprograms
  channels 2 and 3 on every IR for two independently scrolled halves).
  The frame clock starts with the VG75 geometry, before the DMA is
  programmed: the monitor waits for IR first. So a frame that takes more or
  fewer bytes than the count rolls the picture:
  pikachu_scroll_test scrolls by writing the channel 3 count each frame,
  ATTACK.RK starts its screen after its FF, and LORUNNER (an F3 on its
  title screen shifts the game by a row) shifts as on the hardware.
  Партнёр ports that rolled for the same reason are patched (PATCHES.md):
  SPYSDEM, FORMULA and STOPKR programmed the DMA at DB04-DB08 (the VG75
  on RK86), MARS had two transparent FAs in its picture. No extra byte after a stop code
  (86rk.ru fetches one when the code isn't the last of a DMA burst): it
  shifts tree2025's rows. Latched FA state (color + blink + R + U)
  persists across rows, resets only at frame start (VRTC). Color uses
  86rk's inverted palette — bit set DISABLES the wired colour; default
  attr (no bits) is white, all bits is black.
- i8275 commands are decoded by their three high bits
  (`Memory.vg75_command`): reset (00-1F) and stop display (40-5F) set
  `screen.display_off`, start display (20-3F) clears it. While it is set
  `decode_screen()` returns blank cells and the cursor isn't drawn; the
  frame clock and the DMA keep running. In snapshots only when set. Ports of
  the Партнёр in C000-DFFF (D903, DD03, DB05) are VG75 registers here, so
  programs that write their sound there go dark (PATCHES.md).
- TV crop (`screen.tv_crop`, the КАДР button, localStorage
  `rk86:tv-crop`, not in snapshots): the canvas shows only `tvWindow()`
  from `renderer.ts`, 68 columns × 27 rows of 10 lines (columns 6-73,
  rows 2-28 of the monitor's 78×30) worth of dots and scan lines, as an
  old TV's overscan did. The renderer still draws the whole frame in
  frame coordinates through a canvas translation; the light pen adds the
  origin back. Screenshot scenarios take `tv_crop` (tv-crop-card.asm).
- i8275 SCN3 captured by `memory.ts`: low nibble → `screen.char_height`
  (scan lines per row, default 10 from monitor's `0x99`), high nibble
  → `screen.underline_scanline` (0-based LTEN line, default 9 as the
  monitor sets it). SCN4 bit 7 → `screen.line_offset` (default on, as in
  the monitor's 0x93). `glyph_segments()` in `core/rk86_glyph_lines.ts`
  maps scan lines to glyph lines by the chip's rules, as in Emu80: the
  offset puts the row's last line first, lines above 7 wrap to the top of
  the glyph, an underline above 7 blanks the first and last lines. So
  8-line rows with the offset on (SCN4 93h) show stripes (chess2026,
  E_STAKAN, penpen2, spenpen), and 9-line rows have no gaps. The cursor
  is drawn on the underline line.
  `renderer.ts` reads both for canvas pitch and underline-bar position;
  cache invalidates on change. РАЗМЕР gauge shows `WxH:char_height`.
- Programs built for one colour mapping are listed in
  `PROGRAM_COLOR_MODES` (`core/rk86_colors.ts`): loading such a file
  switches the ЦВЕТ gauge, loading any other brings back the user's
  stored choice (`parseAndPlaceFile`). URL `?color=mono|tolkalin|
  akimenko|apogey` (or `color1`…`color3`) overrides both for the program
  in the URL and is not stored; the web component and the
  screenshot runner use the same list. `intro-tolkalin.rk`,
  `intro-akimenko.rk` and `intro-apogey.rk` are built from
  `static/asm/examples/intro-color.asm` by
  `bun tools/build_intro_color.ts`.
- `donut.rk` is built from `static/asm/examples/donut.asm` by
  `bun tools/build_donut.ts`, which also regenerates the tables between
  the `donut-data` marks in the source; don't edit those by hand.
- `matrix.rk` is built from `static/asm/examples/matrix.asm` by
  `bun tools/build_matrix.ts`.
- `gray.rk` is built from `static/asm/examples/gray.asm` by
  `bun tools/build_gray.ts`, which also regenerates the tables between
  the `gray-data` marks in the source; don't edit those by hand.
- i8275 character attributes C0-EF (`11CCCCBH`): the cell shows the glyph of
  the low seven bits, partly blanked and underlined by CCCC
  (`CHARACTER_ATTRIBUTES` in `rk86_glyph_lines.ts`, as in Emu80), with its
  own blink and highlight and the latched colour and reverse; nothing is
  latched (`ScreenCell.code`). The row's first line isn't blanked for them.
  Text output (terminal, goldens) goes through `cell_glyph()`. SIRIUS,
  ATTACK and CHUDOV (the monster, CF) use them.
- FA byte attributes are implemented as follows:
  - Colour (HGLT D0 + GPA0 D2 + GPA1 D3) via `attrToRgb`. One-cell offset
    in `mono`/`color1`/`color2` visible mode — cell N reads colour from
    cell N+1's FA when N+1 is FA.
  - Blink (D1) via `screen.blink_off`, a 320 ms phase driven by CPU ticks
    (`screen.tick_blink` from the runner's batch hooks). No offset.
  - Reverse (D4) — canvas `globalCompositeOperation = "difference"` over
    a colour-filled cell. **No offset** (RVV has no offset counterpart)
    and suppressed on FA cells (VSP blanks them).
  - Underline (D5) — `scale_y`-tall bar at `screen.underline_scanline`.
    No offset, suppressed on FA cells.
- Drag-n-drop on the canvas (`onDrop` in `+page.svelte`) auto-runs:
  load via `uploadFile`, then `setTimeout(runLoadedFile, 500)` to
  inject the monitor G-command. Load-only paths: toolbar upload
  button, catalog "Загрузить", `?load=` URL.

## Naming conventions

- don't use suffix "El", use "Element"
- don't use suffix "Btn", use "Button"
- don't use name "res", use "result"

## JavaScript conventions

- don't use "var", use "let" or "const"
