// Generates src/lib/catalog_data.ts and src/lib/tape_catalog.ts from static/files + static/catalog
// Source of truth: static/files — every file must have a corresponding static/catalog/<name>/info.md

import { existsSync, readdirSync, readFileSync } from "fs";
import { join } from "path";
import { GAMES as APOGEY_GAMES } from "./apogey/games.ts";
import { computerOfFile } from "../src/lib/core/rk86_computers.ts";
import { program_year } from "./catalog_year.ts";
import { GAMES as MIKROSHA_GAMES } from "./mikrosha/games.ts";
import { GAMES as PARTNER_GAMES } from "./partner/games.ts";

const root = join(import.meta.dir, "..");
const filesDir = join(root, "static/files");
const catalogDir = join(root, "static/catalog");
const outCatalogData = join(root, "src/lib/catalog_data.ts");
const outTapeCatalog = join(root, "src/lib/tape_catalog.ts");
const outCategories = join(root, "src/lib/catalog_categories.ts");

const fileNames = readdirSync(filesDir).sort();
const errors: string[] = [];

interface Origin {
    computer: string;
    /** When and by whom it was adapted for the Radio-86RK. */
    year?: number;
    by?: string;
}

interface CatalogEntry {
    name: string;
    title: string;
    description: string;
    screenshots: string[];
    start: number;
    end: number;
    size: number;
    entry: number;
    checkSum: number;
    leadingE6: boolean;
    category: string;
    /** Year of the program: tools/catalog_years.txt or its description. */
    year?: number;
    /** The computer it was written for, when that isn't the Radio-86RK. */
    origin?: Origin;
    /** The computer the file runs on, when that isn't the Radio-86RK. */
    computer?: string;
    /** The same game for other computers: the port of an original, the original of a port. */
    versions?: string[];
}

function rk86_check_sum(v: Uint8Array): number {
    let sum = 0;
    let j = 0;
    while (j < v.length - 1) {
        const c = v[j];
        sum = (sum + c + (c << 8)) & 0xffff;
        j += 1;
    }
    const sum_h = sum & 0xff00;
    const sum_l = sum & 0xff;
    sum = sum_h | ((sum_l + v[j]) & 0xff);
    return sum;
}

const skip_check_sum = new Set(["I8080TST.GAM", "OilsWell.rkr"]);

function extract_metadata(name: string, image: Uint8Array) {
    if (name.endsWith(".json")) {
        // Emulator snapshot (info/SNAPSHOT.md) — metadata comes from the
        // JSON itself, the entry point is the restored PC.
        const json = JSON.parse(new TextDecoder().decode(image));
        const start = parseInt(json.start) || 0;
        const end = parseInt(json.end) || 0xffff;
        return {
            start,
            end,
            size: end - start + 1,
            entry: parseInt(json.cpu?.pc) || 0,
            checkSum: rk86_check_sum(image),
            leadingE6: false,
        };
    }

    if (name.endsWith(".bin")) {
        let start = 0;
        let entry = 0;
        if (name.startsWith("mon_")) {
            start = 0x10000 - image.length;
            entry = 0xf800;
        }
        return {
            start,
            end: start + image.length - 1,
            size: image.length,
            entry,
            checkSum: rk86_check_sum(image),
            leadingE6: false,
        };
    }

    const w = (i: number) => ((image[i] & 0xff) << 8) | (image[i + 1] & 0xff);
    let i = 0;
    const leadingE6 = image[i] === 0xe6;
    if (leadingE6) i += 1;
    const start = w(i);
    const end = w(i + 2);
    const size = end - start + 1;
    i += 4;

    const realCheckSum = rk86_check_sum(image.slice(i, i + size));
    i += size;

    while (i < image.length && image[i] !== 0xe6) i += 1;
    const trailerCheckSum = i + 2 < image.length ? w(i + 1) : realCheckSum;

    if (trailerCheckSum !== realCheckSum && !skip_check_sum.has(name)) {
        errors.push(
            `${name}: trailer checksum 0x${trailerCheckSum.toString(16).padStart(4, "0").toUpperCase()} != computed 0x${realCheckSum.toString(16).padStart(4, "0").toUpperCase()}`,
        );
    }

    let entry = start;
    if (name === "PVO.GAM") entry = 0x3400;
    if (name === "RAMDOS.PKI") entry = 0x3600;
    if (name === "DSSM-CPM.RKR" || name === "football.rka") entry = 0x0100;

    return { start, end, size, entry, checkSum: realCheckSum, leadingE6 };
}

