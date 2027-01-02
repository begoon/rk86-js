import { expect, test } from "bun:test";
import { spawn } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { rk86_check_sum } from "../src/lib/core/rk86_check_sum.js";

// Compares two multi-line JSON strings line-by-line and throws with a readable
// diff if they differ. The snapshot JSON is pretty-printed with one value per
// line, so line indices map directly to the field that changed.
function assertSnapshotsEqual(actual: string, expected: string, label = "line") {
    if (actual === expected) return;
    const a = actual.split("\n");
    const e = expected.split("\n");
    const diffs: string[] = [];
    const maxLen = Math.max(a.length, e.length);
    for (let i = 0; i < maxLen; i++) {
        if (a[i] !== e[i]) {
            diffs.push(`${label}:${i + 1}`);
            diffs.push(`  expected: ${e[i] ?? "<eof>"}`);
            diffs.push(`  actual:   ${a[i] ?? "<eof>"}`);
            if (diffs.length > 60) {
                diffs.push("... (diff truncated)");
                break;
            }
        }
    }
    throw new Error(`snapshot mismatch:\n${diffs.join("\n")}`);
}

const TERMINAL = join(import.meta.dir, "../src/lib/terminal/rk86_terminal.ts");

function runTerminal(args: string[], timeoutMs: number, cwd?: string): Promise<{ code: number | null; elapsedMs: number }> {
    return new Promise((resolve, reject) => {
        const start = Date.now();
        const child = spawn("bun", [TERMINAL, ...args], { stdio: ["ignore", "ignore", "pipe"], cwd });
        let stderr = "";
        child.stderr.on("data", (d) => (stderr += d.toString()));
        const killer = setTimeout(() => {
            child.kill("SIGKILL");
            reject(new Error(`timeout after ${timeoutMs}ms, stderr: ${stderr}`));
        }, timeoutMs);
        child.on("exit", (code) => {
            clearTimeout(killer);
            resolve({ code, elapsedMs: Date.now() - start });
        });
        child.on("error", reject);
    });
}

function withTmpDir<T>(fn: (dir: string) => Promise<T>): Promise<T> {
    const dir = mkdtempSync(join(tmpdir(), "rk86-e2e-"));
    return fn(dir).finally(() => rmSync(dir, { recursive: true, force: true }));
}

test("headless + timeout exits after N seconds and dumps screen", async () => {
    await withTmpDir(async (dir) => {
        const screen = join(dir, "screen.txt");
        const { code, elapsedMs } = await runTerminal(["--headless", "--timeout", "2", "--screen", screen], 15000);
        expect(code).toBe(0);
        expect(elapsedMs).toBeGreaterThanOrEqual(1800);
        expect(elapsedMs).toBeLessThan(5000);
        const text = readFileSync(screen, "utf-8");
        const lines = text.split("\r\n");
        expect(lines).toHaveLength(31); // 30 rows + trailing empty after final \r\n
        for (let i = 0; i < 30; i++) expect(lines[i]).toHaveLength(78);
        expect(text).toContain("РАДИО-86РК");
    });
});

test("memory dump writes exact byte range", async () => {
    await withTmpDir(async (dir) => {
        const mem = join(dir, "mem.bin");
        const { code } = await runTerminal(
            ["--headless", "--timeout", "2", "--memory", mem, "--memory-from", "0xF800", "--memory-to", "0xF803"],
            15000,
        );
        expect(code).toBe(0);
        const bytes = readFileSync(mem);
        expect(bytes).toHaveLength(4); // F800..F803 inclusive
        // first byte of monitor ROM is JMP (c3)
        expect(bytes[0]).toBe(0xc3);
    });
});

test("--input injects monitor D command and produces hex dump on screen", async () => {
    await withTmpDir(async (dir) => {
        const screen = join(dir, "screen.txt");
        const { code } = await runTerminal(
            ["--headless", "--timeout", "4", "--input", "KeyD,Digit0,Comma,KeyF,KeyF,Enter", "--screen", screen],
            15000,
        );
        expect(code).toBe(0);
        const text = readFileSync(screen, "utf-8");
        expect(text).toContain("-->D0,FF");
        expect(text).toMatch(/0000 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00/);
        expect(text).toMatch(/00F0 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00/);
    });
});

test("--input + --exit-halt: write HLT at 0000 and run via monitor M/G commands", async () => {
    await withTmpDir(async (dir) => {
        const screen = join(dir, "screen.txt");
        const mem = join(dir, "mem.bin");
        const { code, elapsedMs } = await runTerminal(
            [
                "--headless",
                "--turbo",
                "--exit-halt",
                "--input",
                "KeyM,Enter,Digit7,Digit6,Enter,Period,KeyG,Digit0,Enter",
                "--timeout",
                "12",
                "--screen",
                screen,
                "--memory",
                mem,
                "--memory-from",
                "0x0000",
                "--memory-to",
                "0x0000",
            ],
            20000,
        );
        expect(code).toBe(0);
        // should exit on HLT well before --timeout 12 seconds
        expect(elapsedMs).toBeLessThan(8000);
        const bytes = readFileSync(mem);
        expect(bytes[0]).toBe(0x76); // HLT was actually written
        const text = readFileSync(screen, "utf-8");
        expect(text).toContain("-->M");
        expect(text).toContain("-->G0");
    });
});

