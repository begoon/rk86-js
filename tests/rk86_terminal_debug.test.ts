import { expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const TERMINAL = "src/lib/terminal/rk86_terminal.ts";

const PROGRAM = `  org 0
start:  mvi b, 0
loop:   inr b
        mov a, b
        sta counter
        cpi 5
        jnz loop
done:   jmp done
counter: db 0
`;

function run(args: string[]) {
    const dir = mkdtempSync(join(tmpdir(), "rk86-debug-"));
    const asm = join(dir, "count.asm");
    writeFileSync(asm, PROGRAM);
    const trace = join(dir, "trace.txt");
    const result = spawnSync(
        "bun",
        [TERMINAL, "--headless", "--turbo", ...args.map((a) => a.replace("$TRACE", trace)), asm],
        {
            encoding: "utf-8",
            timeout: 30000,
        },
    );
    let traceText = "";
    try {
        traceText = readFileSync(trace, "utf-8");
    } catch {}
    rmSync(dir, { recursive: true, force: true });
    return { ...result, traceText };
}

test("--break on an .asm label stops there and reports registers", () => {
    const r = run(["--break", "done"]);
    expect(r.status).toBe(0);
    expect(r.stdout).toContain("останов: точка останова на 000C (DONE)");
    expect(r.stdout).toMatch(/A=05 .*BC=05.. .*PC=000C/);
    expect(r.stdout).toContain("000C  C3 0C 00  JMP 000C (DONE)");
}, 40000);

test("--watch reports the write and the writing instruction; --trace from a label", () => {
    const r = run(["--watch", "counter", "--trace", "$TRACE", "--trace-from", "start"]);
    expect(r.status).toBe(0);
    expect(r.stdout).toContain("останов: запись 000F ← 01 (было 00) командой на 0004");
    expect(
        r.traceText
            .split("\n")
            .filter(Boolean)
            .map((l) => l.slice(0, 4)),
    ).toEqual(["0000", "0002", "0003", "0004"]);
}, 40000);

test("a bad --break address fails with a message", () => {
    const r = run(["--break", "nosuch"]);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("неизвестное имя nosuch");
}, 40000);
