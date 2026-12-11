// Dev-server-only page /check for reviewing the screenshot test goldens
// (tests/screens/<program>/<t>s.png) by eye: one row per program with a
// checkbox, a run link, every shot side by side and a comment. The ticks
// and comments live in the browser's localStorage; "report" posts them as
// JSON to /check/report, which writes tests/screens-check.json for Claude
// to read. Registered with `apply: "serve"`, so the build never sees it.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { Connect, Plugin } from "vite";

// The dev server runs from the repository root (vite.config.ts is bundled
// into a temporary file, so import.meta paths would point elsewhere).
const ROOT = process.cwd();
const GOLDEN = join(ROOT, "tests/screens");
const FILES = join(ROOT, "static/files");
const SCENARIOS = join(ROOT, "tools/screens/scenarios.json");
export const CHECK_REPORT = join(ROOT, "tests/screens-check.json");

interface Program {
    name: string;
    runnable: boolean;
    shots: { seconds: number; file: string }[];
    input: string;
    changed: boolean;
}

// Programs whose goldens differ from the last commit (uncommitted changes,
// new or removed shots), by git; empty when git isn't available.
function changedPrograms(): Set<string> {
    try {
        const status = execFileSync("git", ["status", "--porcelain", "--untracked-files=all", "--", "tests/screens"], {
            cwd: ROOT,
            encoding: "utf-8",
        });
        const names = status
            .split("\n")
            .map((line) => line.slice(3).match(/^tests\/screens\/([^/]+)\//)?.[1])
            .filter((name): name is string => !!name);
        return new Set(names);
    } catch {
        return new Set();
    }
}

function programs(): Program[] {
    const scenarios = JSON.parse(readFileSync(SCENARIOS, "utf-8")).programs as Record<string, { input?: string }>;
    const changed = changedPrograms();
    return readdirSync(GOLDEN, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => {
            const shots = readdirSync(join(GOLDEN, entry.name))
                .filter((file) => file.endsWith("s.png"))
                .map((file) => ({ seconds: Number(file.slice(0, -5)), file }))
                .sort((a, b) => a.seconds - b.seconds);
            return {
                name: entry.name,
                runnable: existsSync(join(FILES, entry.name)),
                shots,
                input: scenarios[entry.name]?.input ?? "",
                changed: changed.has(entry.name),
            };
        })
        .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}

function page(): string {
    const list = programs();
    return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Проверка снимков</title>
<style>
    body { margin: 0; font: 14px/1.4 system-ui, sans-serif; background: #fff; color: #111; }
    header { position: sticky; top: 0; z-index: 1; display: flex; gap: 16px; align-items: center;
        padding: 10px 16px; background: #f3f3f3; border-bottom: 1px solid #ccc; }
    header button { font: inherit; padding: 4px 14px; cursor: pointer; }
    #status { color: #555; }
    main { padding: 8px 16px 40px; }
    .program { border-bottom: 1px solid #e3e3e3; padding: 6px 0; }
    .program summary { display: flex; gap: 8px; align-items: center; cursor: pointer; }
    .program summary input { width: 18px; height: 18px; margin: 0; }
    .program.checked summary .name { color: #888; }
    .badge { font-size: 12px; padding: 0 6px; border-radius: 8px; background: #fde68a; color: #713f12; }
    body.hide-checked .program.checked { display: none; }
    header label { display: flex; gap: 6px; align-items: center; cursor: pointer; }
    .shots { display: flex; gap: 12px; overflow-x: auto; padding: 8px 0; }
    .shot { flex: none; text-align: center; color: #555; font-size: 12px; }
    .shot img { display: block; height: 150px; width: auto; border-radius: 4px; background: #000; }
    .input { color: #555; font-family: ui-monospace, monospace; font-size: 12px; word-break: break-all; }
    textarea { width: 100%; max-width: 900px; min-height: 3em; font: inherit; box-sizing: border-box; }
</style>
</head>
<body>
<header>
    <span id="counts"></span>
    <label><input type="checkbox" id="hide-checked"> скрыть отмеченные</label>
    <button type="button" id="report">report</button>
    <span id="status"></span>
</header>
<main id="list"></main>
<script>
const PROGRAMS = ${JSON.stringify(list).replace(/</g, "\\u003c")};
const STORAGE_KEY = "rk86:check";

function load() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
        return {};
    }
}
const state = load();
function save() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
}
function entry(name) {
    return (state[name] ??= { checked: false, comment: "" });
}

// "Hide ticked": a class on <body>, remembered in its own key.
const HIDE_KEY = "rk86:check:hide-checked";
const hideCheckedElement = document.getElementById("hide-checked");
function readHide() {
    try {
        return localStorage.getItem(HIDE_KEY) === "1";
    } catch {
        return false;
    }
}
hideCheckedElement.checked = readHide();
document.body.classList.toggle("hide-checked", hideCheckedElement.checked);
hideCheckedElement.addEventListener("change", () => {
    document.body.classList.toggle("hide-checked", hideCheckedElement.checked);
    try {
        localStorage.setItem(HIDE_KEY, hideCheckedElement.checked ? "1" : "0");
    } catch {}
});

const countsElement = document.getElementById("counts");
function updateCounts() {
    const checked = PROGRAMS.filter((program) => state[program.name]?.checked).length;
    // A program with a comment is a problem to look at.
    const problems = PROGRAMS.filter((program) => (state[program.name]?.comment ?? "").trim()).length;
    countsElement.textContent =
        "Всего: " + PROGRAMS.length + ", отмечено: " + checked + ", проблемы: " + problems;
}

// Unticked first, alphabetical within each group. The order is fixed when
// the page loads, so a tick doesn't make the list jump.
const ordered = [...PROGRAMS].sort(
    (a, b) => Number(!!state[a.name]?.checked) - Number(!!state[b.name]?.checked),
);

const listElement = document.getElementById("list");
for (const program of ordered) {
    const item = entry(program.name);
    const details = document.createElement("details");
    details.className = "program";
    details.open = !item.checked;
    details.classList.toggle("checked", item.checked);

    const summary = document.createElement("summary");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.checked;
    checkbox.addEventListener("click", (event) => event.stopPropagation());
    checkbox.addEventListener("change", () => {
        item.checked = checkbox.checked;
        details.classList.toggle("checked", item.checked);
        save();
        updateCounts();
    });
    summary.append(checkbox);
    const nameElement = document.createElement(program.runnable ? "a" : "span");
    nameElement.className = "name";
    nameElement.textContent = program.name;
    if (program.runnable) {
        nameElement.href = "/?run=" + encodeURIComponent(program.name);
        nameElement.target = "_blank";
        nameElement.rel = "noopener";
        nameElement.addEventListener("click", (event) => event.stopPropagation());
    }
    summary.append(nameElement);
    if (program.changed) {
        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = "изменено";
        badge.title = "Снимки отличаются от последнего коммита";
        summary.append(badge);
    }
    details.append(summary);

    const shots = document.createElement("div");
    shots.className = "shots";
    for (const shot of program.shots) {
        const url = "/check/shot/" + encodeURIComponent(program.name) + "/" + encodeURIComponent(shot.file);
        const figure = document.createElement("a");
        figure.className = "shot";
        figure.href = url;
        figure.target = "_blank";
        const image = document.createElement("img");
        image.src = url;
        image.loading = "lazy";
        image.alt = program.name + ", " + shot.seconds + " с";
        figure.append(image, shot.seconds + " с");
        shots.append(figure);
    }
    details.append(shots);

    if (program.input) {
        const input = document.createElement("div");
        input.className = "input";
        input.textContent = "ввод: " + program.input;
        details.append(input);
    }

    const comment = document.createElement("textarea");
    comment.placeholder = "Комментарий";
    comment.value = item.comment;
    comment.addEventListener("input", () => {
        item.comment = comment.value;
        save();
        updateCounts();
    });
    details.append(comment);
    listElement.append(details);
}
updateCounts();

const statusElement = document.getElementById("status");
document.getElementById("report").addEventListener("click", async () => {
    const report = {
        created: new Date().toISOString(),
        total: PROGRAMS.length,
        checked: PROGRAMS.filter((program) => state[program.name]?.checked).length,
        programs: PROGRAMS.map((program) => ({
            name: program.name,
            checked: !!state[program.name]?.checked,
            comment: state[program.name]?.comment ?? "",
            shots: program.shots.map((shot) => shot.seconds),
            input: program.input,
            changed: program.changed,
        })),
    };
    const json = JSON.stringify(report, null, 4);
    try {
        const response = await fetch("/check/report", { method: "POST", body: json });
        if (!response.ok) throw new Error(response.statusText);
        statusElement.textContent = "Сохранено: " + (await response.text());
    } catch (error) {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
        link.download = "screens-check.json";
        link.click();
        statusElement.textContent = "Не удалось сохранить на сервере (" + error + "), файл скачан";
    }
});
</script>
</body>
</html>
`;
}

export const checkPage: Plugin = {
    name: "check-page",
    apply: "serve",
    configureServer(server) {
        const handler: Connect.NextHandleFunction = (req, res, next) => {
            const url = new URL(req.url ?? "/", "http://localhost");
            if (url.pathname === "/check" || url.pathname === "/check/") {
                res.setHeader("Content-Type", "text/html; charset=utf-8");
                res.end(page());
                return;
            }
            const shot = url.pathname.match(/^\/check\/shot\/([^/]+)\/([^/]+\.png)$/);
            if (shot) {
                const name = decodeURIComponent(shot[1]);
                const file = decodeURIComponent(shot[2]);
                const path = join(GOLDEN, name, file);
                if (name.includes("..") || file.includes("..") || !existsSync(path)) {
                    res.statusCode = 404;
                    res.end();
                    return;
                }
                res.setHeader("Content-Type", "image/png");
                res.setHeader("Cache-Control", "no-store");
                res.end(readFileSync(path));
                return;
            }
            if (url.pathname === "/check/report" && req.method === "POST") {
                let body = "";
                req.setEncoding("utf-8");
                req.on("data", (chunk: string) => (body += chunk));
                req.on("end", () => {
                    try {
                        JSON.parse(body);
                        mkdirSync(dirname(CHECK_REPORT), { recursive: true });
                        writeFileSync(CHECK_REPORT, body + "\n");
                        res.end(CHECK_REPORT.slice(ROOT.length + 1));
                    } catch (error) {
                        res.statusCode = 400;
                        res.end(String(error));
                    }
                });
                return;
            }
            next();
        };
        server.middlewares.use(handler);
    },
};
