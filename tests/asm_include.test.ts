import { afterAll, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { parseAsmSource } from "../src/lib/core/rk86_symbols.js";
import { asm_error_text, asm_file_options } from "../src/lib/terminal/asm_files.js";
import { asm_to_rk } from "../src/lib/terminal/asm_rk.js";

const TERMINAL = join(import.meta.dir, "../src/lib/terminal/rk86_terminal.ts");

const dir = mkdtempSync(join(tmpdir(), "rk86-include-"));
afterAll(() => rmSync(dir, { recursive: true }));

mkdirSync(join(dir, "lib"));
const write = (name: string, text: string) => {
    writeFileSync(join(dir, name), text);
    return join(dir, name);
};
const main = write("main.asm", 'org 0\ninclude "lib/code.inc"\n.if Z\nnop\n.endif\nhlt\n');
write("lib/code.inc", "; code\n\ninclude value.inc\nstart: mvi a, VALUE ; load\n");
write("lib/value.inc", "VALUE equ 42h\n");
const bad = write("bad.asm", 'org 0\ninclude "bad.inc"\n');
write("bad.inc", "nop\nmvi a, nope\n");

const run = (...args: string[]) => {
    const r = Bun.spawnSync(["bun", TERMINAL, "--headless", "--turbo", "--timeout", "5", ...args], { cwd: dir });
    return { code: r.exitCode, out: r.stdout.toString(), err: r.stderr.toString() };
};

test("includes are resolved relative to the including file", () => {
    const { rk } = asm_to_rk(readFileSync(main, "utf-8"), asm_file_options(main));
    expect([...rk.slice(4, 6)]).toEqual([0x3e, 0x42]);
});

test("symbols and source lines come from the right file", () => {
    const info = parseAsmSource(readFileSync(main, "utf-8"), asm_file_options(main));
    expect(info.symbols.find((s) => s.name === "START")).toMatchObject({ address: 0, comment: "load" });
    expect([...info.lines]).toEqual([
        [0, "start: mvi a, VALUE ; load"],
        [2, ".if Z"],
        [5, "nop"],
        [6, "hlt"],
    ]);
});

test("errors name the included file and line", () => {
    let error: unknown;
    try {
        asm_to_rk(readFileSync(bad, "utf-8"), asm_file_options(bad));
    } catch (e) {
        error = e;
    }
    expect(asm_error_text(bad, error)).toMatch(/bad\.inc:2: .*nope/);
});

test("the terminal runs a program with includes and breaks on their labels", () => {
    const { code, out } = run("--break", "start", main);
    expect(code).toBe(0);
    expect(out).toContain("MVI");
});

test("the terminal reports a source error without a stack trace", () => {
    const { code, err } = run("bad.asm");
    expect(code).toBe(1);
    expect(err.trim()).toMatch(/^ошибка: bad\.inc:2: [^\n]*nope[^\n]*$/);
});
