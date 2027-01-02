// The monitor ROMs and character generators of the computers besides the RK, as the
// site serves them. They are from 86rk.ru; Emu80 has the same bytes.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ComputerId } from "../src/lib/core/rk86_computers.js";

const COMPUTERS = join(import.meta.dir, "../static/computers");

export function computerRom(id: ComputerId): {
  monitor: Uint8Array;
  font: Uint8Array;
} {
  const read = (name: string) =>
    new Uint8Array(readFileSync(join(COMPUTERS, id, name)));
  return { monitor: read("monitor.rom"), font: read("font.rom") };
}
