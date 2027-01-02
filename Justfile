default: test-js build

install:
    bun install

test: test-js test-i8080

test-js:
    bun test --only-failures

test-watch:
    bun test --watch --only-failures

test-i8080:
    bun test/i8080_ex.ts

test-ex1-bun:
    bun test/i8080_ex.ts --ex1 --verbose

test-ex1-node:
    bunx tsx test/i8080_ex.ts --ex1 --verbose

test-ci: test-js test-ex1-bun

# Screenshot regression tests for the catalog (SCREENSHOT-TESTING.md).
screens *names='':
    bun tools/screens.ts {{ names }}

screens-update *names='':
    bun tools/screens.ts --update {{ names }}

# Download the ROMs of the Mikrosha, which aren't in the repository.
mikrosha-rom:
    bun tools/mikrosha/rom.ts

# Speed of the emulator core without a browser (tools/bench.ts).
bench *names='':
    bun tools/bench.ts {{ names }}

# Run a program here and in Emu80 on another computer over ssh, and compare
# the screens (tools/emu80_compare.ts).
emu80-compare file *seconds:
    bun tools/emu80_compare.ts {{ quote(file) }} {{ seconds }}

# The same with the emulator of 86rk.ru, run here without a browser
# (tools/86rk_compare.ts).
emu86rk-compare file *seconds:
    bun tools/86rk_compare.ts {{ quote(file) }} {{ seconds }}

# Demo video of a program from a story file (tools/record.ts); needs ffmpeg and uv.
record story out:
    bun tools/record.ts {{ story }} {{ out }}

#

build:
    bun run build

lint:
    bunx eslint *.ts

#

release-root:
    bun run build
    rsync -a build/ docs/

release: release-root

#

serve port='8000':
    cd docs && python3 -m http.server --bind 127.0.0.1 {{ port }}

serve-dev:
    bun dev

clean:
    git clean -fdx -e .claude

#

terminal-run *args='':
    bun src/lib/terminal/rk86_terminal.ts {{ args }}

terminal-build:
    bun build src/lib/terminal/rk86_terminal.ts --outfile ./rk86.ts --target=bun
    echo '#!/usr/bin/env bun' | cat - ./rk86.ts > packages/rk86/rk86.js
    chmod +x packages/rk86/rk86.js
    rm -f packages/rk86/rk86 packages/rk86/rk86.ts

terminal-bump:
    cd packages/rk86 && npm version patch

# rk86 is published to npm by .github/workflows/publish-rk86.yml when a
# rk86-vX.Y.Z tag is pushed; see RELEASING.md.
terminal-tag:
    git tag "rk86-v$(node -p 'require("./packages/rk86/package.json").version')"
    git push origin "rk86-v$(node -p 'require("./packages/rk86/package.json").version')"

#

component-build:
    bun tools/build_embedded_monitors.ts
    bun build src/lib/component/radio86-emulator.ts --outfile packages/radio86-emulator/radio86-emulator.js --minify

component-bump:
    cd packages/radio86-emulator && npm version patch

# radio86-emulator is published to npm by
# .github/workflows/publish-radio86-emulator.yml when a
# radio86-emulator-vX.Y.Z tag is pushed; see RELEASING.md.
component-tag:
    git tag "radio86-emulator-v$(node -p 'require("./packages/radio86-emulator/package.json").version')"
    git push origin "radio86-emulator-v$(node -p 'require("./packages/radio86-emulator/package.json").version')"

#

build-asm: build-claude build-exiter

build-claude:
    bunx asm8080 info/asm/claude.asm -o info/asm --split

build-exiter:
    bunx asm8080 info/asm/exiter.asm -o info/asm --split

update-asm8:
    cp \
    ../asm8/docs/playground.js \
    ../asm8/docs/index.html \
    ../asm8/docs/style.css \
    static/asm/

update-cc:
    cd ../rk86-cc && bun run build:playground
    cp \
    ../rk86-cc/playground/playground.js \
    ../rk86-cc/playground/index.html \
    ../rk86-cc/playground/style.css \
    static/cc/

update-c8080:
    cp \
    ../c8080-js/docs/playground.js \
    ../c8080-js/docs/index.html \
    ../c8080-js/docs/style.css \
    ../c8080-js/docs/initial.c \
    static/c8080/

update-plm80:
    cp \
    ../plm80/docs/playground.js \
    ../plm80/docs/index.html \
    ../plm80/docs/style.css \
    static/plm80/

update-tape:
    cp \
    ../rk86-tape/docs/index.html \
    ../rk86-tape/docs/examples.json \
    static/tape/
    rsync -a --delete ../rk86-tape/docs/wav/ static/tape/wav/
