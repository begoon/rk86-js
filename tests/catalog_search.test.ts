import { expect, test } from "bun:test";
import type { CatalogEntry } from "../src/lib/catalog_data.js";
import { entryText, matchesWords, searchWords } from "../src/lib/catalog_search.js";

const entry = (fields: Partial<CatalogEntry>) => ({ title: "", description: "", ...fields }) as CatalogEntry;
const box = entry({ name: "box.rka", title: "Игра «Бокс»", computer: "Апогей БК-01" });
const port = entry({ name: "boks.rk", title: "Игра «Бокс»", origin: { computer: "Микроша" } });
const finds = (e: CatalogEntry, query: string) => matchesWords(entryText(e), searchWords(query));

test("the words are found in any order, the computer's name among them", () => {
    expect(finds(box, "бокс апогей")).toBe(true);
    expect(finds(box, "Апогей  БОКС")).toBe(true);
    expect(finds(box, "бокс микроша")).toBe(false);
});

test("a port is found by the computer it came from", () => {
    expect(finds(port, "микроша")).toBe(true);
    expect(finds(port, "апогей")).toBe(false);
});

test("the alphabet doesn't matter", () => {
    expect(finds(port, "box")).toBe(true);
    expect(finds(box, "apogei")).toBe(true);
});

test("an empty query finds everything", () => {
    expect(finds(box, "  ")).toBe(true);
});
