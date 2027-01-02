// Search over the catalog, shared by /catalog and the emulator's file selector.
// It ignores case, ё/е and the alphabet: both the query and the text are also
// compared transliterated, so "tetris" finds «Тетрис» and "xonix" finds «Ксоникс».

import type { CatalogEntry } from "./catalog_data.js";

export type SearchText = { text: string; latin: string };

const TRANSLIT: Record<string, string> = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ж: "zh", з: "z", и: "i", й: "i",
    к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u",
    ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e",
    ю: "yu", я: "ya",
};

export const stripTags = (html: string) => html.replace(/<[^>]*>/g, " ");
export const normalize = (text: string) => text.toLowerCase().replaceAll("ё", "е");

const translit = (text: string) =>
    [...text]
        .map((c) => TRANSLIT[c] ?? c)
        .join("")
        .replace(/x/g, "ks")
        .replace(/[cq]/g, "k")
        .replace(/w/g, "v");

export const searchWords = (query: string) => normalize(query).split(/\s+/).filter(Boolean);

export function searchText(source: string): SearchText {
    const text = normalize(source);
    return { text, latin: translit(text) };
}

// The computer a program runs on and the one it was ported from are searched too.
export const entryText = (e: CatalogEntry) =>
    searchText(`${e.name} ${stripTags(e.title)} ${stripTags(e.description)} ${e.origin?.computer ?? ""} ${e.computer ?? ""}`);

// Every word has to be found, in any order.
export const matchesWords = ({ text, latin }: SearchText, words: string[]) =>
    words.every((word) => text.includes(word) || latin.includes(translit(word)));
