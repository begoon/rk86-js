<script lang="ts">
    import type Debugger from "#lib/core/rk86_debugger";
    import { evaluate, machineContext } from "#lib/core/rk86_expr";
    import { CheatFinder, parsePattern, searchMemory, type CheatFilter } from "#lib/core/rk86_search";
    import type { Symbols } from "#lib/core/rk86_symbols";
    import { untrack } from "svelte";
    import { debuggerState } from "./state.svelte";

    let {
        dbg,
        symbols,
        paused,
        ongotodata,
        ongotocode,
    }: {
        dbg: Debugger;
        symbols: Symbols;
        paused: boolean;
        ongotodata: (addr: number) => void;
        ongotocode: (addr: number) => void;
    } = $props();

    const hex = (v: number, w: number) => v.toString(16).toUpperCase().padStart(w, "0");
    const readByte = (a: number) => dbg.machine.memory.read_raw(a);

    function addr(text: string): number {
        return evaluate(text, machineContext(dbg.machine.cpu, readByte, (n) => symbols.lookup(n)));
    }

    // ---- Search -------------------------------------------------------------

    let pattern = $state("");
    let from = $state("0000");
    let to = $state("FFFF");
    let found = $state<number[] | null>(null);
    let patternLength = $state(0);
    let searchError = $state("");
    const LIMIT = 256;

    function search() {
        try {
            const p = parsePattern(pattern);
            found = searchMemory(readByte, p, addr(from), addr(to), LIMIT);
            patternLength = p.length;
            searchError = "";
        } catch (e) {
            searchError = (e as Error).message;
            found = null;
        }
    }

    // ---- Cheat finder -------------------------------------------------------

    const finder = new CheatFinder();
    let cheatFrom = $state("0000");
    // svelte-ignore state_referenced_locally
    let cheatTo = $state(hex(dbg.machine.memory.profile.ram_end, 4));
    let cheatValue = $state("");
    let count = $state<number | null>(null);
    let steps = $state(0);
    let cheatError = $state("");
    // Re-read candidate values on every stop.
    let tick = $state(0);
    $effect(() => {
        debuggerState.stop; // dependency
        untrack(() => tick++);
    });

    function startCheat() {
        try {
            count = finder.start(readByte, addr(cheatFrom), addr(cheatTo));
            steps = finder.steps;
            cheatError = "";
        } catch (e) {
            cheatError = (e as Error).message;
        }
    }

    function applyFilter(kind: CheatFilter) {
        let value = 0;
        if (kind === "equal") {
            const text = cheatValue.trim();
            // `#12` = decimal, otherwise hex.
            value = text.startsWith("#") ? parseInt(text.slice(1), 10) : parseInt(text, 16);
            if (isNaN(value)) {
                cheatError = "значение: hex (1F) или #десятичное (#31)";
                return;
            }
        }
        count = finder.filter(readByte, kind, value);
        steps = finder.steps;
        cheatError = "";
    }

    const candidates = $derived.by(() => {
        tick; // dependency
        count; // dependency
        if (!finder.candidates || finder.candidates.size > 64) return [];
        return [...finder.candidates.keys()].map((a) => ({ address: a, value: readByte(a) }));
    });

    function watch(address: number, type: "read" | "write") {
        dbg.add({ type, address });
    }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="search">
    <section>
        <div class="title">Поиск в памяти</div>
        <div class="line">
            <input
                class="pattern"
                class:error={searchError}
                bind:value={pattern}
                placeholder={'3E 05 ?? F8  или  "SCORE"'}
                title={searchError || 'Hex-байты (?? — любой), текст в кавычках в кодировке РК86; можно смешивать'}
                onkeydown={(e) => e.key === "Enter" && search()}
            />
            <input class="addr" bind:value={from} title="С адреса (выражение)" />
            <span class="dim">–</span>
            <input class="addr" bind:value={to} title="По адрес (выражение)" />
            <button type="button" onclick={search}>Найти</button>
        </div>
        {#if searchError}<div class="error-text">{searchError}</div>{/if}
        {#if found}
            <div class="dim">
                Найдено: {found.length}{found.length >= LIMIT ? "+" : ""}
            </div>
            <div class="results">
                {#each found as a (a)}
                    <span class="hit">
                        <span class="link" onclick={() => ongotodata(a)} title="Показать в памяти">{hex(a, 4)}</span><span
                            class="mini"
                            onclick={() => ongotocode(a)}
                            title="Показать в коде">к</span
                        ><span class="mini" onclick={() => dbg.add({ type: "read", address: a, length: patternLength })} title="Точка останова на чтение">ч</span
                        ><span class="mini" onclick={() => dbg.add({ type: "write", address: a, length: patternLength })} title="Точка останова на запись">з</span>
                    </span>
                {/each}
            </div>
        {/if}
    </section>

    <section>
        <div class="title" title="Найти, где программа хранит значение (жизни, очки): начать, поиграть, отфильтровать — и так до пары адресов">
            Поиск значения (читы)
        </div>
        <div class="line">
            <input class="addr" bind:value={cheatFrom} title="С адреса" />
            <span class="dim">–</span>
            <input class="addr" bind:value={cheatTo} title="По адрес" />
            <button type="button" onclick={startCheat}>{count === null ? "Начать" : "Заново"}</button>
            {#if count !== null}
                <span class="dim">шаг {steps}: кандидатов {count}</span>
            {/if}
        </div>
        {#if count !== null}
            <div class="line">
                <input class="addr" bind:value={cheatValue} placeholder="1F / #31" title="Значение: hex или #десятичное" />
                <button type="button" onclick={() => applyFilter("equal")} title="Равно значению">=</button>
                <button type="button" onclick={() => applyFilter("changed")}>изменилось</button>
                <button type="button" onclick={() => applyFilter("unchanged")}>не изменилось</button>
                <button type="button" onclick={() => applyFilter("increased")}>↑</button>
                <button type="button" onclick={() => applyFilter("decreased")}>↓</button>
            </div>
            {#if !paused}<div class="dim">Подсказка: фильтруйте на паузе (F5), чтобы значения не менялись на ходу.</div>{/if}
        {/if}
        {#if cheatError}<div class="error-text">{cheatError}</div>{/if}
        {#if candidates.length}
            <div class="results">
                {#each candidates as c (c.address)}
                    <span class="hit">
                        <span class="link" onclick={() => ongotodata(c.address)}>{hex(c.address, 4)}</span>=<span class="val"
                            >{hex(c.value, 2)}</span
                        ><span class="mini" onclick={() => watch(c.address, "write")} title="Точка останова на запись — кто меняет">з</span>
                    </span>
                {/each}
            </div>
        {/if}
    </section>
</div>

<style>
    .search {
        padding: 4px 6px;
        overflow: auto;
        height: 100%;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 8px;
    }
    .title {
        color: #aaa;
        margin-bottom: 2px;
    }
    .line {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        align-items: center;
        margin-bottom: 3px;
    }
    input {
        font-family: monospace;
        background-color: #111;
        color: #fff;
        border: 1px solid #333;
        padding: 1px 3px;
    }
    input.error {
        border-color: #f55;
    }
    .pattern {
        flex: 1;
        min-width: 14ch;
    }
    .addr {
        width: 7ch;
    }
    button {
        font-family: monospace;
        font-size: 0.95em;
        padding: 1px 6px;
        cursor: pointer;
        border: 1px solid #555;
    }
    .results {
        display: flex;
        flex-wrap: wrap;
        gap: 2px 10px;
        max-height: 8em;
        overflow: auto;
    }
    .hit {
        white-space: nowrap;
    }
    .link {
        color: lightblue;
        cursor: pointer;
    }
    .link:hover {
        text-decoration: underline;
    }
    .mini {
        color: #888;
        cursor: pointer;
        margin-left: 3px;
        font-size: 0.85em;
    }
    .mini:hover {
        color: #fc6;
    }
    .val {
        color: #fc6;
    }
    .dim {
        color: #777;
    }
    .error-text {
        color: #f77;
    }
</style>
