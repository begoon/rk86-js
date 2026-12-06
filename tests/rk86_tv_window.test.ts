import { expect, test } from "bun:test";

import { tvWindow } from "../src/lib/web/renderer.js";

test("the TV window of the monitor's 78x30 frame is columns 6-73, rows 2-28", () => {
    expect(tvWindow(78, 30, 10)).toEqual({ left: 6 * 6, top: 2 * 10, width: 68 * 6, height: 27 * 10 });
});

test("a 38-row frame of 8-line rows loses more lines at the top", () => {
    // 304 lines, 34 cropped: 23 at the top, 11 at the bottom.
    expect(tvWindow(78, 38, 8)).toEqual({ left: 36, top: 23, width: 408, height: 270 });
});

test("a frame smaller than the window is shown whole", () => {
    expect(tvWindow(64, 25, 10)).toEqual({ left: 0, top: 0, width: 384, height: 250 });
});
