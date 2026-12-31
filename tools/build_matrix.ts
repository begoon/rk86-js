// Builds static/files/matrix.rk from static/asm/examples/matrix.asm:
//
//   bun tools/build_matrix.ts
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { asm_to_rk } from "../src/lib/terminal/asm_rk.ts";

const STATIC = join(import.meta.dir, "..", "static");

const { rk } = asm_to_rk(readFileSync(join(STATIC, "asm/examples/matrix.asm"), "utf-8"));
writeFileSync(join(STATIC, "files/matrix.rk"), rk);
console.log(`matrix.rk: ${rk.length} bytes`);
