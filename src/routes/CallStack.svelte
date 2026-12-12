<script lang="ts">
    import type { I8080 } from "#lib/core/i8080";
    import { callStack } from "#lib/core/rk86_callstack";
    import type { Memory } from "#lib/core/rk86_memory";
    import type { Symbols } from "#lib/core/rk86_symbols";
    import { debuggerState } from "./state.svelte";

    let {
        memory,
        cpu,
        symbols,
        paused,
        ongotocode,
        ongotodata,
    }: {
        memory: Memory;
        cpu: I8080;
        symbols: Symbols;
        paused: boolean;
        ongotocode: (addr: number) => void;
        ongotodata: (addr: number) => void;
    } = $props();

    const hex16 = (v: number) => v.toString(16).toUpperCase().padStart(4, "0");

    // Recomputed on every stop (and when symbols change).
    const view = $derived.by(() => {
        debuggerState.stop; // dependency
        debuggerState.symbolsVersion; // dependency
        if (!paused) return null;
        const frames = callStack((a) => memory.read_raw(a), cpu.sp);
        return { pc: cpu.pc, sp: cpu.sp, frames };
    });

    function name(addr: number): string {
        const d = symbols.describe(addr);
        return d ? ` ${d}` : "";
    }
</script>

<div class="callstack">
    {#if !view}
        <div class="empty">Стек вызовов виден на паузе.</div>
    {:else}
        <div class="hint">
            Эвристика: слова стека, указывающие сразу после CALL/Ccc/RST. Клик по адресу — в код, по слоту — в
            память.
        </div>
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div class="frame current">
            <span class="n">#0</span>
            <span class="link" onclick={() => ongotocode(view.pc)}>{hex16(view.pc)}</span><span class="sym"
                >{name(view.pc)}</span
            >
            <span class="dim">PC, SP={hex16(view.sp)}</span>
        </div>
        {#each view.frames as f, i (f.slot)}
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="frame">
                <span class="n">#{i + 1}</span>
                <span class="link" onclick={() => ongotocode(f.returnAddress)}>{hex16(f.returnAddress)}</span><span
                    class="sym">{name(f.returnAddress)}</span
                >
                <span class="dim">←</span>
                <span class="link" onclick={() => ongotocode(f.callAddress)}>{hex16(f.callAddress)}</span>
                <span class="dim">вызов</span>
                <span class="link" onclick={() => ongotocode(f.target)}>{hex16(f.target)}</span><span class="sym"
                    >{name(f.target)}</span
                >
                <span class="slot link" onclick={() => ongotodata(f.slot)}>[SP+{(f.slot - view.sp) & 0xffff}]</span>
            </div>
        {:else}
            <div class="empty">Адресов возврата в стеке не найдено.</div>
        {/each}
    {/if}
</div>

<style>
    .callstack {
        padding: 4px 6px;
        overflow: auto;
        height: 100%;
        box-sizing: border-box;
    }
    .frame {
        white-space: nowrap;
        line-height: 1.5;
    }
    .frame.current {
        color: #fff;
    }
    .n {
        display: inline-block;
        width: 3ch;
        color: #888;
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
        margin-right: 4px;
    }
    .dim {
        color: #777;
    }
    .slot {
        margin-left: 8px;
        color: #8a8;
    }
    .hint {
        color: #666;
        font-size: 0.85em;
        margin-bottom: 4px;
    }
    .empty {
        padding: 12px;
        color: #666;
        text-align: center;
    }
</style>
