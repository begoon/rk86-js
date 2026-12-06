// Single registry of emulator commands. The toolbar, its dropdown menus, the
// status chips and the Cmd/Ctrl+K palette are all rendered from one
// `Command[]` built in `+page.svelte`, so a command added there shows up
// everywhere with the same label, icon and shortcut.

import { icons } from "#lib/icons";

export type CommandGroup = "machine" | "program" | "state" | "tools" | "input" | "help";

export type Command = {
    id: string;
    group: CommandGroup;
    label: string;
    run: () => void;
    icon?: string;
    // Letter pressed after Cmd/Ctrl+K.
    key?: string;
    // Key that works directly in the emulator, without Cmd/Ctrl+K (F10).
    hotkey?: string;
    // Extra search words for the palette (latin aliases and the like).
    keywords?: string;
    // Shown as an icon directly on the toolbar, not only inside its menu.
    quick?: boolean;
    // Shown as a text chip on the right of the toolbar (on/off state).
    chip?: string;
    active?: boolean;
    disabled?: boolean;
    flash?: boolean;
};

export const GROUPS: { id: CommandGroup; label: string; icon: string }[] = [
    { id: "machine", label: "Машина", icon: icons["power-off"] },
    { id: "program", label: "Программа", icon: icons["catalog"] },
    { id: "state", label: "Состояние", icon: icons["snapshot"] },
    { id: "tools", label: "Инструменты", icon: icons["asm"] },
    { id: "input", label: "Ввод", icon: icons["keyboard"] },
    { id: "help", label: "Справка", icon: icons["help"] },
];

export const GROUP_LABELS = Object.fromEntries(GROUPS.map((g) => [g.id, g.label])) as Record<CommandGroup, string>;

export function detectMac(): boolean {
    return typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
}

export function shortcutLabel(key: string, mac: boolean): string {
    return `${mac ? "⌘" : "Ctrl+"}K ${key.toUpperCase()}`;
}

// Shortcut shown next to a command in menus and tooltips.
export function commandShortcut(c: Command, mac: boolean): string {
    if (c.hotkey) return c.hotkey;
    return c.key ? shortcutLabel(c.key, mac) : "";
}
