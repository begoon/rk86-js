<script lang="ts">
    import { i8080_opcode } from "#lib/core/i8080_disasm";
    import type Debugger from "#lib/core/rk86_debugger";
    import type { Symbols } from "#lib/core/rk86_symbols";
    import { debuggerState } from "./state.svelte";

    let {
        dbg,
        symbols,
        paused,
        ongotocode,
        ongotodata,
    }: {
        dbg: Debugger;
        symbols: Symbols;
        paused: boolean;
        ongotocode: (addr: number) => void;
        ongotodata: (addr: number) => void;
    } = $props();

    const hex = (v: number, w: number) => v.toString(16).toUpperCase().padStart(w, "0");
    const SHOWN = 200;
    const CAPACITIES = [10000, 50000, 200000];
    let capacity = $state(50000);

    // svelte-ignore state_referenced_locally
    let recording = $state(!!dbg.history);

    function toggle() {
        recording = !recording;
        dbg.setRecording(recording, capacity);
    }

    // The last SHOWN entries, oldest first, re-read on every stop.
    const rows = $derived.by(() => {
        debuggerState.stop; // dependency
        debuggerState.symbolsVersion; // dependency
        recording; // dependency
        const h = dbg.history;
        if (!h || !paused) return null;
        const n = Math.min(SHOWN, h.size);
        const out = [];
        for (let k = n - 1; k >= 0; k--) {
            const e = h.get(k)!;
            const d = i8080_opcode(e.bytes[0], e.bytes[1], e.bytes[2]);
            const text = [d.cmd, [d.arg1, d.arg2].filter(Boolean).join(", ")].join(" ").trim();
            const f = (e.sf << 7) | (e.zf << 6) | (e.hf << 4) | (e.pf << 2) | 0x02 | e.cf;
            out.push({
                n: h.recorded - k,
                pc: e.pc,
                label: symbols.at(e.pc)?.name ?? "",
                text,
                a: e.regs[7],
                f,
                bc: (e.regs[0] << 8) | e.regs[1],
                de: (e.regs[2] << 8) | e.regs[3],
                hl: (e.regs[4] << 8) | e.regs[5],
                sp: e.sp,
                ticks: e.ticks,
                writes: e.writes,
            });
        }
        return out;
    });

    const stats = $derived.by(() => {
        debuggerState.stop; // dependency
        recording; // dependency
        const h = dbg.history;
        return h ? { size: h.size, capacity: h.capacity } : null;
    });

    let list = $state<HTMLDivElement>();
    $effect(() => {
        rows; // dependency
        if (list) list.scrollTop = list.scrollHeight;
    });
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="trace">
    <div class="bar">
        <button type="button" class:on={recording} onclick={toggle}>
            {recording ? "■ Остановить запись" : "● Записывать"}
        </button>
        {#if !recording || !stats}
            <select bind:value={capacity} title="Сколько последних команд хранить">
                {#each CAPACITIES as c}<option value={c}>{c.toLocaleString("ru-RU")} команд</option>{/each}
            </select>
        {:else}
            <span class="dim">
                в буфере {stats.size.toLocaleString("ru-RU")} из {stats.capacity.toLocaleString("ru-RU")};
                «⤺ Назад» (F7) отменяет команды
            </span>
        {/if}
    </div>
    {#if !recording}
        <div class="empty">
            Запись хранит последние команды (регистры до команды и затёртые байты): видно, как программа сюда пришла,
            и можно шагать назад. Работает, пока открыт отладчик; немного замедляет эмуляцию.
        </div>
    {:else if !rows}
        <div class="empty">Трасса видна на паузе.</div>
    {:else}
        <div class="head">
            <span class="c-n">#</span><span class="c-pc">PC</span><span class="c-op">команда</span><span class="c-r"
                >A  F  BC   DE   HL   SP</span
            ><span class="c-t">т</span>
        </div>
        <div class="list" bind:this={list}>
            {#each rows as r (r.n)}
                <div class="row">
                    <span class="c-n dim">{r.n}</span><span class="c-pc link" onclick={() => ongotocode(r.pc)}
                        >{hex(r.pc, 4)}</span
                    ><span class="c-op"
                        >{#if r.label}<span class="sym">{r.label}: </span>{/if}{r.text}{#each r.writes as w}<span
                                class="w link"
                                title="затёрт байт {hex(w.old, 2)}"
                                onclick={() => ongotodata(w.address)}> ✎{hex(w.address, 4)}</span
                            >{/each}</span
                    ><span class="c-r"
                        >{hex(r.a, 2)} {hex(r.f, 2)} {hex(r.bc, 4)} {hex(r.de, 4)} {hex(r.hl, 4)} {hex(r.sp, 4)}</span
                    ><span class="c-t dim">{r.ticks}</span>
                </div>
            {/each}
        </div>
    {/if}
</div>

<style>
    .trace {
        padding: 4px 6px;
        height: 100%;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        min-height: 0;
    }
    .bar {
        display: flex;
        gap: 8px;
        align-items: center;
        margin-bottom: 4px;
        flex-wrap: wrap;
    }
    button,
    select {
        font-family: monospace;
        font-size: 0.95em;
        padding: 1px 6px;
        cursor: pointer;
        border: 1px solid #555;
        background-color: #111;
        color: #ddd;
    }
    button.on {
        color: #f77;
        border-color: #a44;
    }
    .head,
    .row {
        display: grid;
        grid-template-columns: 7ch 5ch 1fr 24ch 3ch;
        gap: 6px;
        white-space: nowrap;
    }
    .head {
        color: #777;
        border-bottom: 1px solid #222;
    }
    .list {
        overflow: auto;
        flex: 1;
        min-height: 0;
    }
    .c-op {
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .c-n,
    .c-t {
        text-align: right;
    }
    .link {
        color: lightblue;
        cursor: pointer;
    }
    .link:hover {
        text-decoration: underline;
    }
    .sym {
        color: #fc6;
    }
    .w {
        color: #e88;
    }
    .dim {
        color: #777;
    }
    .empty {
        padding: 12px;
        color: #666;
        text-align: center;
    }
</style>
