// The monitor ROMs and character generators of the computers besides the RK, from
// 86rk.ru; Emu80 has the same bytes. The Mikrosha's are in static/computers/, as
// the site serves them. The Apogey's aren't published and aren't in the repository:
// `just apogey-rom` (this file) downloads them to tools/apogey/rom/, from where only
// the dev server and the tests take them.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { ComputerId } from "../src/lib/core/rk86_computers.js";

const DIRS: Partial<Record<ComputerId, string>> = {
  mikrosha: join(import.meta.dir, "../static/computers/mikrosha"),
  apogey: join(import.meta.dir, "apogey/rom"),
};

const SITE = "https://86rk.ru/emulator/files/apogey/";
const APOGEY: Record<string, string> = {
  "monitor.rom":
    "4b5c8507ff16f7712e28e0f635fd783f2a8ba7c912f82d86223a90f3656a2395",
  "font.rom":
    "a71d0166f73952675db15088545276cf39805cab34f9c94f28de50931f8ed99f",
};

export function hasComputerRom(id: ComputerId): boolean {
  const dir = DIRS[id];
  return (
    dir !== undefined &&
    ["monitor.rom", "font.rom"].every((name) => existsSync(join(dir, name)))
  );
}

export function computerRom(id: ComputerId): {
  monitor: Uint8Array;
  font: Uint8Array;
} {
  if (!hasComputerRom(id))
    throw new Error(`no ROM of ${id}: run \`just apogey-rom\``);
  const read = (name: string) =>
    new Uint8Array(readFileSync(join(DIRS[id]!, name)));
  return { monitor: read("monitor.rom"), font: read("font.rom") };
}

if (import.meta.main) {
  const dir = DIRS.apogey!;
  mkdirSync(dir, { recursive: true });
  for (const [name, expected] of Object.entries(APOGEY)) {
    const response = await fetch(SITE + name);
    if (!response.ok)
      throw new Error(`${SITE}${name}: HTTP ${response.status}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    const found = new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
    if (found !== expected)
      throw new Error(
        `${name}: unexpected contents (${bytes.length} bytes, sha256 ${found})`,
      );
    writeFileSync(join(dir, name), bytes);
    console.log(`${join(dir, name)}: ${bytes.length} bytes`);
  }
}
