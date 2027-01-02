import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { embeddedComputers } from "../tools/build_embedded_computers.js";

test("the embedded ROMs are those of static/computers (bun tools/build_embedded_computers.ts)", () => {
    const file = join(import.meta.dir, "../src/lib/component/embedded_computers.ts");
    expect(readFileSync(file, "utf-8")).toBe(embeddedComputers());
});
