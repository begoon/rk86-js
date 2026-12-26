import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { attrToRgb, parseColorMode, programColorMode } from "../src/lib/core/rk86_colors.js";

test("each colour build of the intro selects its own mapping", () => {
    expect(programColorMode("intro-tolkalin.rk")).toBe("color1");
    expect(programColorMode("intro-akimenko.rk")).toBe("color2");
    expect(programColorMode("intro-apogey.rk")).toBe("color3");
    for (const scheme of ["tolkalin", "akimenko", "apogey"]) {
        expect(existsSync(`static/files/intro-${scheme}.rk`)).toBe(true);
    }
});

test("other programs leave the mapping to the user", () => {
    expect(programColorMode("intro.rk")).toBeUndefined();
    expect(programColorMode("constructor")).toBeUndefined();
});

test("the intro's red is red in every mapping", () => {
    expect(attrToRgb("color1", 0x81)).toBe(0xff0000);
    expect(attrToRgb("color2", 0x89)).toBe(0xff0000);
    expect(attrToRgb("color3", 0x8c)).toBe(0xff0000);
});

test("the color= parameter takes names and mode ids", () => {
    expect(parseColorMode("mono")).toBe("mono");
    expect(parseColorMode("tolkalin")).toBe("color1");
    expect(parseColorMode("Akimenko")).toBe("color2");
    expect(parseColorMode("apogey")).toBe("color3");
    expect(parseColorMode("color2")).toBe("color2");
    expect(parseColorMode("sepia")).toBeUndefined();
    expect(parseColorMode("constructor")).toBeUndefined();
});
