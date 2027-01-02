<script lang="ts">
    import { tick, untrack } from "svelte";
    import { type Machine } from "#lib/core/rk86_machine";

    let palette = $state<CommandPalette>();
    let hintText = $state("");

    import { resolve } from "$app/paths";
    import { staticUrl } from "#lib/static_url";
    import { COLOR_MODES, COLOR_MODE_LABELS, type ColorMode } from "#lib/core/rk86_colors";
    import { version } from "#lib/rk86_version";
    import { icons } from "#lib/icons";
    import { main as boot, type HostCallbacks } from "#lib/web/boot";
    import Debugger from "#lib/core/rk86_debugger";
    import { Symbols } from "#lib/core/rk86_symbols";
    import type { BreakpointType } from "#lib/core/rk86_debugger";
    import { evaluate, machineContext } from "#lib/core/rk86_expr";
    import { assembleAt, parsePattern, searchMemory } from "#lib/core/rk86_search";
    import { i8080_opcode } from "#lib/core/i8080_disasm";
    import { loadSymbolFile, saveSymbolFile } from "#lib/web/symbols_store";
    import { rk86_snapshot, rk86_snapshot_restore } from "#lib/core/rk86_snapshot";
    import {
        loadFreezes,
        saveFreeze,
        deleteFreezeFromStore,
        trimFreezes,
        type Freeze,
    } from "#lib/web/freeze_store";
    import { saveAs } from "#lib/web/saver";
    import { COMPUTERS, computerById, type Computer } from "#lib/core/rk86_computers";
    import { CLASSIC_PROFILE_NAME, type MachineProfile } from "#lib/core/rk86_profile";
    import { loadAllProfiles, saveActiveProfileName, saveCustomProfiles } from "#lib/web/profile_store";
    import { emit_rk86_binary, RK86_EXTENSIONS } from "#lib/core/rk86_file_emit";
    import BreakpointEditor from "./BreakpointEditor.svelte";
    import CommandPalette from "./CommandPalette.svelte";
    import Toolbar from "./Toolbar.svelte";
    import type { Command } from "./commands";
    import CatalogSelector from "./CatalogSelector.svelte";
    import Disassembler from "./Disassembler.svelte";
    import FreezeSelector from "./FreezeSelector.svelte";
    import Keyboard from "./Keyboard.svelte";
    import MemoryMap from "./MemoryMap.svelte";
    import CursorInfo from "./CursorInfo.svelte";
    import ProfileEditor from "./ProfileEditor.svelte";
    import RkTextConverter from "./RkTextConverter.svelte";
    import DonateDialog from "./DonateDialog.svelte";
    import WelcomeDialog, { markWelcomeSeen, shouldWelcome } from "./WelcomeDialog.svelte";
    import { debuggerState, ui } from "./state.svelte";
    import Visualizer from "./Visualizer.svelte";

    let keyboardVisible = $state(false);
    let catalogDialog = $state<HTMLDialogElement>();
    let catalogSelector = $state<CatalogSelector>();
    let textConverterDialog = $state<HTMLDialogElement>();
    let memorySaveDialog = $state<HTMLDialogElement>();
    let iasmDialog = $state<HTMLDialogElement>();
    let donateDialog = $state<HTMLDialogElement>();
    let memSaveStart = $state("0000");
    let memSaveEnd = $state("FFFF");
    let memSaveExt = $state("bin");

    const memSaveSize = $derived.by(() => {
        const s = parseInt(memSaveStart, 16);
        const e = parseInt(memSaveEnd, 16);
        if (isNaN(s) || isNaN(e) || s > e || s < 0 || e > 0xffff) return 0;
        return e - s + 1;
    });

    let pausedBeforeMemSave: boolean | null = null;

    function openMemorySaveDialog() {
        if (memorySaveDialog?.open) return;
        pausedBeforeMemSave = paused;
        if (!paused) machine?.pause(true);
        memorySaveDialog?.showModal();
    }

    function onMemorySaveClose() {
        (document.activeElement as HTMLElement)?.blur();
        if (pausedBeforeMemSave !== null && paused !== pausedBeforeMemSave) {
            machine?.pause(pausedBeforeMemSave);
        }
        pausedBeforeMemSave = null;
    }

    function doMemorySave() {
        if (!machine) return;
        const s = parseInt(memSaveStart, 16);
        const e = parseInt(memSaveEnd, 16);
        if (isNaN(s) || isNaN(e) || s > e || s < 0 || e > 0xffff) return;
        const size = e - s + 1;
        const snapshot = machine.memory.snapshot(s, size);
        const ext = memSaveExt.toLowerCase();
        const bytes = ext === "bin"
            ? new Uint8Array(snapshot)
            : emit_rk86_binary(ext, s, e, snapshot);
        const base = ui.selectedFileName ? `${ui.selectedFileName}-memory` : "rk86-memory";
        const range = `${s.toString(16).toUpperCase().padStart(4, "0")}-${e.toString(16).toUpperCase().padStart(4, "0")}`;
        const filename = `${base}-${range}.${ext}`;
        saveAs(new Blob([bytes.buffer as ArrayBuffer], { type: "application/octet-stream" }), filename);
        memorySaveDialog?.close();
    }

    function onMemSaveKey(e: KeyboardEvent) {
        if (e.key === "Enter") {
            e.preventDefault();
            doMemorySave();
        }
    }

    const FREEZE_CAP = 20;
    let freezes = $state<Freeze[]>([]);
    let freezeDialog = $state<HTMLDialogElement>();
    let freezeFlash = $state(false);
    let freezeFlashTimeout: ReturnType<typeof setTimeout>;

    $effect(() => {
        loadFreezes().then((loaded) => {
            freezes = loaded.slice(0, FREEZE_CAP);
        });
    });

    // Копирует скриншот экрана в буфер обмена. Вызывается синхронно из
    // обработчика клика: Safari разрешает запись в буфер только так,
    // поэтому blob передаётся в ClipboardItem как промис.
    function copyScreenshotToClipboard(): boolean {
        if (!canvas || typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) return false;
        const target = canvas;
        const png = new Promise<Blob>((ok, fail) =>
            target.toBlob((blob) => (blob ? ok(blob) : fail(new Error("toBlob failed"))), "image/png"),
        );
        navigator.clipboard.write([new ClipboardItem({ "image/png": png })]).catch(() => {});
        return true;
    }

    function issueUrl(screenshotCopied: boolean): string {
        const hex = (n: number) => n.toString(16).toUpperCase().padStart(4, "0");
        const program = ui.selectedFileName
            ? ui.selectedFileName +
              (ui.selectedFileSize
                  ? ` (${hex(ui.selectedFileStart)}-${hex(ui.selectedFileEnd)}, G${hex(ui.selectedFileEntry)})`
                  : "")
            : "—";
        const body = [
            "### Что случилось",
            "<!-- Кратко опишите проблему -->",
            "",
            "### Как воспроизвести",
            "1. Загрузить программу …",
            "2. Нажать …",
            "3. …",
            "",
            "### Что ожидалось",
            "<!-- Как должно было работать (например, на реальном РК86 или в другом эмуляторе) -->",
            "",
            "### Скриншот / видео",
            screenshotCopied
                ? "<!-- Скриншот экрана эмулятора уже скопирован в буфер обмена — вставьте его сюда (Ctrl+V / ⌘V) -->"
                : "<!-- Перетащите сюда скриншот экрана эмулятора -->",
            "",
            "### Снимок состояния (очень помогает!)",
            "<!-- Кнопка «Сохранить полное состояние» → перетащите сюда полученный файл.",
            "     Если программы нет в каталоге — приложите и её файл (.rk, .gam, ...). -->",
            "",
            "---",
            "<!-- Заполнено автоматически, не удаляйте -->",
            `- Версия: ${version}`,
            `- Программа: ${program}`,
            `- Компьютер: ${computerById(ui.computerId)?.name}, профиль: ${ui.profileName}`,
            `- Турбо: ${turboMode ? "вкл" : "выкл"}, звук: ${soundEnabled ? "вкл" : "выкл"}`,
            `- Адрес: ${location.href}`,
            `- Браузер: ${navigator.userAgent}`,
            `- Экран: ${screen.width}x${screen.height} @${devicePixelRatio}x`,
        ].join("\n");
        const params = new URLSearchParams({
            title: ui.selectedFileName ? `[${ui.selectedFileName}] ` : "",
            body,
        });
        return `https://github.com/begoon/rk86-js/issues/new?${params}`;
    }

    function reportIssue() {
        const copied = copyScreenshotToClipboard();
        window.open(issueUrl(copied), "_blank", "noopener");
    }

    function freezeNow() {
        if (!machine || !canvas) return;
        const snapshot = rk86_snapshot(machine, version);
        const thumbnail = canvas.toDataURL("image/png");
        const entry: Freeze = {
            id:
                typeof crypto !== "undefined" && "randomUUID" in crypto
                    ? crypto.randomUUID()
                    : `f-${Date.now()}-${Math.random().toString(36).slice(2)}`,
            createdAt: Date.now(),
            fileName: ui.selectedFileName,
            thumbnail,
            snapshot,
        };
        freezes = [entry, ...freezes].slice(0, FREEZE_CAP);
        saveFreeze(entry);
        trimFreezes(FREEZE_CAP);
        freezeFlash = true;
        clearTimeout(freezeFlashTimeout);
        freezeFlashTimeout = setTimeout(() => (freezeFlash = false), 400);
    }

    function openFreezeSelector() {
        if (freezes.length === 0) return;
        freezeDialog?.showModal();
    }

    function restoreFreeze(id: string) {
        const freeze = freezes.find((f) => f.id === id);
        if (!freeze || !machine) return;
        rk86_snapshot_restore(JSON.parse(freeze.snapshot), machine);
        freezeDialog?.close();
    }

    function deleteFreeze(id: string) {
        freezes = freezes.filter((f) => f.id !== id);
        deleteFreezeFromStore(id);
        if (freezes.length === 0) freezeDialog?.close();
    }

    // Содержимое монтируется при открытии, чтобы обычная загрузка страницы не
    // тянула картинки приветствия.
    let welcomeDialog = $state<HTMLDialogElement>();
    let welcomeOpen = $state(false);

    async function openWelcome() {
        welcomeOpen = true;
        await tick();
        welcomeDialog?.showModal();
        markWelcomeSeen();
    }

    async function runCatalogFile(name: string) {
        await machine?.loadCatalogFile(name);
        setTimeout(() => machine?.runLoadedFile(), 500);
    }

    function openHelp() {
        openUrl("https://github.com/begoon/rk86-js/blob/master/info/HELP.md");
    }

    function openCatalog() {
        catalogDialog?.showModal();
        setTimeout(() => catalogSelector?.focus(), 0);
    }

    let profileDialog = $state<HTMLDialogElement>();
    // Редактор монтируется заново при каждом открытии (см. {#if} в разметке),
    // чтобы список и выбор обновлялись из localStorage.
    let profileEditorOpen = $state(false);
    let profiles = $state<MachineProfile[]>([]);

    // Profiles move the addresses of the RK; other computers have their own.
    const isRK86 = $derived(ui.computerId === "rk86");

    async function useComputer(computer: Computer) {
        if (!machine || (await machine.useComputer(computer))) return;
        // Another choice may have overtaken this one: then there is no failure.
        console.warn(`компьютер не включён: ${computer.name}`);
    }

    function onComputerChange(e: Event) {
        const select = e.currentTarget as HTMLSelectElement;
        const computer = computerById(select.value);
        // The keyboard goes back to the emulator.
        select.blur();
        if (!computer) return;
        // Until the ROM is loaded, or if it can't be, the old one is still on.
        select.value = ui.computerId;
        void useComputer(computer);
    }

    function openProfileEditor() {
        profiles = loadAllProfiles();
        profileEditorOpen = true;
        profileDialog?.showModal();
    }

    function saveProfiles(next: MachineProfile[]) {
        profiles = next;
        saveCustomProfiles(next);
    }

    // Активирует профиль: меняет раскладку памяти на лету (ПЗУ в buf
    // сохраняется) и перезапускает эмулятор, чтобы монитор стартовал
    // с чистым ОЗУ по новым адресам.
    function applyProfile(profile: MachineProfile) {
        if (!machine) return;
        machine.memory.set_profile(profile);
        saveActiveProfileName(profile.name);
        machine.restart();
        profileDialog?.close();
    }
    let uploadInput = $state<HTMLInputElement>();
    let tapeInput = $state<HTMLInputElement>();

    let canvas = $state<HTMLCanvasElement>();

    let machine = $state<Machine>();
    let emulatorKeyDown: ((code: string) => void) | undefined;
    let emulatorKeyUp: ((code: string) => void) | undefined;

    $effect(() => {
        if (!canvas) return;
        const host: HostCallbacks = {
            canvas,
            onkeydown: (h) => (emulatorKeyDown = h),
            onkeyup: (h) => (emulatorKeyUp = h),
        };
        boot(host).then((m) => {
            if (!m) {
                console.error("ошибка при инициализации эмулятора");
                return;
            }
            // The runner reports every instruction; the table needs one
            // update per frame.
            let visualizerOpcode = -1;
            let visualizerFrame = 0;
            m.ui.on_visualizer_hit = (opcode: number) => {
                visualizerOpcode = opcode;
                if (visualizerFrame) return;
                visualizerFrame = requestAnimationFrame(() => {
                    visualizerFrame = 0;
                    ui.visualizerOpcode = visualizerOpcode;
                });
            };
            m.ui.on_pause_changed = (value: boolean) => {
                paused = value;
            };
            m.ui.refreshDebugger = () => {
                disassemblerRef?.refresh();
                memoryMapRef?.refresh();
                cursorInfoRef?.refresh();
            };
            m.ui.openDebugger = () => {
                // Called by the HLT trap, with the machine already paused.
                dbg?.recordStop("halt");
                if (!debuggerVisible) toggleDebugger();
            };
            m.ui.showDebugger = () => {
                if (!debuggerVisible) toggleDebugger();
            };
            machine = m;
            startSound(m);
            // The classic assembler iframe (static/i8080asm/) calls
            // window.rk86.focusEmulator() after "Run"/"Upload"; close its
            // dialog and route the keyboard back to the emulator canvas.
            const bridge = (window as unknown as { rk86?: { focusEmulator: () => void } }).rk86;
            if (bridge) {
                const focusCanvas = bridge.focusEmulator;
                bridge.focusEmulator = () => {
                    iasmDialog?.close();
                    canvasFocused = true;
                    focusCanvas();
                };
            }
            hardwareIdMode = m.runner.hardware_id_enabled;
            dbg = new Debugger(machine);
            dbg.subscribe((bps) => {
                debuggerState.breakpoints = bps.slice();
            });
            dbg.subscribeStop((stop) => {
                debuggerState.stop = stop;
            });
            symbols = new Symbols(machine.memory.profile);
            const symbolTable = symbols;
            dbg.symbolLookup = (name) => symbolTable.lookup(name);
            restoreSymbols("");
            exposeDebugApi();
            if (shouldWelcome()) void openWelcome();
        });
    });

    function cycleColorMode() {
        const idx = COLOR_MODES.indexOf(ui.colorMode);
        const next: ColorMode = COLOR_MODES[(idx + 1) % COLOR_MODES.length];
        ui.colorMode = next;
        if (machine) machine.screen.color_mode = next;
        // The stored choice is for the RK.
        if (!isRK86) return;
        try {
            localStorage.setItem("rk86:color-mode", next);
        } catch {}
    }

    function cycleRenderMode() {
        const next = ui.renderMode === "vg75" ? "monitor" : "vg75";
        ui.renderMode = next;
        machine?.screen.set_render_mode(next);
        try {
            localStorage.setItem("rk86:render-mode", next);
        } catch {}
    }

    function toggleTvCrop() {
        const next = !ui.tvCrop;
        ui.tvCrop = next;
        if (machine) machine.screen.tv_crop = next;
        try {
            localStorage.setItem("rk86:tv-crop", next ? "1" : "0");
        } catch {}
    }

    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            canvas?.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }

    function togglePaused() {
        paused = !paused;
        machine?.pause(paused);
        if (paused) {
            // A manual pause cancels pending step over / step out / run to cursor.
            dbg?.recordStop("pause");
            disassemblerRef?.refresh();
            memoryMapRef?.refresh();
            cursorInfoRef?.refresh();
        }
    }

    let pausedBeforeShortcuts: boolean | null = null;
    let pausedBeforePreview: boolean | null = null;

    const hex4 = (value: number) => value.toString(16).toUpperCase().padStart(4, "0");
    // All about the file: a narrow window shows only its name and start address.
    const fileDetails = $derived(
        ui.selectedFileSize
            ? `${ui.selectedFileName}: адреса ${hex4(ui.selectedFileStart)}-${hex4(ui.selectedFileEnd)}, длина ${hex4(ui.selectedFileSize)}, запуск G${hex4(ui.selectedFileEntry)}`
            : ui.selectedFileName,
    );

    function openShortcuts() {
        if (palette?.isOpen()) return;
        pausedBeforeShortcuts = paused;
        if (!paused) machine?.pause(true);
        palette?.open();
    }

    function onShortcutsClose() {
        (document.activeElement as HTMLElement)?.blur();
        if (pausedBeforeShortcuts !== null && paused !== pausedBeforeShortcuts) {
            machine?.pause(pausedBeforeShortcuts);
        }
        pausedBeforeShortcuts = null;
    }

    function openAssembler() {
        window.open(staticUrl("/asm/"), "_blank", "noopener");
    }

    // The classic assembler iframe is mounted on first open (and kept after
    // that, to preserve the editor contents) so that ordinary page loads do
    // not download the assembler.
    let iasmMounted = $state(false);

    function openIasm() {
        iasmMounted = true;
        iasmDialog?.showModal();
    }

    function openCc() {
        window.open(staticUrl("/cc/"), "_blank", "noopener");
    }

    function openC8080() {
        window.open(staticUrl("/c8080/"), "_blank", "noopener");
    }

    function openPlm80() {
        window.open(staticUrl("/plm80/"), "_blank", "noopener");
    }

    function toggleTapePlay() {
        if (ui.tapePlaying) machine?.stopTape();
        else tapeInput?.click();
    }

    function openTape() {
        window.open(staticUrl("/tape/"), "_blank", "noopener");
    }
    function openFileAnalyzer() {
        window.open(staticUrl("/file/"), "_blank", "noopener");
    }

    function toggleVisualizer() {
        visualizerVisible = !visualizerVisible;
        if (machine) machine.ui.visualizer_visible = visualizerVisible;
    }

    function toggleTurbo() {
        turboMode = !turboMode;
        if (machine) machine.runner.turbo = turboMode;
    }

    function toggleHardwareId() {
        hardwareIdMode = !hardwareIdMode;
        if (machine) machine.runner.hardware_id_enabled = hardwareIdMode;
    }

    function toggleRusLat() {
        emulatorKeyDown?.("F10");
        setTimeout(() => emulatorKeyUp?.("F10"), 100);
    }

    function toggleDebugger() {
        if (debuggerVisible && canvas && canvasPlaceholder) {
            canvasPlaceholder.appendChild(canvas);
        }
        debuggerVisible = !debuggerVisible;
        debuggerState.visible = debuggerVisible;
        if (dbg) {
            if (debuggerVisible) dbg.attach();
            else dbg.detach();
        }
    }


    function onKeyDown(e: KeyboardEvent) {
        if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            if (palette?.isOpen()) {
                palette.close();
            } else {
                welcomeDialog?.close();
                openShortcuts();
            }
            return;
        }
        // The palette handles its own keys (search, arrows, letter shortcuts).
        if (palette?.isOpen()) return;
        if (welcomeDialog?.open) return;
        if (catalogDialog?.open) return;
        if (freezeDialog?.open) return;
        if (profileDialog?.open) return;
        if (debuggerVisible && dbg && !canvasFocused) {
            if (e.key === "F5") {
                e.preventDefault();
                togglePaused();
                return;
            }
            if (e.key === "F11" && e.shiftKey) {
                e.preventDefault();
                if (paused) dbg.stepOut();
                return;
            }
            if (e.key === "F11") {
                e.preventDefault();
                if (paused) dbg.step();
                return;
            }
            if (e.key === "F10" && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                const cursor = disassemblerRef?.getCursor();
                if (paused && cursor !== null && cursor !== undefined) dbg.runToCursor(cursor);
                return;
            }
            if (e.key === "F10") {
                e.preventDefault();
                if (paused) dbg.stepOver();
                return;
            }
            if (e.key === "F7") {
                e.preventDefault();
                if (paused) dbg.stepBack();
                return;
            }
            if (e.key === "F9") {
                e.preventDefault();
                const cursor = disassemblerRef?.getCursor();
                if (cursor !== null && cursor !== undefined) dbg.toggleExecAt(cursor);
                return;
            }
            // Arrows, PgUp/PgDn, Enter, Backspace, Ctrl+G… in the code pane.
            if (disassemblerRef?.handleKey(e)) {
                e.preventDefault();
                return;
            }
        }
        if (debuggerVisible && !canvasFocused) return;
        if (qwertyMode) {
            if (QWERTY_SWALLOW_MODIFIERS.includes(e.key)) return;
            const inj = CHAR_TO_RK[e.key];
            if (inj) {
                e.preventDefault();
                qwertyInject(inj);
                return;
            }
            // Fall through for Enter, Backspace, Tab, Arrow*, F1..F12, etc.
        }
        // Клавиша уходит в матрицу РК — браузеру её отдавать нельзя.
        // Иначе Firefox на "/" и "'" открывает Quick Find: фокус уезжает в
        // строку поиска, keyup до нас не доходит, и монитор бесконечно
        // автоповторяет зажатый символ. Сочетания с Ctrl/Cmd/Alt не трогаем,
        // чтобы не ломать браузерные шорткаты.
        if (!e.ctrlKey && !e.metaKey && !e.altKey && machine && e.code in machine.keyboard.layout.keys) {
            e.preventDefault();
        }
        emulatorKeyDown?.(e.code);
    }

    // Потеря фокуса окном (Quick Find, переключение вкладки/окна, alert)
    // съедает keyup — отпускаем всё, чтобы клавиша не осталась зажатой.
    function releaseAllKeys() {
        machine?.keyboard.reset();
    }

    function onKeyUp(e: KeyboardEvent) {
        if (catalogDialog?.open) return;
        if (freezeDialog?.open) return;
        if (debuggerVisible && !canvasFocused) return;
        if (qwertyMode) {
            if (QWERTY_SWALLOW_MODIFIERS.includes(e.key)) return;
            // Character keys had their own injected down/up — swallow physical up.
            if (e.key && e.key.length === 1 && CHAR_TO_RK[e.key]) return;
        }
        emulatorKeyUp?.(e.code);
    }

    let paused = $state(false);
    let fullscreen = $state(false);

    // While the machine runs with the debugger open, its registers, memory
    // and PC marker are refreshed a few times a second.
    const DEBUGGER_LIVE_REFRESH_MS = 250;
    $effect(() => {
        if (!debuggerVisible || paused) return;
        const timer = setInterval(() => disassemblerRef?.refreshLive(), DEBUGGER_LIVE_REFRESH_MS);
        return () => clearInterval(timer);
    });

    let visualizerVisible = $state(false);
    let turboMode = $state(false);
    let qwertyMode = $state(false);

    // QWERTY mode: read e.key (the character the OS produced after applying
    // its keyboard layout) and inject the RK keystroke that types that
    // character on screen — toggling РУС/ЛАТ via F10 if needed, holding
    // ShiftLeft if needed. Works regardless of whether the OS layout is
    // US-QWERTY or Russian (browser already did the translation).
    type Inject = { code: string; shift?: boolean; rus?: boolean };

    const CHAR_TO_RK: Record<string, Inject> = (() => {
        const m: Record<string, Inject> = {};
        const cyr: Record<string, string> = {
            А: "KeyA", Б: "KeyB", В: "KeyW", Г: "KeyG", Д: "KeyD", Е: "KeyE",
            Ж: "KeyV", З: "KeyZ", И: "KeyI", Й: "KeyJ", К: "KeyK", Л: "KeyL",
            М: "KeyM", Н: "KeyN", О: "KeyO", П: "KeyP", Р: "KeyR", С: "KeyS",
            Т: "KeyT", У: "KeyU", Ф: "KeyF", Х: "KeyH", Ц: "KeyC", Ч: "Quote",
            Ш: "BracketLeft", Щ: "BracketRight", Ы: "KeyY", Ь: "KeyX",
            Э: "Backslash", Ю: "F7", Я: "KeyQ", Ё: "KeyE",
        };
        for (const [ch, code] of Object.entries(cyr)) {
            m[ch] = { code, rus: true };
            m[ch.toLowerCase()] = { code, rus: true };
        }
        for (let c = 0x41; c <= 0x5a; c++) {
            const u = String.fromCharCode(c);
            m[u] = { code: "Key" + u, rus: false };
            m[String.fromCharCode(c + 32)] = { code: "Key" + u, rus: false };
        }
        for (let d = 0; d <= 9; d++) m[String(d)] = { code: "Digit" + d };
        const shifted: Record<string, string> = {
            "!": "Digit1", '"': "Digit2", "#": "Digit3", $: "Digit4",
            "%": "Digit5", "&": "Digit6", "'": "Digit7", "(": "Digit8",
            ")": "Digit9", "+": "Semicolon", "=": "Minus",
        };
        for (const [ch, code] of Object.entries(shifted)) m[ch] = { code, shift: true };
        Object.assign(m, {
            " ": { code: "Space" } as Inject,
            // Plain ASCII punctuation — RK uses Shift for the shifted glyph,
            // mode doesn't matter for these keys.
            ",": { code: "Comma" } as Inject,
            ".": { code: "Period" } as Inject,
            "/": { code: "Slash" } as Inject,
            "<": { code: "Comma", shift: true } as Inject,
            ">": { code: "Period", shift: true } as Inject,
            "?": { code: "Slash", shift: true } as Inject,
            ";": { code: "Semicolon" } as Inject,
            "-": { code: "Minus" } as Inject,
            // РУС/ЛАТ-distinguished keys: each position holds a Cyrillic
            // glyph in РУС and a Latin/symbol glyph in ЛАТ.
            "[": { code: "BracketLeft", rus: false } as Inject,
            "]": { code: "BracketRight", rus: false } as Inject,
            "\\": { code: "Backslash", rus: false } as Inject,
            "@": { code: "F7", rus: false } as Inject,
            ":": { code: "F6", rus: false } as Inject,
            "*": { code: "F6", rus: true } as Inject,
            "^": { code: "Quote", rus: false } as Inject,
        });
        return m;
    })();

    const QWERTY_PRESS_MS = 80;

    function qwertyInject(inj: Inject) {
        let t = 0;
        if (inj.rus !== undefined && ui.rusLat !== inj.rus) {
            setTimeout(() => emulatorKeyDown?.("F10"), t);
            setTimeout(() => emulatorKeyUp?.("F10"), t + QWERTY_PRESS_MS);
            t += QWERTY_PRESS_MS + 30;
        }
        if (inj.shift) {
            setTimeout(() => emulatorKeyDown?.("ShiftLeft"), t);
            t += 20;
        }
        setTimeout(() => emulatorKeyDown?.(inj.code), t);
        setTimeout(() => emulatorKeyUp?.(inj.code), t + QWERTY_PRESS_MS);
        t += QWERTY_PRESS_MS;
        if (inj.shift) setTimeout(() => emulatorKeyUp?.("ShiftLeft"), t + 20);
    }

    const QWERTY_SWALLOW_MODIFIERS = ["Shift", "Control", "Alt", "Meta", "CapsLock"];

    function toggleQwerty() {
        qwertyMode = !qwertyMode;
    }
    let hardwareIdMode = $state(false);
    let debuggerVisible = $state(false);
    let disassemblerRef = $state<Disassembler>();
    let breakpointEditorRef = $state<BreakpointEditor>();
    let memoryMapRef = $state<MemoryMap>();
    let cursorInfoRef = $state<CursorInfo>();
    let canvasFocused = $state(false);
    let lastDataAddr = $state("0000");
    let debuggerCanvasSlot = $state<HTMLDivElement>();
    let canvasPlaceholder = $state<HTMLDivElement>();
    let hoverCharX = $state<number | null>(null);
    let hoverCharY = $state<number | null>(null);
    let hoverMarker = $state<{ left: number; top: number; width: number; height: number } | null>(null);
    let hoverHideTimer: ReturnType<typeof setTimeout> | undefined;

    function updateHover(e: MouseEvent) {
        if (!canvas || !machine) return;
        const width = machine.memory.video_screen_size_x;
        const height = machine.memory.video_screen_size_y;
        if (!width || !height) return;
        const box = canvas.getBoundingClientRect();
        if (box.width === 0 || box.height === 0 || !canvas.width || !canvas.height) return;
        // object-fit: contain letterboxes the bitmap inside the canvas
        // element — map the mouse to the rendered content rect, not the
        // element box (in debugger mode the canvas is unscaled, fit = 1
        // and the content rect equals the element box).
        const fit = Math.min(box.width / canvas.width, box.height / canvas.height);
        const contentWidth = canvas.width * fit;
        const contentHeight = canvas.height * fit;
        const contentLeft = box.left + (box.width - contentWidth) / 2;
        const contentTop = box.top + (box.height - contentHeight) / 2;
        const px = (e.clientX - contentLeft) / contentWidth;
        const py = (e.clientY - contentTop) / contentHeight;
        if (px < 0 || px >= 1 || py < 0 || py >= 1) {
            clearHover();
            return;
        }
        hoverCharX = Math.floor(px * width);
        hoverCharY = Math.floor(py * height);
        // Marker rect in pixels relative to the container's padding box
        // (absolute positioning origin).
        const container = e.currentTarget as HTMLElement;
        const containerBox = container.getBoundingClientRect();
        const originX = containerBox.left + container.clientLeft;
        const originY = containerBox.top + container.clientTop;
        const cellWidth = contentWidth / width;
        const cellHeight = contentHeight / height;
        hoverMarker = {
            left: contentLeft - originX + hoverCharX * cellWidth,
            top: contentTop - originY + hoverCharY * cellHeight,
            width: cellWidth,
            height: cellHeight,
        };
        clearTimeout(hoverHideTimer);
        hoverHideTimer = setTimeout(clearHover, 2000);
    }

    function clearHover() {
        hoverCharX = null;
        hoverCharY = null;
        hoverMarker = null;
        clearTimeout(hoverHideTimer);
        hoverHideTimer = undefined;
    }

    function onCanvasWrapClick() {
        if (canvasFocused && hoverCharX != null && hoverCharY != null && machine) {
            const width = machine.memory.video_screen_size_x || 0;
            const addr =
                (machine.memory.video_memory_base + hoverCharY * width + hoverCharX) & 0xffff;
            disassemblerRef?.gotoDataCentered(addr);
            return;
        }
        canvasFocused = true;
    }

    $effect(() => {
        if (canvas && debuggerVisible && debuggerCanvasSlot) {
            debuggerCanvasSlot.appendChild(canvas);
        }
    });

    let dbg = $state<Debugger>();
    let symbols = $state<Symbols>();

    // Peripheral register symbols follow the active hardware profile.
    $effect(() => {
        ui.profileName; // dependency
        const current = symbols;
        if (current && machine) {
            const { profile, computer } = machine.memory;
            untrack(() => {
                current.setProfile(profile, computer);
                debuggerState.symbolsVersion++;
            });
        }
    });

    // Restores the symbol file saved for a program (or none).
    function restoreSymbols(program: string) {
        if (!symbols) return;
        symbols.clearUser();
        const saved = loadSymbolFile(program);
        if (saved) {
            try {
                symbols.load(saved.file, saved.text);
            } catch {
                saveSymbolFile(program, null);
            }
        }
        debuggerState.symbolsVersion++;
    }

    // Breakpoints and symbols follow the loaded program.
    $effect(() => {
        const program = ui.selectedFileName;
        const debug = dbg;
        if (!debug) return;
        untrack(() => {
            if (program === debuggerState.program) return;
            debug.setProgram(program);
            debuggerState.program = program;
            restoreSymbols(program);
        });
    });

    // window.rk86dbg: the debugger from the browser console (help()).
    function exposeDebugApi() {
        if (!machine || !dbg || !symbols) return;
        const m = machine;
        const d = dbg;
        const sym = symbols;
        const ctx = () => machineContext(m.cpu, (a) => m.memory.read_raw(a), (n) => sym.lookup(n));
        const addr = (x: number | string) => (typeof x === "number" ? x & 0xffff : evaluate(x, ctx()));
        const h4 = (v: number) => v.toString(16).toUpperCase().padStart(4, "0");
        const h2 = (v: number) => v.toString(16).toUpperCase().padStart(2, "0");
        const api = {
            help: () =>
                [
                    "rk86dbg — отладчик РК86 из консоли. Адреса — числа или выражения: 'F809', 'HL', '[SP]', 'putc+3'.",
                    "  regs()                       регистры",
                    "  peek(addr, n=16)             байты памяти",
                    "  poke(addr, bytes)            записать байты (массив или '3E 05')",
                    "  dis(addr='PC', n=10)         дизассемблировать",
                    "  eval(expr)                   вычислить выражение",
                    "  bp(addr, type='exec', cond)  точка останова (exec|read|write|opcode)",
                    "  bps(), del(id)               список / удалить",
                    "  go(), pause(), step(), over(), out(), back()",
                    "  asm(addr, 'mvi a,5; ret')    ассемблировать в память",
                    "  find('3E ?? CD'|'\"TEXT\"')    поиск в памяти",
                    "  trace(n=20)                  последние команды (нужна запись на вкладке «Трасса»)",
                    "  stop()                       почему остановился",
                ].join("\n"),
            regs: (): Record<string, string> => {
                const r = ctx();
                const names = ["A", "F", "BC", "DE", "HL", "SP", "PC"];
                return Object.fromEntries(names.map((n) => [n, (n.length === 1 ? h2 : h4)(r.register(n)!)]));
            },
            peek: (a: number | string, n = 16) => {
                const at = addr(a);
                return Array.from({ length: n }, (_, i) => h2(m.memory.read_raw((at + i) & 0xffff))).join(" ");
            },
            poke: (a: number | string, bytes: number[] | string) => {
                const at = addr(a);
                const list = typeof bytes === "string" ? bytes.trim().split(/\s+/).map((b) => parseInt(b, 16)) : bytes;
                list.forEach((b, i) => m.memory.write_raw((at + i) & 0xffff, b & 0xff));
                disassemblerRef?.refresh();
                return list.length;
            },
            dis: (a: number | string = "PC", n = 10) => {
                let at = addr(a);
                const out: string[] = [];
                for (let i = 0; i < n; i++) {
                    const b = [0, 1, 2].map((k) => m.memory.read_raw((at + k) & 0xffff));
                    const d = i8080_opcode(b[0], b[1], b[2]);
                    const label = sym.at(at)?.name;
                    const ops = [d.arg1, d.arg2].filter(Boolean).join(", ");
                    out.push(`${h4(at)}  ${b.slice(0, d.length).map(h2).join(" ").padEnd(9)} ${d.cmd} ${ops}${label ? `   ; ${label}` : ""}`);
                    at = (at + d.length) & 0xffff;
                }
                return out.join("\n");
            },
            eval: (expr: string) => h4(evaluate(expr, ctx())),
            bp: (a: number | string, type: BreakpointType = "exec", condition?: string) =>
                d.add({ type, address: type === "opcode" ? Number(typeof a === "string" ? parseInt(a, 16) : a) : addr(a), condition }).id,
            bps: () => d.list().map((b) => ({ id: b.id, type: b.type, address: h4(b.address), condition: b.condition ?? "", active: b.active })),
            del: (id: number) => d.remove(id),
            go: () => d.go(),
            pause: () => {
                m.pause(true);
                d.recordStop("pause");
                disassemblerRef?.refresh();
            },
            step: () => d.step(),
            over: () => d.stepOver(),
            out: () => d.stepOut(),
            back: () => d.stepBack(),
            asm: (a: number | string, text: string) => {
                const at = addr(a);
                const bytes = assembleAt(at, text);
                bytes.forEach((b, i) => m.memory.write_raw((at + i) & 0xffff, b));
                disassemblerRef?.refresh();
                return bytes.map(h2).join(" ");
            },
            find: (pattern: string) => searchMemory((a) => m.memory.read_raw(a), parsePattern(pattern)).map(h4),
            trace: (n = 20) => {
                const h = d.history;
                if (!h) return "запись выключена: вкладка «Трасса» → «Записывать» или rk86dbg.record(true)";
                const out: string[] = [];
                for (let k = Math.min(n, h.size) - 1; k >= 0; k--) {
                    const e = h.get(k)!;
                    const x = i8080_opcode(e.bytes[0], e.bytes[1], e.bytes[2]);
                    out.push(`${h4(e.pc)}  ${x.cmd} ${[x.arg1, x.arg2].filter(Boolean).join(", ")}`.padEnd(24) + ` A=${h2(e.regs[7])} HL=${h4((e.regs[4] << 8) | e.regs[5])} SP=${h4(e.sp)}`);
                }
                return out.join("\n");
            },
            record: (on = true) => d.setRecording(on),
            stop: () => d.lastStop,
            machine: m,
        };
        (window as unknown as { rk86dbg: typeof api }).rk86dbg = api;
    }

    // Loads a symbol file (.asm source or symbol list); null clears it.
    async function loadSymbols(file: File | null) {
        if (!symbols) return;
        if (file === null) {
            symbols.clearUser();
            saveSymbolFile(debuggerState.program, null);
            machine?.log("символы убраны");
        } else {
            const text = await file.text();
            try {
                const n = symbols.load(file.name, text);
                saveSymbolFile(debuggerState.program, file.name, text);
                machine?.log(`загружено символов: ${n} (${file.name})`);
                hintText = `Символы: ${n} из ${file.name}`;
                setTimeout(() => (hintText = ""), 2500);
            } catch (e) {
                const err = e as { message: string; line?: number };
                hintText = `Ошибка в ${file.name}${err.line ? `, строка ${err.line}` : ""}: ${err.message}`;
                setTimeout(() => (hintText = ""), 5000);
                return;
            }
        }
        debuggerState.symbolsVersion++;
    }

    // Звук включён по умолчанию; выбор пользователя хранится в
    // localStorage. Браузер не даёт звуку зазвучать до первого действия на
    // странице, поэтому до него звук «ждёт» (soundBlocked), а первый щелчок
    // или нажатие клавиши где угодно его запускает.
    const SOUND_KEY = "rk86:sound";
    let soundEnabled = $state(loadSoundEnabled());
    let soundBlocked = $state(false);
    let soundImageVisible = $state(false);
    let soundImageTimeout: ReturnType<typeof setTimeout>;

    function loadSoundEnabled(): boolean {
        try {
            return localStorage.getItem(SOUND_KEY) !== "off";
        } catch {
            return true;
        }
    }

    function startSound(m: Machine) {
        m.runner.init_sound(soundEnabled);
        const sound = m.runner.sound;
        soundBlocked = !!sound?.blocked;
        if (sound) sound.on_blocked_change = (blocked) => (soundBlocked = blocked);
    }

    function unlockSound() {
        machine?.runner.sound?.unlock?.();
    }

    // Любое действие пользователя (захват, до обработчиков эмулятора)
    // даёт браузеру разрешение на звук.
    $effect(() => {
        window.addEventListener("pointerdown", unlockSound, true);
        window.addEventListener("keydown", unlockSound, true);
        return () => {
            window.removeEventListener("pointerdown", unlockSound, true);
            window.removeEventListener("keydown", unlockSound, true);
        };
    });

    function toggleSound() {
        // Первый щелчок по «ЗВУК», пока браузер не пустил звук, только
        // запускает его (это делает unlockSound), а не выключает.
        if (soundEnabled && soundBlocked) return;
        soundEnabled = !soundEnabled;
        try {
            localStorage.setItem(SOUND_KEY, soundEnabled ? "on" : "off");
        } catch {}
        if (machine) startSound(machine);
        if (!soundEnabled) soundBlocked = false;
        soundImageVisible = true;
        clearTimeout(soundImageTimeout);
        soundImageTimeout = setTimeout(() => (soundImageVisible = false), 2000);
    }

    let mainElement = $state<HTMLElement>();
    $effect(() => {
        if (mainElement) {
            mainElement.querySelectorAll("#header button, #header a").forEach((el) => {
                (el as HTMLElement).tabIndex = -1;
            });
        }
    });

    let dragActive = $state(false);
    let dragDepth = 0;

    function onDragEnter(e: DragEvent) {
        if (!e.dataTransfer?.types.includes("Files")) return;
        e.preventDefault();
        dragDepth += 1;
        dragActive = true;
    }

    function onDragOver(e: DragEvent) {
        if (!e.dataTransfer?.types.includes("Files")) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "copy";
    }

    function onDragLeave(e: DragEvent) {
        if (!e.dataTransfer?.types.includes("Files")) return;
        dragDepth -= 1;
        if (dragDepth <= 0) {
            dragDepth = 0;
            dragActive = false;
        }
    }

    async function onDrop(e: DragEvent) {
        if (!e.dataTransfer?.types.includes("Files")) return;
        e.preventDefault();
        dragDepth = 0;
        dragActive = false;
        const file = e.dataTransfer.files?.[0];
        if (!file) return;
        await machine?.uploadFile(file);
        // Mirror catalog `onrun`: load, brief delay, then inject the
        // monitor G command so the dropped program starts the same way
        // as Catalog → Запустить.
        setTimeout(() => machine?.runLoadedFile(), 500);
    }

    function openUrl(url: string) {
        window.open(url, "_blank", "noopener");
    }

    // Every toolbar button, menu item, status chip and Cmd/Ctrl+K entry.
    // Order inside a group is the order in its menu and in the palette.
    const commands: Command[] = $derived([
        // Машина
        { id: "reset", group: "machine", label: "Сигнал RESET", icon: icons["reset"], key: "c", quick: true, keywords: "reset сброс", run: () => machine?.reset() },
        { id: "restart", group: "machine", label: "Перезапустить эмулятор", icon: icons["power-off"], key: "r", quick: true, keywords: "restart power", run: () => machine?.restart() },
        { id: "pause", group: "machine", label: paused ? "Продолжить работу процессора" : "Приостановить процессор", icon: paused ? icons["paused"] : icons["pause"], key: "p", quick: true, active: paused, keywords: "pause пауза", run: togglePaused },
        { id: "fullscreen", group: "machine", label: "Полноэкранный режим", icon: icons["fullscreen"], key: "f", quick: true, keywords: "fullscreen", run: toggleFullscreen },
        { id: "turbo", group: "machine", label: "Турбо-режим", icon: icons["turbo"], key: "t", chip: "ТУРБО", active: turboMode, keywords: "turbo speed скорость", run: toggleTurbo },
        { id: "sound", group: "machine", label: soundEnabled && soundBlocked ? "Звук включится после первого щелчка или нажатия клавиши" : "Звук", icon: soundEnabled && !soundBlocked ? icons["sound"] : icons["sound-muted"], key: "s", chip: soundEnabled && soundBlocked ? "🔇 ЗВУК" : "ЗВУК", active: soundEnabled, keywords: "sound audio", run: toggleSound },
        ...COMPUTERS.map(
            (computer): Command => ({
                id: `computer-${computer.id}`,
                group: "machine",
                label: `Компьютер: ${computer.name}`,
                icon: icons["power-off"],
                active: ui.computerId === computer.id,
                keywords: `computer machine ${computer.id} компьютер машина`,
                run: () => void useComputer(computer),
            }),
        ),
        { id: "profiles", group: "machine", label: "Профили оборудования…", icon: icons["profile"], key: "m", active: isRK86 && ui.profileName !== CLASSIC_PROFILE_NAME, disabled: !isRK86, keywords: "profile hardware", run: openProfileEditor },
        // Программа
        { id: "catalog", group: "program", label: "Выбрать файл из каталога…", icon: icons["catalog"], key: "l", quick: true, keywords: "catalog load", run: () => openCatalog() },
        { id: "upload", group: "program", label: "Загрузить внешний файл…", icon: icons["upload"], key: "u", quick: true, keywords: "upload open file", run: () => uploadInput?.click() },
        { id: "tape-play", group: "program", label: ui.tapePlaying ? "Остановить ленту" : "Воспроизвести ленту из файла…", icon: icons["tape-data"], active: ui.tapePlaying, keywords: "tape play load cassette лента кассета магнитофон", run: toggleTapePlay },
        { id: "run", group: "program", label: "Запустить программу", icon: icons["run"], key: "g", quick: true, keywords: "run go", run: () => machine?.runLoadedFile() },
        { id: "catalog-page", group: "program", label: "Каталог программ (новая вкладка)", icon: icons["open-catalog"], key: "o", keywords: "catalog", run: () => openUrl(resolve("/catalog")) },
        // Состояние
        { id: "screenshot", group: "state", label: "Снимок экрана", icon: icons["screenshot"], key: "e", keywords: "screenshot png", run: () => machine?.ui.screenshot() },
        { id: "memory-save", group: "state", label: "Сохранить память в файл…", icon: icons["memory"], keywords: "memory dump save", run: openMemorySaveDialog },
        { id: "snapshot", group: "state", label: "Сохранить полное состояние", icon: icons["snapshot"], key: "w", keywords: "snapshot save json", run: () => machine?.ui.emulator_snapshot() },
        { id: "freeze", group: "state", label: `Заморозить состояние (${freezes.length}/${FREEZE_CAP})`, icon: icons["freeze"], key: "z", flash: freezeFlash, keywords: "freeze", run: freezeNow },
        { id: "restore", group: "state", label: freezes.length === 0 ? "Нет замороженных состояний" : `Восстановить состояние (${freezes.length})…`, icon: icons["restore"], key: "x", disabled: freezes.length === 0, keywords: "restore unfreeze", run: openFreezeSelector },
        // Инструменты
        { id: "debugger", group: "tools", label: "Отладчик", icon: icons["debug"], key: "d", quick: true, active: debuggerVisible, keywords: "debugger disassembler breakpoints", run: toggleDebugger },
        { id: "visualizer", group: "tools", label: "Визуализация", icon: icons["visualizer"], key: "v", active: visualizerVisible, keywords: "visualizer opcodes", run: toggleVisualizer },
        { id: "asm", group: "tools", label: "Ассемблер", icon: icons["asm"], key: "a", keywords: "assembler asm8", run: openAssembler },
        { id: "iasm", group: "tools", label: "Классический ассемблер", icon: icons["iasm"], keywords: "assembler classic i8080asm", run: openIasm },
        { id: "hex", group: "tools", label: "Hex-редактор и дизассемблер", icon: icons["hex"], key: "h", keywords: "hex editor disassembler", run: () => openUrl(resolve("/hex")) },
        { id: "cc", group: "tools", label: "Компилятор C (rk86-cc)", icon: icons["cc"], keywords: "c compiler rk86-cc cc", run: openCc },
        { id: "c8080", group: "tools", label: "Компилятор C (c8080)", icon: icons["c8080"], keywords: "c compiler c8080", run: openC8080 },
        { id: "plm80", group: "tools", label: "Компилятор PL/M-80", icon: icons["plm80"], keywords: "plm pl/m compiler", run: openPlm80 },
        { id: "tape", group: "tools", label: "Визуализатор WAV-лент", icon: icons["tape"], keywords: "tape wav cassette", run: openTape },
        { id: "file-analyzer", group: "tools", label: "Анализатор РК-файла", icon: icons["file-analyzer"], keywords: "file analyzer rk", run: openFileAnalyzer },
        // Ввод
        { id: "ruslat", group: "input", label: "Переключить РУС/ЛАТ", hotkey: "F10", chip: ui.rusLat ? "РУС" : "ЛАТ", active: ui.rusLat, keywords: "rus lat layout раскладка", run: toggleRusLat },
        { id: "qwerty", group: "input", label: "Прямой ввод (QWERTY → ЙЦУКЕН)", icon: icons["qwerty"], key: "j", chip: "QWERTY", active: qwertyMode, keywords: "qwerty direct input", run: toggleQwerty },
        { id: "keyboard", group: "input", label: "Экранная клавиатура", icon: icons["keyboard"], key: "b", active: keyboardVisible, keywords: "keyboard help", run: () => (keyboardVisible = !keyboardVisible) },
        { id: "text-converter", group: "input", label: "Кириллица → РК…", icon: icons["koi7"], key: "n", keywords: "koi7 text converter", run: () => textConverterDialog?.showModal() },
        { id: "hwid", group: "input", label: "Аппаратный ID (STC×4)", icon: icons["hwid"], key: "i", chip: "HWID", active: hardwareIdMode, keywords: "hardware id stc", run: toggleHardwareId },
        // Справка
        { id: "commands", group: "help", label: "Все команды", icon: icons["keyboard"], hotkey: "Cmd/Ctrl+K", run: openShortcuts },
        { id: "help", group: "help", label: "Руководство", icon: icons["help"], keywords: "help manual", run: openHelp },
        { id: "welcome", group: "help", label: "Приветствие", icon: icons["help"], keywords: "welcome start начало первый запуск", run: () => void openWelcome() },
        { id: "monitor", group: "help", label: "Листинг Монитора Радио-86РК", icon: icons["asm"], keywords: "monitor rom listing ПЗУ подпрограммы", run: () => openUrl("https://rk86.ru/monitor/") },
        { id: "web", group: "help", label: "Веб-компоненты", icon: icons["web"], keywords: "web component", run: () => openUrl(`${staticUrl("web/")}`) },
        { id: "articles", group: "help", label: "Статьи из журнала «Радио»", icon: icons["catalog"], keywords: "articles статьи журнал радио", run: () => openUrl("https://articles.rk86.ru/") },
        { id: "hub", group: "help", label: "Хаб", icon: icons["hub"], keywords: "hub", run: () => openUrl("https://hub.rk86.ru") },
        { id: "bug", group: "help", label: "Сообщить об ошибке", icon: icons["issue"], keywords: "bug issue github", run: reportIssue },
    ]);
