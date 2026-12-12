// Keydown/keyup handler for debugger panes: keys typed there (fields,
// buttons) must not reach the window handler, which would send them to
// the emulator or the code pane. Function keys go through, so the debugger
// hotkeys (F5, F7, F9, F10, F11) work wherever the focus is in the panel —
// otherwise a focused button lets the browser take F11 (full screen).
export function isolateKeys(e: KeyboardEvent): void {
    if (!/^F([1-9]|1[0-2])$/.test(e.key)) e.stopPropagation();
}
