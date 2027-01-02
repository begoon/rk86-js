// The computers the emulator can be. What differs between them besides addresses
// is fixed here; the profiles a user makes only move the addresses of the RK.
// Research and plan: VARIANTS.md.

import { DEFAULT_COLOR_MODE, type ColorMode } from "./rk86_colors.js";
import { MIKROSHA_KEYBOARD, RK86_KEYBOARD, type KeyboardLayout } from "./rk86_keyboard.js";
import { RK86_CLASSIC, type MachineProfile } from "./rk86_profile.js";

export type ComputerId = "rk86" | "mikrosha";

export interface Computer {
    id: ComputerId;
    name: string;
    profile: MachineProfile;
    keyboard: KeyboardLayout;
    // Until the user or the program chooses another.
    color_mode: ColorMode;
    // Ports of the keyboard PPI: the program selects lines of the matrix in one
    // and reads the keys of these lines from the other (0 = A, 1 = B).
    keyboard_select_port: 0 | 1;
    keyboard_data_port: 0 | 1;
    // Where the VI53 timer is, if the computer has one. Its speaker is then the
    // timer's, and EI and DI make no sound.
    timer_base?: number;
    // The second PPI, when it does something here: bit 7 of its port B chooses
    // the character set.
    charset_ppi_base?: number;
}

export const RK86: Computer = Object.freeze({
    id: "rk86",
    name: "Радио-86РК",
    profile: RK86_CLASSIC,
    keyboard: RK86_KEYBOARD,
    color_mode: DEFAULT_COLOR_MODE,
    keyboard_select_port: 0,
    keyboard_data_port: 1,
});

export const MIKROSHA: Computer = Object.freeze({
    id: "mikrosha",
    name: "Микроша",
    profile: Object.freeze({
        name: "MIKROSHA",
        ram_end: 0x7fff,
        rom_start: 0xf800,
        boot_address: 0xf800,
        keyboard_ppi_base: 0xc000,
        crtc_base: 0xd000,
        dma_base: 0xf800,
        peripheral_window: 0x800,
    }),
    keyboard: MIKROSHA_KEYBOARD,
    // Colour was an add-on, which a few games (room, columns, wayhell) support.
    color_mode: "mono",
    keyboard_select_port: 1,
    keyboard_data_port: 0,
    timer_base: 0xd800,
    charset_ppi_base: 0xc800,
});

export const COMPUTERS: readonly Computer[] = [RK86, MIKROSHA];

// The computer a file was made for, when its name tells: .rkm is the Mikrosha's.
export function computerOfFile(name: string): Computer | undefined {
    return /\.rkm$/i.test(name) ? MIKROSHA : undefined;
}

export function computerById(id: string): Computer | undefined {
    return COMPUTERS.find((computer) => computer.id === id);
}
