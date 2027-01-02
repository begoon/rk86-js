// Turns a machine just built, which is an RK, into another computer, with its monitor
// and character generator from the bundle. For the terminal and the web component;
// the page fetches the ROMs instead (boot.ts).

import { RK86, type Computer } from "../core/rk86_computers.js";
import { font_image_from_rom, rk86_font_image } from "../core/rk86_font.js";
import type { Machine } from "../core/rk86_machine.js";
import { EMBEDDED_COMPUTERS } from "./embedded_computers.js";

const decode = (base64: string) => Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));

// Keeps the font right when the computer changes, as a snapshot can do.
export function follow_computer_font(machine: Machine): void {
    machine.memory.on_computer_changed = (computer) => {
        machine.font =
            computer === RK86 ? rk86_font_image() : font_image_from_rom(decode(EMBEDDED_COMPUTERS[computer.id].font));
    };
}

// The monitor ends at FFFF. `monitor` replaces the computer's own.
export function install_computer(machine: Machine, computer: Computer, monitor?: ArrayLike<number>): void {
    machine.memory.set_computer(computer);
    const rom = monitor ?? decode(EMBEDDED_COMPUTERS[computer.id].monitor);
    for (let i = 0; i < rom.length; i++) machine.memory.write_raw(0x10000 - rom.length + i, rom[i]);
    machine.runner.reset();
}
