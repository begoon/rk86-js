import { expect, test } from "bun:test";
import { program_year } from "../tools/catalog_year.ts";

test.each([
    ["Автор: Бытко А., Рига, 1989. Исходный текст.", 1989],
    ["Авторы Богданов С. и Богданов В., BSV CORP., 1990.", 1990],
    ["Автор: А. В. Пчёлкин, Рязань. 20.02.1992.", 1992],
    ["Рига, 1987", 1987],
    ["Описание.\n\nАвтор: Kakos_nonos, 2014.<br>", 2014],
    ["Автор порта: А. Дёмин, 2026. По игре Bolo (Apple II, 1982).", undefined],
    ["Автор версии для РК: М. А. Пашкевич, 2026.", undefined],
    ["Статья в «Радио» № 9, 1988; файл совпадает.", undefined],
    ["Автор не указан.\n\nПеренесена в 2027 году.", undefined],
])("the year of %j", (description, year) => {
    expect(program_year(description)).toBe(year);
});
