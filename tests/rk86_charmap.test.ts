import { expect, test } from "bun:test";
import { rk86char } from "../src/lib/core/rk86_charmap.ts";

test("the arrows point as in the font", () => {
    expect([0x0b, 0x0e, 0x0f, 0x1d].map(rk86char).join("")).toBe("↑▶▼◀");
});