function assertSnapshotMatchesGolden(actualPath: string, goldenPath: string) {
    // Re-serialize both sides with JSON.stringify so formatting differences
    // (e.g. a JSON formatter inlining short arrays in the committed golden)
    // can't misalign the line-by-line diff. The diff's line numbers then
    // refer to the canonical form shared by both files.
    const actualObj = JSON.parse(readFileSync(actualPath, "utf-8"));
    const goldenObj = JSON.parse(readFileSync(goldenPath, "utf-8"));
    actualObj.created = goldenObj.created; // drop non-deterministic timestamp
    actualObj.version = goldenObj.version; // version bumps are not a snapshot regression
    const actual = JSON.stringify(actualObj, null, 4);
    const golden = JSON.stringify(goldenObj, null, 4);
    assertSnapshotsEqual(actual, golden, goldenPath);
}

function assertScreenMatchesGolden(actualPath: string, goldenPath: string) {
    assertSnapshotsEqual(readFileSync(actualPath, "utf-8"), readFileSync(goldenPath, "utf-8"), goldenPath);
}

function cmd(keys: string) {
    return keys.split(" ");
}

test("snapshot matches golden after D-dump and G FFFE exit", async () => {
    await withTmpDir(async (dir) => {
        const screen = join(dir, "screen-command-d.txt");
        const snapshot = join(dir, "snapshot-command-d.json");
        const { code } = await runTerminal(
            [
                "--headless",
                "--turbo",
                "--timeout",
                "5",
                "--input",
                [
                    cmd("KeyD KeyF Digit8 Digit0 Digit0 Comma KeyF Digit8 KeyF KeyF Enter"),
                    "*1000",
                    cmd("KeyG KeyF KeyF KeyF KeyE Enter"),
                ]
                    .flat()
                    .join(","),
                "--exit-address",
                "0xfffe",
                "--screen",
                screen,
                "--snapshot",
                snapshot,
            ],
            20000,
        );
        expect(code).toBe(0);
        assertScreenMatchesGolden(screen, "tests/data/screen-command-d.txt");
        assertSnapshotMatchesGolden(snapshot, "tests/data/snapshot-command-d.json");
    });
}, 30000);

test("snapshot matches golden after M-command program entry and halt", async () => {
    await withTmpDir(async (dir) => {
        const screen = join(dir, "screen-command-m.txt");
        const snapshot = join(dir, "snapshot-command-m.json");
        const { code } = await runTerminal(
            [
                "--headless",
                "--turbo",
                "--timeout",
                "30",
                "--input",
                [
                    cmd("KeyM Enter"),
                    // lxi h, 0007h ; 21 07 00
                    cmd("Digit2 Digit1 Enter"), // 0000: 21 - lxi
                    cmd("Digit0 Digit7 Enter"), // 0001: 07 - addr low
                    cmd("Digit0 Digit0 Enter"), // 0002: 00 - addr high
                    // call 0f818h ; CD 18 F8
                    cmd("KeyC KeyD Enter"), // 0003: CD - call
                    cmd("Digit1 Digit8 Enter"), // 0004: 18 - addr low
                    cmd("KeyF Digit8 Enter"), // 0005: F8 - addr high
                    // hlt ; 76
                    cmd("Digit7 Digit6 Enter"), // 0006: 76 - HLT
                    // db: 24h, 0 ; 36h '$', 00h
                    cmd("Digit2 Digit4 Enter"), // 0007: '2', '4' -> '$'
                    cmd("Digit0 Digit0 Enter"), // 0008: 00
                    cmd("Period"), // .
                    cmd("KeyG Enter"), // G
                ]
                    .flat()
                    .join(","),
                "--exit-halt",
                "--screen",
                screen,
                "--snapshot",
                snapshot,
            ],
            60000,
        );
        expect(code).toBe(0);
        assertScreenMatchesGolden(screen, "tests/data/screen-command-m.txt");
        assertSnapshotMatchesGolden(snapshot, "tests/data/snapshot-command-m.json");
    });
}, 60000);

test("--tape: the monitor's I command loads a program, G runs it", async () => {
    await withTmpDir(async (dir) => {
        const tape = join(dir, "prog.rk");
        const mem = join(dir, "mem.bin");
        // 0100: mvi a, 5Ah; sta 0200h; hlt. Then the sync byte and the sum.
        const code = [0x3e, 0x5a, 0x32, 0x00, 0x02, 0x76];
        const sum = rk86_check_sum(code);
        writeFileSync(tape, new Uint8Array([0x01, 0x00, 0x01, 0x05, ...code, 0, 0, 0xe6, sum >> 8, sum & 0xff]));
        const args = ["--headless", "--turbo", "--exit-halt", "--timeout", "12", "--tape", tape];
        const input = "KeyI,Enter,*5000,KeyG,Digit1,Digit0,Digit0,Enter";
        const dump = ["--memory", mem, "--memory-from", "0x0200", "--memory-to", "0x0200"];
        const result = await runTerminal([...args, "--input", input, ...dump], 20000);
        expect(result.code).toBe(0);
        expect(result.elapsedMs).toBeLessThan(8000);
        expect(readFileSync(mem)[0]).toBe(0x5a);
    });
});