</script>

<svelte:window on:keydown={onKeyDown} on:keyup={onKeyUp} on:blur={releaseAllKeys} />
<svelte:document
    on:fullscreenchange={() => (fullscreen = Boolean(document.fullscreenElement))}
    on:visibilitychange={() => document.hidden && releaseAllKeys()}
/>

<!-- svelte-ignore a11y_mouse_events_have_key_events -->
<main
    bind:this={mainElement}
    class:drag-active={dragActive}
    ondragenter={onDragEnter}
    ondragover={onDragOver}
    ondragleave={onDragLeave}
    ondrop={onDrop}
    onmouseover={(e) => {
        const button = (e.target as HTMLElement).closest("[data-text]") as HTMLElement | null;
        hintText = button?.dataset.text ?? "";
    }}
    onmouseout={(e) => {
        const button = (e.target as HTMLElement).closest("[data-text]") as HTMLElement | null;
        if (button) hintText = "";
    }}
>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
        id="header"
        class={fullscreen ? "hidden" : ""}
        onmousedown={(e) => {
            const focusable = (e.target as HTMLElement).closest("button, a");
            if (focusable) e.preventDefault();
        }}
    >
        <Toolbar {commands}>
            {#snippet links()}
                <a class="catalog-link" href={resolve("/catalog")} target="_blank" rel="noopener" tabindex={-1}>Каталог игр</a>
            {/snippet}
            {#snippet center()}
                <button type="button" class="donate-link" tabindex={-1} onclick={() => donateDialog?.showModal()}
                    >Поддержать проект</button
                >
            {/snippet}
            {#snippet trailing()}
                {#if ui.tapeActivityActive}
                    <img
                        class="icon"
                        src={ui.tapeHighlight ? icons["tape-data"] : icons["tape-preamble"]}
                        alt="Запись на ленту"
                        title="Запись на ленту"
                    />
                {/if}
                {#if ui.tapePlaying}
                    <img class="icon" src={icons["tape-data"]} alt="Воспроизведение ленты" title="Воспроизведение ленты" />
                {/if}
                <span class="toolbar-version"><span class="dimmed">ВЕРСИЯ</span> {version}</span>
            {/snippet}
        </Toolbar>
        <span id="sound_image" class={soundImageVisible ? "visible" : ""}>{soundEnabled ? "🔉" : "🔇"}</span>
    </div>
    <div id="hint" style="opacity: {hintText ? 1 : 0}">{hintText}</div>
    {#if debuggerVisible && machine}
        <div class="debugger-layout">
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div
                class="debugger-canvas-wrap"
                class:canvas-focused={canvasFocused}
                onclick={onCanvasWrapClick}
                onmousemove={updateHover}
                onmouseleave={clearHover}
                data-text={canvasFocused ? "" : "Кликнуть для ввода"}
                bind:this={debuggerCanvasSlot}
            >
                {#if hoverMarker}
                    <div
                        class="light-pen-marker"
                        style="left: {hoverMarker.left}px; top: {hoverMarker.top}px; width: {hoverMarker.width}px; height: {hoverMarker.height}px;"
                    ></div>
                {/if}
            </div>
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="debugger-map" onclick={() => (canvasFocused = false)}>
                <MemoryMap
                    bind:this={memoryMapRef}
                    memory={machine.memory}
                    {dbg}
                    ongotodata={(addr) => disassemblerRef?.gotoDataCentered(addr)}
                    ongotocode={(addr) => disassemblerRef?.navigateCode(addr)}
                />
            </div>
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="debugger-disasm" onclick={() => (canvasFocused = false)}>
                <Disassembler
                    bind:this={disassemblerRef}
                    memory={machine.memory}
                    cpu={machine.cpu}
                    pc={() => machine!.cpu.pc}
                    dbg={dbg!}
                    symbols={symbols!}
                    onloadsymbols={loadSymbols}
                    initialDataAddr={lastDataAddr}
                    ondatachange={(addr) => (lastDataAddr = addr)}
                    onrunToCursor={(addr) => dbg?.runToCursor(addr)}
                />
            </div>
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="debugger-bps" onclick={() => (canvasFocused = false)}>
                {#if dbg!}
                    <BreakpointEditor
                        bind:this={breakpointEditorRef}
                        dbg={dbg!}
                        symbols={symbols!}
                        {paused}
                        ongotocode={(addr) => disassemblerRef?.navigateCode(addr)}
                        ongotodata={(addr) => disassemblerRef?.gotoDataCentered(addr)}
                        ongo={() => { dbg!.go(); cursorInfoRef?.refresh(); }}
                        onpause={() => { machine!.pause(true); dbg!.recordStop("pause"); disassemblerRef?.refresh(); memoryMapRef?.refresh(); cursorInfoRef?.refresh(); }}
                        onstep={() => dbg!.step()}
                        onstepover={() => dbg!.stepOver()}
                        onstepout={() => dbg!.stepOut()}
                        onstepback={() => dbg!.stepBack()}
                    />
                {/if}
            </div>
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="debugger-cursor-info" onclick={() => (canvasFocused = false)}>
                <CursorInfo
                    bind:this={cursorInfoRef}
                    memory={machine.memory}
                    screen={machine.screen}
                    hoverX={hoverCharX}
                    hoverY={hoverCharY}
                    ongotodata={(addr) => disassemblerRef?.gotoDataCentered(addr)}
                />
            </div>
        </div>
    {/if}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
        bind:this={canvasPlaceholder}
        class="canvas-placeholder"
        style={debuggerVisible ? "display: none" : ""}
        onmousemove={updateHover}
        onmouseleave={clearHover}
    >
        <canvas bind:this={canvas}></canvas>
        {#if !debuggerVisible && hoverMarker}
            <div
                class="light-pen-marker"
                style="left: {hoverMarker.left}px; top: {hoverMarker.top}px; width: {hoverMarker.width}px; height: {hoverMarker.height}px;"
            ></div>
        {/if}
    </div>
    {#if visualizerVisible}
        <Visualizer onclose={toggleVisualizer} />
    {/if}
    <div id="footer" style="gap: 10px" class={fullscreen ? "hidden" : ""}>
        <div class="gauge">
            <span class="dimmed">ИНСТР</span>
            <span>{Math.floor(ui.ips * 1000).toLocaleString()}</span>
        </div>
        <div class="gauge">
            <span class="dimmed">ТАКТ</span>
            <span>{Math.floor(ui.tps * 1000).toLocaleString()}</span>
        </div>
        <div class="gauge wide-only">
            <span class="dimmed">ЭКРАН</span>
            <span>{ui.videoMemoryBase.toString(16).toUpperCase()}</span>
        </div>
        <div class="gauge">
            <span class="dimmed">РАЗМЕР</span>
            <span>{ui.screenWidth}x{ui.screenHeight}:{ui.screenCharHeight}</span>
        </div>
        <div class="gauge">
            <span class="dimmed">ЦВЕТ</span>
            <button type="button" class="color-mode" tabindex={-1} onclick={cycleColorMode} title="Переключить режим цвета">
                {COLOR_MODE_LABELS[ui.colorMode]}
            </button>
        </div>
        <div class="gauge">
            <span class="dimmed">СИНХР</span>
            <button
                type="button"
                class="color-mode"
                tabindex={-1}
                onclick={cycleRenderMode}
                title={ui.renderMode === "vg75" ? "ВГ75 (~50 Гц) — клик: переключить на монитор (requestAnimationFrame)" : "Монитор (requestAnimationFrame) — клик: переключить на ВГ75"}
            >
                {ui.renderMode === "vg75" ? "ВГ75" : "МОНИТОР"}
            </button>
        </div>
        <div class="gauge">
            <span class="dimmed">КАДР</span>
            <button
                type="button"
                class="color-mode"
                tabindex={-1}
                onclick={toggleTvCrop}
                title={ui.tvCrop ? "Как на телевизоре: края кадра обрезаны (overscan) — клик: весь кадр" : "Весь кадр ВГ75 — клик: обрезать края, как на телевизоре"}
            >
                {ui.tvCrop ? "ТВ" : "ПОЛНЫЙ"}
            </button>
        </div>
        <div class="gauge">
            <span class={ui.modifierUS ? "modifier_active" : "dimmed"}>УС</span>
            <span class={ui.modifierSS ? "modifier_active" : "dimmed"}>СС</span>
        </div>
        <div class="gauge">
            <span class="dimmed">ЛЕНТА</span>
            {#if ui.tapePlaying}
                <span class="tape_active" title="Воспроизведение: байт сыграно / всего"
                    >{ui.tapePlayedBytes.toString(16).toUpperCase().padStart(4, "0")}/{ui.tapePlayLength
                        .toString(16)
                        .toUpperCase()
                        .padStart(4, "0")}</span
                >
            {:else}
                <span class={ui.tapeHighlight ? "tape_active" : ""}>{ui.tapeWrittenBytes.toString(16).toUpperCase().padStart(4, "0")}</span>
            {/if}
        </div>
        <div class="gauge">
            <span class="dimmed">КОМПЬЮТЕР</span>
            <select
                class="computer"
                tabindex={-1}
                value={ui.computerId}
                onchange={onComputerChange}
                aria-label="Компьютер"
                title="Какой компьютер включён. Выбор другого перезапускает эмулятор"
            >
                {#each COMPUTERS as computer (computer.id)}
                    <option value={computer.id}>{computer.name.toUpperCase()}</option>
                {/each}
            </select>
            <span class="computer-arrow">▾</span>
        </div>
        {#if isRK86 && ui.profileName !== CLASSIC_PROFILE_NAME}
            <div class="gauge">
                <span class="dimmed">ПРОФИЛЬ</span>
                <button type="button" class="color-mode" tabindex={-1} onclick={openProfileEditor} title="Профили оборудования">
                    {ui.profileName}
                </button>
            </div>
        {/if}
        {#if ui.selectedFileName}
            <div class="gauge file" title={fileDetails}>
                <span class="dimmed">ФАЙЛ</span>
                <span class="file-name">{ui.selectedFileName}</span>
                {#if ui.selectedFileSize}
                    <span class="dimmed wide-only">{hex4(ui.selectedFileStart)}-{hex4(ui.selectedFileEnd)}</span>
                    <span class="wide-only">{hex4(ui.selectedFileSize)}</span>
                {/if}
                <span class="dimmed">G{hex4(ui.selectedFileEntry)}</span>
            </div>
        {/if}
    </div>
    {#if dragActive}
        <div id="drop-overlay">Перетащите файл сюда</div>
    {/if}
</main>

<CommandPalette bind:this={palette} commands={commands.filter((command) => command.id !== "commands")} onclose={onShortcutsClose} />

{#if keyboardVisible}
    <Keyboard
        computerId={ui.computerId}
        rusLat={ui.rusLat}
        onclose={() => (keyboardVisible = false)}
        onkeydown={(code) => emulatorKeyDown?.(code)}
        onkeyup={(code) => emulatorKeyUp?.(code)}
    />
{/if}

<input
    bind:this={uploadInput}
    style="display: none"
    type="file"
    onchange={async (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) await machine?.uploadFile(file);
        if (uploadInput) uploadInput.value = "";
    }}
/>

<input
    bind:this={tapeInput}
    style="display: none"
    type="file"
    onchange={async (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (tapeInput) tapeInput.value = "";
        if (!file) return;
        try {
            await machine?.playTape(file);
        } catch (error) {
            alert(`Не удалось воспроизвести ленту: ${(error as Error).message}`);
        }
    }}
/>

<dialog
    id="catalog-dialog"
    bind:this={catalogDialog}
    onclick={(e) => {
        if (e.target === e.currentTarget) catalogDialog?.close();
    }}
    onclose={() => (document.activeElement as HTMLElement)?.blur()}
>
    <CatalogSelector
        bind:this={catalogSelector}
        onrun={(name) => {
            catalogDialog?.close();
            void runCatalogFile(name);
        }}
        onload={(name) => {
            catalogDialog?.close();
            machine?.loadCatalogFile(name);
        }}
        ondebug={async (name, entry) => {
            catalogDialog?.close();
            if (!debuggerVisible) toggleDebugger();
            dbg?.add({ type: "exec", address: entry, temp: true });
            await machine?.loadCatalogFile(name);
            setTimeout(() => machine?.runLoadedFile(), 500);
        }}
        onclose={() => catalogDialog?.close()}
        onpreview={(open) => {
            // The live view runs its own emulator: pause this one meanwhile.
            if (open) {
                pausedBeforePreview = paused;
                if (!paused) machine?.pause(true);
            } else {
                if (pausedBeforePreview !== null && paused !== pausedBeforePreview) machine?.pause(pausedBeforePreview);
                pausedBeforePreview = null;
            }
        }}
    />
</dialog>

<dialog
    id="freeze-dialog"
    bind:this={freezeDialog}
    onclick={(e) => {
        if (e.target === e.currentTarget) freezeDialog?.close();
    }}
    onclose={() => (document.activeElement as HTMLElement)?.blur()}
>
    <FreezeSelector
        {freezes}
        onselect={restoreFreeze}
        ondelete={deleteFreeze}
        onclose={() => freezeDialog?.close()}
    />
</dialog>

<dialog
    id="profile-dialog"
    bind:this={profileDialog}
    onclick={(e) => {
        if (e.target === e.currentTarget) profileDialog?.close();
    }}
    onclose={() => {
        profileEditorOpen = false;
        (document.activeElement as HTMLElement)?.blur();
    }}
>
    {#if profileEditorOpen}
        <ProfileEditor
            {profiles}
            activeName={ui.profileName}
            onchange={saveProfiles}
            onapply={applyProfile}
            onclose={() => profileDialog?.close()}
        />
    {/if}
</dialog>

<dialog
    id="welcome-dialog"
    bind:this={welcomeDialog}
    onclick={(e) => {
        if (e.target === e.currentTarget) welcomeDialog?.close();
    }}
    onclose={() => {
        welcomeOpen = false;
        // После ⌘K фокус уже в палитре команд, его не трогаем.
        if (!palette?.isOpen()) (document.activeElement as HTMLElement)?.blur();
    }}
>
    {#if welcomeOpen}
        <WelcomeDialog
            onrun={(name) => {
                welcomeDialog?.close();
                void runCatalogFile(name);
            }}
            onmenu={() => {
                welcomeDialog?.close();
                openShortcuts();
            }}
            onhelp={openHelp}
            onclose={() => welcomeDialog?.close()}
        />
    {/if}
</dialog>

<dialog
    id="donate-dialog"
    bind:this={donateDialog}
    onclick={(e) => {
        if (e.target === e.currentTarget) donateDialog?.close();
    }}
    onclose={() => (document.activeElement as HTMLElement)?.blur()}
>
    <DonateDialog onclose={() => donateDialog?.close()} />
</dialog>

<dialog
    id="text-converter-dialog"
    bind:this={textConverterDialog}
    onclick={(e) => {
        if (e.target === e.currentTarget) textConverterDialog?.close();
    }}
    onclose={() => (document.activeElement as HTMLElement)?.blur()}
>
    <RkTextConverter onclose={() => textConverterDialog?.close()} />
</dialog>

<dialog
    id="memory-save-dialog"
    bind:this={memorySaveDialog}
    onclick={(e) => {
        if (e.target === e.currentTarget) memorySaveDialog?.close();
    }}
    onclose={onMemorySaveClose}
>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="mem-save" onkeydown={onMemSaveKey}>
        <h3>Сохранить память</h3>
        <div class="row">
            <label for="mem-save-start">Начало:</label>
            <input id="mem-save-start" type="text" maxlength="4" bind:value={memSaveStart} />
            <label for="mem-save-end">Конец:</label>
            <input id="mem-save-end" type="text" maxlength="4" bind:value={memSaveEnd} />
        </div>
        <div class="row">
            <span class="label">Длина:</span>
            <span class="value">{memSaveSize > 0 ? memSaveSize.toString(16).toUpperCase().padStart(4, "0") + ` (${memSaveSize})` : "—"}</span>
        </div>
        <div class="row">
            <label for="mem-save-fmt">Формат:</label>
            <select id="mem-save-fmt" bind:value={memSaveExt}>
                {#each RK86_EXTENSIONS as ext}
                    <option value={ext}>.{ext}</option>
                {/each}
            </select>
        </div>
        <div class="actions">
            <button type="button" class="save" onclick={doMemorySave} disabled={memSaveSize <= 0}>Сохранить</button>
        </div>
    </div>
</dialog>

<dialog
    id="iasm-dialog"
    bind:this={iasmDialog}
    onclick={(e) => {
        if (e.target === e.currentTarget) iasmDialog?.close();
    }}
    onclose={() => (document.activeElement as HTMLElement)?.blur()}
>
    <div class="iasm">
        <button type="button" class="iasm-close" title="Закрыть" onclick={() => iasmDialog?.close()}>✕</button>
        {#if iasmMounted}
            <iframe class="iasm-frame" title="Классический ассемблер" src={staticUrl("/i8080asm/")}></iframe>
        {/if}
    </div>
</dialog>

<svelte:head>
    <title>Радио-86РК — эмулятор в браузере</title>
    <meta
        name="description"
        content="Эмулятор советского компьютера Радио-86РК (Intel 8080) в браузере: каталог игр и программ, отладчик, ассемблер, загрузка и сохранение файлов."
    />
</svelte:head>

<style>
    :global(body) {
        margin: 0;
        font-family: sans-serif;
    }
    #header,
    #footer {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 4px;
        width: 100%;
        padding: 8px;
        flex-shrink: 0; /* do not shrink header/footer */
        font-size: 0.75rem;
    }
    #header.hidden,
    #footer.hidden {
        display: none;
    }
    .icon {
        width: 2em;
        height: 2em;
        vertical-align: middle;
    }
    button:disabled {
        opacity: 0.35;
        cursor: not-allowed;
    }
    button {
        font-family: monospace;
    }
    #sound_image {
        position: fixed;
        left: 50%;
        top: 50%;
        transform: translateX(-50%) translateY(-50%);
        font-size: 10em;
        opacity: 0;
        transition: opacity 0.5s ease;
        pointer-events: none;
        z-index: 2000;
    }
    #sound_image.visible {
        opacity: 1;
    }
    .debugger-layout {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: 1fr auto minmax(0, max-content);
        grid-template-rows: auto auto 1fr;
        gap: 0;
        width: 100%;
        overflow: hidden;
    }
    .debugger-canvas-wrap {
        grid-row: 1;
        grid-column: 1;
        width: fit-content;
        height: fit-content;
        cursor: pointer;
        border: 2px solid #333;
        position: relative;
    }
    .light-pen-marker {
        position: absolute;
        border: 2px solid red;
        box-sizing: border-box;
        pointer-events: none;
    }
    .debugger-map {
        grid-row: 1;
        grid-column: 2;
        padding: 4px;
        display: flex;
        align-items: flex-start;
        justify-content: flex-start;
        background-color: #000;
    }
    .canvas-placeholder {
        flex: 1;
        min-height: 0;
        min-width: 0;
        /* main is a column flexbox with align-items: start, so without
         * an explicit width the placeholder shrink-wraps its content.
         * Chrome resolves the canvas width:100% cycle via aspect-ratio
         * to the full width; Safari falls back to the canvas bitmap's
         * intrinsic width (narrow column on the left). */
        width: 100%;
        max-width: 100%;
        max-height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
    }
    .canvas-placeholder canvas {
        width: 100%;
        height: 100%;
        aspect-ratio: 78 / 50;
        object-fit: contain;
        outline: 1px solid #666;
        outline-offset: -1px;
    }
    .debugger-canvas-wrap:hover,
    .canvas-focused {
        border-color: #4a9;
    }
    .debugger-disasm {
        /* Disassembler renders TWO sibling roots (.disasm-code and
         * .disasm-regs-data); flatten this wrapper so each lands in
         * its own grid cell — code in rows 1-2 col 3, regs+data in
         * row 3 col 3 next to the breakpoints. */
        display: contents;
    }
    .debugger-bps {
        grid-row: 3;
        grid-column: 1;
        overflow: hidden;
        border-top: 1px solid #333;
        min-height: 0;
        display: flex;
    }
    .debugger-bps > :global(*) {
        flex: 1;
        min-height: 0;
    }
    .debugger-cursor-info {
        grid-row: 2;
        grid-column: 1 / 3;
        border-top: 1px solid #333;
        display: flex;
        align-items: center;
        gap: 16px;
    }
    .dimmed {
        opacity: 0.6;
    }
    .modifier_active {
        color: #ffcc00;
    }
    .toolbar-version {
        margin-right: 6px;
        font-family: monospace;
        font-size: 0.75rem;
        white-space: nowrap;
    }
    .gauge {
        display: flex;
        width: fit-content;
        height: fit-content;
        gap: 4px;
        font-family: monospace;
        white-space: nowrap;
    }
    /* One line: a narrow window hides the least needed, then cuts the file name. */
    #footer .gauge {
        flex-shrink: 0;
    }
    #footer .gauge.file {
        flex-shrink: 1;
        min-width: 0;
    }
    .file-name {
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 6ch;
    }
    @media (max-width: 1280px) {
        .wide-only {
            display: none;
        }
    }
    @media (max-width: 1050px) {
        #footer {
            flex-wrap: wrap;
        }
    }
    .catalog-link {
        padding: 3px 10px;
        border-radius: 6px;
        background: #ffcc00;
        color: black;
        font-family: sans-serif;
        font-size: 0.85rem;
        font-weight: bold;
        text-decoration: none;
        white-space: nowrap;
    }
    .catalog-link:hover {
        background: #ffe066;
    }
    .donate-link {
        all: unset;
        cursor: pointer;
        color: white;
        font-family: monospace;
        text-decoration: underline;
        text-underline-offset: 3px;
    }
    .donate-link:hover {
        color: #ffcc00;
    }
    .color-mode {
        all: unset;
        cursor: pointer;
        font-family: monospace;
        color: inherit;
    }
    .color-mode:hover,
    .computer:hover {
        color: #ffcc00;
    }
    .computer {
        appearance: none;
        padding: 0 1.2em 0 0;
        border: 0;
        outline: none;
        background: none;
        color: inherit;
        font: inherit;
        cursor: pointer;
    }
    /* Over the select's padding, so that a click on it opens the list. */
    .computer-arrow {
        margin-left: calc(-1.2em - 4px);
        pointer-events: none;
    }
    .computer option {
        background: black;
        color: white;
    }
    #catalog-dialog::backdrop,
    #freeze-dialog::backdrop,
    #profile-dialog::backdrop,
    #text-converter-dialog::backdrop,
    #donate-dialog::backdrop,
    #welcome-dialog::backdrop,
    #memory-save-dialog::backdrop,
    #iasm-dialog::backdrop {
        background-color: rgba(0, 0, 0, 0.5);
    }
    #catalog-dialog,
    #freeze-dialog,
    #profile-dialog,
    #text-converter-dialog,
    #donate-dialog,
    #welcome-dialog,
    #memory-save-dialog,
    #iasm-dialog {
        position: fixed;
        top: 50%;
        left: 50%;
        translate: -50% -50%;
        margin: 0;
        background-color: #222;
        color: white;
        padding: 16px;
        border: none;
        outline: none;
        border-radius: 8px;
    }
    #iasm-dialog {
        padding: 0;
        width: 90vw;
        height: 90vh;
        max-width: 90vw;
        max-height: 90vh;
        overflow: hidden;
    }
    .iasm {
        position: relative;
        width: 100%;
        height: 100%;
    }
    .iasm-frame {
        width: 100%;
        height: 100%;
        border: none;
        display: block;
        background: white;
    }
    .iasm-close {
        position: absolute;
        top: 6px;
        right: 6px;
        z-index: 1;
        width: 28px;
        height: 28px;
        border: none;
        border-radius: 4px;
        background: rgba(34, 34, 34, 0.85);
        color: white;
        font-size: 16px;
        line-height: 1;
        cursor: pointer;
    }
    .iasm-close:hover {
        background: #444;
    }
    .mem-save h3 {
        margin: 0 0 12px;
        font-size: 1em;
        font-weight: 600;
    }
    .mem-save .row {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 8px;
        font-family: monospace;
    }
    .mem-save label, .mem-save .label {
        color: #b0b6c0;
    }
    .mem-save .row > .label {
        width: 7ch;
    }
    .mem-save input[type="text"] {
        background: #2c333d;
        color: white;
        border: 1px solid #3a424d;
        border-radius: 4px;
        padding: 4px 6px;
        font-family: monospace;
        width: 6ch;
        text-transform: uppercase;
    }
    .mem-save select {
        background: #2c333d;
        color: white;
        border: 1px solid #3a424d;
        border-radius: 4px;
        padding: 4px 6px;
        font-family: monospace;
    }
    .mem-save .value {
        color: #b0d8ff;
    }
    .mem-save .actions {
        margin-top: 12px;
        text-align: right;
    }
    .mem-save .save {
        background: #4a6dbe;
        color: white;
        border: none;
        border-radius: 4px;
        padding: 6px 14px;
        cursor: pointer;
        font: inherit;
    }
    .mem-save .save:hover { background: #5b7fcf; }
    .mem-save .save:disabled {
        background: #444;
        cursor: not-allowed;
    }
    #hint {
        position: fixed;
        right: 0;
        bottom: 0;
        transition: opacity 0.3s ease;
        font-size: 3em;
        background-color: white;
        color: black;
        white-space: nowrap;
        padding: 8px 10px;
        border-radius: 4px;
        z-index: 1000;
        pointer-events: none;
    }
    main {
        width: 100vw;
        height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: start;
        justify-content: center;
        overflow: hidden;
        background-color: #000000;
        color: #ffffff;
    }
    .tape_active {
        color: white;
        background-color: green;
    }
    #drop-overlay {
        position: fixed;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: rgba(0, 0, 0, 0.6);
        color: white;
        font-family: monospace;
        font-size: 2em;
        border: 4px dashed #ffcc00;
        z-index: 3000;
        pointer-events: none;
    }
</style>
