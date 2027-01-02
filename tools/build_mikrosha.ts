// Builds the games ported from the Mikrosha: static/files/<name>.rk from
// static/files/<name>.rkm, or tools/mikrosha/originals/<name>.rkp for the Partner
// versions.
//
//   bun tools/build_mikrosha.ts            build all the games
//   bun tools/build_mikrosha.ts --patches  print the patch tables for PATCHES.md
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { rk86_check_sum } from "../src/lib/core/rk86_check_sum.ts";
import { emit_rk86_binary } from "../src/lib/core/rk86_file_emit.ts";
import { GAMES } from "./mikrosha/games.ts";
import { hex, port } from "./mikrosha/port.ts";

const PARTNER_ORIGINALS = join(import.meta.dir, "mikrosha/originals");
const FILES = join(import.meta.dir, "../static/files");

const bytes = (values: number[]): string => values.map((value) => hex(value)).join(" ");

for (const game of GAMES) {
    const { start, end, data, shim, patches } = port(
        readFileSync(game.partner ? join(PARTNER_ORIGINALS, `${game.name}.rkp`) : join(FILES, `${game.name}.rkm`)),
        game,
    );
    if (process.argv.includes("--patches")) {
        const routine = shim === undefined ? "не нужны" : `с ${hex(shim, 4)}`;
        const sum = hex(rk86_check_sum([...data]), 4);
        console.log(
            `### ${game.name}.rk\n\nАдреса ${hex(start, 4)}–${hex(end, 4)}, подпрограммы ${routine}, контрольная сумма \`${sum}\`.\n`,
        );
        console.log("| Адрес | Было | Стало | Что |\n|-------|------|-------|-----|");
        for (const { address, was, now, note } of patches) {
            console.log(`| ${hex(address, 4)} | \`${bytes(was)}\` | \`${bytes(now)}\` | ${note} |`);
        }
        console.log();
        continue;
    }
    writeFileSync(join(FILES, `${game.name}.rk`), emit_rk86_binary("rk", start, end, data));
    console.log(`${game.name}.rk: ${hex(start, 4)}-${hex(end, 4)}, ${patches.length} patches`);
}