test("--tape refuses a missing name and a WAV file", async () => {
    await withTmpDir(async (dir) => {
        const wav = join(dir, "tape.wav");
        writeFileSync(wav, "RIFF1234WAVE");
        const results = await Promise.all([
            runTerminal(["--headless", "--timeout", "1", "--tape"], 10000),
            runTerminal(["--headless", "--timeout", "1", "--tape", wav], 10000),
        ]);
        expect(results.map((result) => result.code)).toEqual([1, 1]);
    });
});

test("tape output goes to new rk86-tape-N.bin files, which --tape loads back", async () => {
    await withTmpDir(async (dir) => {
        writeFileSync(join(dir, "rk86-tape-0.bin"), "mine");
        // The first 16 bytes of the monitor ROM, recorded twice.
        const save = "KeyO,KeyF,Digit8,Digit0,Digit0,Comma,KeyF,Digit8,Digit0,KeyF,Enter,*6000";
        const halt = "KeyM,Enter,Digit7,Digit6,Enter,Period,KeyG,Digit0,Enter";
        const base = ["--headless", "--turbo", "--timeout", "12"];
        const first = await runTerminal([...base, "--exit-halt", "--input", `${save},${save},${halt}`], 20000, dir);
        expect(first.code).toBe(0);
        expect(readdirSync(dir).sort()).toEqual(["rk86-tape-0.bin", "rk86-tape-1.bin", "rk86-tape-2.bin"]);
        expect(readFileSync(join(dir, "rk86-tape-0.bin"), "utf-8")).toBe("mine");
        const [one, two] = [1, 2].map((i) => readFileSync(join(dir, `rk86-tape-${i}.bin`)));
        expect(one.equals(two)).toBe(true);
        expect([...one.subarray(0, 5)]).toEqual([0xe6, 0xf8, 0x00, 0xf8, 0x0f]);

        // The ROM can't be written, so I loads the block with the offset
        // 1000h: F800h + 1000h = 0800h.
        const input = "KeyI,Digit1,Digit0,Digit0,Digit0,Enter,*6000," + halt;
        const dump = ["--memory", "mem.bin", "--memory-from", "0x0800", "--memory-to", "0x080F"];
        const second = await runTerminal([...base, "--exit-halt", "--tape", "rk86-tape-1.bin", "--input", input, ...dump], 20000, dir);
        expect(second.code).toBe(0);
        expect(readFileSync(join(dir, "mem.bin")).equals(one.subarray(5, 21))).toBe(true);
    });
}, 45000);

const PROGRAMS = join(import.meta.dir, "../static/files");

for (const [machine, prompt] of [
    ["mikrosha", "- МИКРОША -"],
    ["apogey", "АПОГЕЙ БК-01"],
]) {
    test.concurrent(`--machine ${machine} starts its monitor`, async () => {
        await withTmpDir(async (dir) => {
            const screen = join(dir, "screen.txt");
            const { code } = await runTerminal(
                ["--headless", "--timeout", "2", "--machine", machine, "--screen", screen],
                15000,
            );
            expect(code).toBe(0);
            expect(readFileSync(screen, "utf-8")).toContain(prompt);
        });
    });
}

test.concurrent("a .rka file starts on the Apogey, and its snapshot keeps the computer", async () => {
    await withTmpDir(async (dir) => {
        const screen = join(dir, "screen.txt");
        const snapshot = join(dir, "snapshot.json");
        const args = ["--headless", "--turbo", "--timeout", "2", "--screen", screen, "--snapshot", snapshot];
        expect((await runTerminal([...args, join(PROGRAMS, "kolobok.rka")], 15000)).code).toBe(0);
        expect(readFileSync(screen, "utf-8")).toContain("ЦЕЛЬ ИГРЫ - ДОЙТИ ДО ПРИЗОВОЙ ИГРЫ");
        expect(JSON.parse(readFileSync(snapshot, "utf-8")).computer).toBe("apogey");

        const again = join(dir, "again.json");
        const restored = ["--headless", "--timeout", "1", "--snapshot", again, "--screen", screen, snapshot];
        expect((await runTerminal(restored, 15000)).code).toBe(0);
        expect(readFileSync(screen, "utf-8")).toContain("ЦЕЛЬ ИГРЫ - ДОЙТИ ДО ПРИЗОВОЙ ИГРЫ");
        expect(JSON.parse(readFileSync(again, "utf-8")).computer).toBe("apogey");
    });
});

test.concurrent("--machine refuses an unknown computer", async () => {
    expect((await runTerminal(["--headless", "--machine", "zx"], 15000)).code).toBe(1);
});
