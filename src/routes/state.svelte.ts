// Reactive bridge between imperative engine code and Svelte components.
// Engine writes here via callbacks, Svelte reads reactively.

import { DEFAULT_COLOR_MODE, type ColorMode } from "#lib/core/rk86_colors";
import type { ComputerId } from "#lib/core/rk86_computers";
import { CLASSIC_PROFILE_NAME } from "#lib/core/rk86_profile";
import type { Breakpoint, StopInfo } from "#lib/core/rk86_debugger";
import type { RK86File } from "#lib/core/rk86_file_parser";
import type { RenderMode } from "#lib/core/rk86_screen";

export const debuggerState = $state({
    breakpoints: [] as Breakpoint[],
    visible: false,
    // Why the machine last stopped under the debugger (status line).
    stop: null as StopInfo | null,
    // Bumped when debugger symbols change (views re-render).
    symbolsVersion: 0,
    // Program whose breakpoint set and symbols are active ("" = none).
    program: "",
});

export const ui = $state({
    selectedFile: undefined as RK86File | undefined,
    tapeActivityActive: false,
    tapeWrittenBytes: 0,
    tapeHighlight: false,
    tapePlaying: false,
    tapePlayedBytes: 0,
    tapePlayLength: 0,
    rusLat: false,
    videoMemoryBase: 0,
    screenWidth: 0,
    screenHeight: 0,
    screenCharHeight: 10,
    ips: 0,
    tps: 0,
    selectedFileName: "",
    visualizerOpcode: -1,
    modifierSS: false,
    modifierUS: false,
    selectedFileStart: 0,
    selectedFileEnd: 0,
    selectedFileSize: 0,
    selectedFileEntry: 0,
    colorMode: DEFAULT_COLOR_MODE as ColorMode,
    renderMode: "vg75" as RenderMode,
    tvCrop: false,
    profileName: CLASSIC_PROFILE_NAME,
    computerId: "rk86" as ComputerId,
});
