// The monitor ROM and the character generator of the Mikrosha. They aren't in the
// repository: `just mikrosha-rom` (this file) downloads them from 86rk.ru to
// tools/mikrosha/rom/. Emu80 has the same bytes.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = join(import.meta.dir, "rom");
const SITE = "https://86rk.ru/emulator/files/mikrosha/";
const SHA256: Record<string, string> = {
    "monitor.rom": "3f28937d20ece72980d25daaf9ce4d2ece9e82888e236cce666b41c5f53474b1",
    "font.rom": "420e084eaf4bb680bb79ccbedcc6cb36041773add06a98048574c1d73cd2f36a",
};

export const hasMikroshaRom = Object.keys(SHA256).every((name) => existsSync(join(DIR, name)));

export function mikroshaRom(): { monitor: Uint8Array; font: Uint8Array } {
    if (!hasMikroshaRom) throw new Error("no ROM of the Mikrosha: run `just mikrosha-rom`");
    const read = (name: string) => new Uint8Array(readFileSync(join(DIR, name)));
    return { monitor: read("monitor.rom"), font: read("font.rom") };
}

if (import.meta.main) {
    mkdirSync(DIR, { recursive: true });
    for (const [name, expected] of Object.entries(SHA256)) {
        const response = await fetch(SITE + name);
        if (!response.ok) throw new Error(`${SITE}${name}: HTTP ${response.status}`);
        const bytes = new Uint8Array(await response.arrayBuffer());
        const found = new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
        if (found !== expected) throw new Error(`${name}: unexpected contents (${bytes.length} bytes, sha256 ${found})`);
        writeFileSync(join(DIR, name), bytes);
        console.log(`${join(DIR, name)}: ${bytes.length} bytes`);
    }
}
