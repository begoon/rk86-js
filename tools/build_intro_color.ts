// Builds the three colour versions of the intro, one per way of wiring
// colour to the VG75, from static/asm/examples/intro-color.asm:
//
//   bun tools/build_intro_color.ts
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { asm_to_rk } from "../src/lib/terminal/asm_rk.ts";

const STATIC = join(import.meta.dir, "..", "static");
const SCHEMES = ["tolkalin", "akimenko", "apogey"];
const SCHEME_LINE = /^scheme(\s+)equ 1$/m;

const source = readFileSync(join(STATIC, "asm/examples/intro-color.asm"), "utf-8");
if (!SCHEME_LINE.test(source)) throw new Error("intro-color.asm: no line «scheme equ 1»");

SCHEMES.forEach((scheme, index) => {
    const { rk } = asm_to_rk(source.replace(SCHEME_LINE, `scheme$1equ ${index + 1}`));
    const name = `intro-${scheme}.rk`;
    writeFileSync(join(STATIC, "files", name), rk);
    console.log(`${name}: ${rk.length} bytes`);
});
