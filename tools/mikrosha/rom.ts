// The monitor ROM and the character generator of the Mikrosha, as the site serves
// them. They come from 86rk.ru; Emu80 has the same bytes.

import { readFileSync } from "node:fs";
import { join } from "node:path";

const DIR = join(import.meta.dir, "../../static/computers/mikrosha");

export function mikroshaRom(): { monitor: Uint8Array; font: Uint8Array } {
    const read = (name: string) => new Uint8Array(readFileSync(join(DIR, name)));
    return { monitor: read("monitor.rom"), font: read("font.rom") };
}
