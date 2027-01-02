// The computers the emulator can be. What differs between them besides addresses
// is fixed here; the profiles a user makes only move the addresses of the RK.
// Research and plan: VARIANTS.md.

import { DEFAULT_COLOR_MODE, type ColorMode } from "./rk86_colors.js";
import { MIKROSHA_KEYBOARD, RK86_KEYBOARD, type KeyboardLayout } from "./rk86_keyboard.js";
import { RK86_CLASSIC, type MachineProfile } from "./rk86_profile.js";

export type ComputerId = "rk86" | "mikrosha" | "apogey";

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
    // What the speaker gets: counter 2, switched by port C of the keyboard PPI,
    // or the three counters mixed.
    timer_speaker?: "switched" | "mixed";
    // The second PPI, when it does something here: bit 7 of its port B chooses
    // the character set.
    charset_ppi_base?: number;
    // The INTE line (EI and DI) chooses the character set.
    charset_inte?: boolean;
    // Writes to the VT57 are seen in more addresses than the profile's window.
    dma_window?: number;
    // Half a bit on the tape, when it isn't the RK's (HALF_BIT_TICKS).
    tape_half_bit_ticks?: number;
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
    timer_speaker: "switched",
    charset_ppi_base: 0xc800,
    // Its Monitor writes halves of 1177 to 1301 ticks.
    tape_half_bit_ticks: 1264,
});

export const APOGEY: Computer = Object.freeze({
    id: "apogey",
    name: "Апогей БК-01",
    profile: Object.freeze({
        name: "APOGEY",
        ram_end: 0xebff,
        rom_start: 0xf000,
        boot_address: 0xf800,
        keyboard_ppi_base: 0xed00,
        crtc_base: 0xef00,
        dma_base: 0xf000,
        peripheral_window: 0x100,
    }),
    keyboard: RK86_KEYBOARD,
    color_mode: "color3",
    keyboard_select_port: 0,
    keyboard_data_port: 1,
    timer_base: 0xec00,
    timer_speaker: "mixed",
    charset_inte: true,
    dma_window: 0x1000,
});

export const COMPUTERS: readonly Computer[] = [RK86, MIKROSHA, APOGEY];

// The computer a file was made for, when its name tells: .rkm is the Mikrosha's,
// .rka the Apogey's.
export function computerOfFile(name: string): Computer | undefined {
    if (/\.rkm$/i.test(name)) return MIKROSHA;
    if (/\.rka$/i.test(name)) return APOGEY;
    return undefined;
}

export function computerById(id: string): Computer | undefined {
    return COMPUTERS.find((computer) => computer.id === id);
}
