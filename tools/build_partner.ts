// Builds the games ported from the Partner 01.01: static/files/<name>.rk from
// tools/partner/originals/.
//
//   bun tools/build_partner.ts            build all the games
//   bun tools/build_partner.ts --patches  print the patch tables for PATCHES.md
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { rk86_check_sum } from "../src/lib/core/rk86_check_sum.ts";
import { emit_rk86_binary } from "../src/lib/core/rk86_file_emit.ts";
import { GAMES } from "./partner/games.ts";
import { hex, port } from "./partner/port.ts";

const ORIGINALS = join(import.meta.dir, "partner/originals");
const FILES = join(import.meta.dir, "../static/files");

const bytes = (values: number[]): string => values.map((value) => hex(value)).join(" ");

for (const game of GAMES) {
    const { start, end, data, shim, patches } = port(
        readFileSync(join(ORIGINALS, `${game.name}.${game.format}`)),
        game,
    );
    if (process.argv.includes("--patches")) {
        const routine = shim ? `, вместо шрифта платы ${shim.map((at) => hex(at, 4)).join("–")} подпрограммы` : "";
        const sum = hex(rk86_check_sum([...data]), 4);
        console.log(
            `### ${game.name}.rk\n\nАдреса ${hex(start, 4)}–${hex(end, 4)}${routine}, контрольная сумма \`${sum}\`.\n`,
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