// Categories from tools/catalog_categories.txt: a listed file takes the
// category of its line, an unlisted one whose title starts with "Игра" or
// "Игры" is a game, anything else fails the build.
const GAMES = "Игры";
const categoryLines = readFileSync(join(import.meta.dir, "catalog_categories.txt"), "utf-8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
const categoryNames: string[] = [];
const categoryOf = new Map<string, string>();
for (const line of categoryLines) {
    const colon = line.indexOf(":");
    if (colon < 0) {
        errors.push(`catalog_categories.txt: no "<name>:" in line: ${line}`);
        continue;
    }
    const category = line.slice(0, colon).trim();
    if (categoryNames.includes(category)) errors.push(`catalog_categories.txt: category ${category} is listed twice`);
    else categoryNames.push(category);
    for (const name of line
        .slice(colon + 1)
        .trim()
        .split(/\s+/)
        .filter(Boolean)) {
        if (!fileNames.includes(name)) errors.push(`catalog_categories.txt: unknown file ${name}`);
        else if (categoryOf.has(name)) errors.push(`catalog_categories.txt: ${name} is in two categories`);
        else categoryOf.set(name, category);
    }
}
if (!categoryNames.includes(GAMES)) categoryNames.unshift(GAMES);

// Where the programs came from: the lists of ported games, then
// tools/catalog_origins.txt, which wins.
const originOf = new Map<string, Origin>();
for (const [computer, games] of [
    ["Микроша", MIKROSHA_GAMES],
    ["Апогей БК-01", APOGEY_GAMES],
    ["Партнёр 01.01", PARTNER_GAMES],
] as const) {
    for (const game of games) originOf.set(`${game.name}.rk`, { computer, year: 2027, by: "А. Дёмин" });
}
const originLines = readFileSync(join(import.meta.dir, "catalog_origins.txt"), "utf-8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
const listedOrigins = new Set<string>();
for (const line of originLines) {
    const colon = line.indexOf(":");
    const [computer, year, by] = line
        .slice(0, Math.max(colon, 0))
        .split("|")
        .map((field) => field.trim());
    if (!computer || (year && !/^\d{4}$/.test(year))) {
        errors.push(`catalog_origins.txt: wrong line: ${line}`);
        continue;
    }
    const origin = { computer, ...(year && { year: Number(year) }), ...(by && { by }) };
    for (const name of line
        .slice(colon + 1)
        .trim()
        .split(/\s+/)) {
        if (!fileNames.includes(name)) errors.push(`catalog_origins.txt: unknown file ${name}`);
        else if (listedOrigins.has(name)) errors.push(`catalog_origins.txt: ${name} is listed twice`);
        listedOrigins.add(name);
        originOf.set(name, origin);
    }
}

// Years from tools/catalog_years.txt, which win over the descriptions.
const yearOf = new Map<string, number>();
for (const line of readFileSync(join(import.meta.dir, "catalog_years.txt"), "utf-8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))) {
    // The source may hold anything but a colon.
    const match = line.match(/^(\d{4}) \| [^:]+: (.+)$/);
    if (!match) {
        errors.push(`catalog_years.txt: wrong line: ${line}`);
        continue;
    }
    for (const name of match[2].trim().split(/\s+/)) {
        if (!fileNames.includes(name)) errors.push(`catalog_years.txt: unknown file ${name}`);
        else if (yearOf.has(name)) errors.push(`catalog_years.txt: ${name} is listed twice`);
        else yearOf.set(name, Number(match[1]));
    }
}

// The same program for different computers: tools/catalog_versions.txt.
const familyOf = new Map<string, string[]>();
for (const line of readFileSync(join(import.meta.dir, "catalog_versions.txt"), "utf-8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))) {
    const family = line.split(/\s+/);
    for (const name of family) {
        if (!fileNames.includes(name)) errors.push(`catalog_versions.txt: unknown file ${name}`);
        else if (familyOf.has(name)) errors.push(`catalog_versions.txt: ${name} is listed twice`);
        else familyOf.set(name, family);
    }
}

// An original and its port have the same name: kolobok.rka and kolobok.rk.
const versionsOf = (name: string): string[] => {
    const listed = familyOf.get(name);
    if (listed) return listed.filter((file) => file !== name);
    const base = name.replace(/\.[^.]+$/, "");
    const family = [`${base}.rk`, `${base}.rka`, `${base}.rkm`];
    if (!family.includes(name) || !family.some((file) => fileNames.includes(file) && computerOfFile(file))) return [];
    return family.filter((file) => file !== name && fileNames.includes(file));
};

const entries: CatalogEntry[] = [];

for (const name of fileNames) {
    const dir = join(catalogDir, name);
    if (!existsSync(dir)) {
        errors.push(`missing catalog entry: static/catalog/${name}/`);
        continue;
    }

    const infoPath = join(dir, "info.md");
    if (!existsSync(infoPath)) {
        errors.push(`missing info.md: static/catalog/${name}/info.md`);
        continue;
    }

    const lines = readFileSync(infoPath, "utf-8").split("\n");
    const title = lines[0]?.trim() || name;
    const description = lines.slice(1).join("\n").trim();

    const files = readdirSync(dir);
    const screenshots = files.filter((f) => f.endsWith(".png")).sort();

    const image = new Uint8Array(readFileSync(join(filesDir, name)));
    const meta = extract_metadata(name, image);

    const category = categoryOf.get(name) ?? (/^Игр[аы]\s/.test(title) ? GAMES : undefined);
    if (!category) {
        errors.push(`${name}: no category — add it to tools/catalog_categories.txt`);
        continue;
    }

    // A file for another computer has the year listed for the RK's.
    const port = computerOfFile(name) && versionsOf(name).find((file) => !computerOfFile(file));
    const year = yearOf.get(name) ?? (port && yearOf.get(port)) ?? program_year(description);
    const origin = originOf.get(name);
    const computer = computerOfFile(name)?.name;
    const versions = versionsOf(name);
    entries.push({
        name,
        title,
        description,
        screenshots,
        ...meta,
        category,
        ...(year && { year }),
        ...(origin && { origin }),
        ...(computer && { computer }),
        ...(versions.length > 0 && { versions }),
    });
}

// Related programs sit together: a group from tools/catalog_groups.txt takes
// the place of its first file in the alphabetical order.
const groupLines = readFileSync(join(import.meta.dir, "catalog_groups.txt"), "utf-8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
const groupOf = new Map<string, { leader: string; index: number }>();
for (const line of groupLines) {
    const names = line.split(/\s+/);
    names.forEach((name, index) => {
        if (!fileNames.includes(name)) errors.push(`catalog_groups.txt: unknown file ${name}`);
        else if (groupOf.has(name)) errors.push(`catalog_groups.txt: ${name} is in two groups`);
        else groupOf.set(name, { leader: names[0], index });
    });
}
// A file for another computer follows the one for the RK.
const sortKey = (name: string): { leader: string; index: number } => {
    const port = computerOfFile(name) && versionsOf(name).find((file) => !computerOfFile(file));
    if (port) return { ...sortKey(port), index: sortKey(port).index + 0.5 };
    return groupOf.get(name) ?? { leader: name, index: 0 };
};
const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
entries.sort((a, b) => {
    const ka = sortKey(a.name);
    const kb = sortKey(b.name);
    return compare(ka.leader, kb.leader) || ka.index - kb.index;
});

if (errors.length > 0) {
    console.error("catalog build errors:");
    errors.forEach((e) => console.error(`  - ${e}`));
    process.exit(1);
}

// Generate catalog_data.ts
await Bun.write(
    outCatalogData,
    `// auto-generated by build_catalog.ts — do not edit
export interface Origin {
    computer: string;
    /** When and by whom it was adapted for the Radio-86RK. */
    year?: number;
    by?: string;
}

export interface CatalogEntry {
    name: string;
    title: string;
    description: string;
    screenshots: string[];
    start: number;
    end: number;
    size: number;
    entry: number;
    checkSum: number;
    leadingE6: boolean;
    category: string;
    /** Year of the program: tools/catalog_years.txt or its description. */
    year?: number;
    /** The computer it was written for, when that isn't the Radio-86RK. */
    origin?: Origin;
    /** The computer the file runs on, when that isn't the Radio-86RK. */
    computer?: string;
    /** The same game for other computers: the port of an original, the original of a port. */
    versions?: string[];
}

export const catalog: CatalogEntry[] = ${JSON.stringify(entries, null, 4)};
`,
);

// Generate static/catalog.json — the same entries, fetched lazily by the
// emulator page's catalog selector instead of being bundled into it.
await Bun.write(join(root, "static/catalog.json"), JSON.stringify(entries));

// Generate catalog_categories.ts — only the category names, in the order of
// tools/catalog_categories.txt, small enough to import into page code.
await Bun.write(
    outCategories,
    `// auto-generated by build_catalog.ts — do not edit
export const catalogCategories: string[] = ${JSON.stringify(categoryNames, null, 4)};
`,
);

// Generate tape_catalog.ts
await Bun.write(
    outTapeCatalog,
    `// auto-generated by build_catalog.ts — do not edit
export function tape_catalog(): string[] {
    return ${JSON.stringify(fileNames, null, 8)};
}
`,
);

// Generate rk86_version.ts
const now = new Date();
const pad = (n: number) => String(n).padStart(2, "0");
const buildTime = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
await Bun.write(
    join(root, "src/lib/rk86_version.ts"),
    `// auto-generated by build_catalog.ts — do not edit\nexport const version = "${buildTime}";\n`,
);

console.log(`catalog: ${entries.length} entries, ${fileNames.length} files, version: ${buildTime}`);
