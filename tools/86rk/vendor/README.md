# 86rk.ru emulator

The parts of the https://86rk.ru/emulator/ emulator, version 1.3.7, that its
Radio-86RK and Mikrosha need. Copied unmodified on 2027-01-01
(`august.pit_8253.js` on 2027-01-02). `../machine.ts` runs them without a
browser.

- `august.js` is https://86rk.ru/js/august.js
- the other scripts are from https://86rk.ru/emulator/js/
- `font.rom` is https://86rk.ru/emulator/files/radio-86rk/font.rom

Every script says "License: MIT" in its header; `LICENSE` has the text of that
licence, which the site doesn't publish as a file. `font.rom` has no notice of
its own.

Don't edit the scripts: adapt `../machine.ts` instead. To update, copy the files
again, change the version here and run `bun test tests/86rk_machine.test.ts`.
