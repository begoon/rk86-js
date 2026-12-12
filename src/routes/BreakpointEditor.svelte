<script lang="ts">
    import { isolateKeys } from "./keys.js";
    import type Debugger from "#lib/core/rk86_debugger";
    import type { Breakpoint, BreakpointType, StopInfo } from "#lib/core/rk86_debugger";
    import { evaluate, machineContext } from "#lib/core/rk86_expr";
    import type { Symbols } from "#lib/core/rk86_symbols";
    import CallStack from "./CallStack.svelte";
    import MemorySearch from "./MemorySearch.svelte";
    import Peripherals from "./Peripherals.svelte";
    import TraceView from "./TraceView.svelte";
    import { debuggerState } from "./state.svelte";

    let {
        dbg,
        symbols,
        paused,
        ongotocode,
        ongotodata,
        ongo,
        onpause,
        onstep,
        onstepover,
        onstepout,
        onstepback,
    }: {
        dbg: Debugger;
        symbols: Symbols;
        paused: boolean;
        ongotocode: (addr: number) => void;
        ongotodata: (addr: number) => void;
        ongo: () => void;
        onpause: () => void;
        onstep: () => void;
        onstepover: () => void;
        onstepout: () => void;
        onstepback: () => void;
    } = $props();

    const hex = (v: number, w: number) => v.toString(16).toUpperCase().padStart(w, "0");

    function parseHex(value: string, mask: number): number | null {
        const trimmed = value.trim().replace(/^0x/i, "");
        if (trimmed.length === 0) return null;
        const n = parseInt(trimmed, 16);
        if (isNaN(n)) return null;
        return n & mask;
    }

    function addressMask(type: BreakpointType): number {
        return type === "opcode" ? 0xff : 0xffff;
    }

    function addressWidth(type: BreakpointType): number {
        return type === "opcode" ? 2 : 4;
    }

    function addNew() {
        dbg.add({ type: "exec", address: dbg.machine.cpu.pc });
    }

    function setType(bp: Breakpoint, type: BreakpointType) {
        dbg.update(bp.id, { type });
    }

    let addressErrors = $state<Record<number, string>>({});

    // Exec/read/write addresses take expressions (putc, HL, [SP]…), evaluated
    // once when entered; opcodes are plain hex.
    function commitAddress(bp: Breakpoint, raw: string) {
        let v: number | null;
        if (bp.type === "opcode") {
            v = parseHex(raw, addressMask(bp.type));
        } else {
            try {
                const { cpu, memory } = dbg.machine;
                v = evaluate(raw, machineContext(cpu, (a) => memory.read_raw(a), (n) => symbols.lookup(n)));
            } catch (e) {
                addressErrors = { ...addressErrors, [bp.id]: (e as Error).message };
                return;
            }
        }
        if (v === null) return;
        const { [bp.id]: _, ...rest } = addressErrors;
        addressErrors = rest;
        dbg.update(bp.id, { address: v });
    }

    type Tab = "bp" | "stack" | "search" | "periph" | "trace";
    let tab = $state<Tab>("bp");

    // Breakpoints whose condition line is open (always open when set).
    let conditionOpen = $state<Record<number, boolean>>({});

    function commitCondition(bp: Breakpoint, raw: string) {
        dbg.update(bp.id, { condition: raw });
        dbg.conditionErrors.delete(bp.id);
    }

    function commitLength(bp: Breakpoint, raw: string) {
        const n = parseInt(raw, 10);
        if (isNaN(n) || n < 1) return;
        dbg.update(bp.id, { length: n });
    }

    function commitCount(bp: Breakpoint, raw: string) {
        const n = parseInt(raw, 10);
        if (isNaN(n) || n < 0) return;
        dbg.update(bp.id, { count: n });
    }

    function toggleActive(bp: Breakpoint) {
        dbg.update(bp.id, { active: !bp.active });
    }

    function toggleTemp(bp: Breakpoint) {
        dbg.update(bp.id, { temp: !bp.temp });
    }

    function remove(bp: Breakpoint) {
        dbg.remove(bp.id);
    }

    // ---- Stop reason and stopwatch ----------------------------------------

    const TYPE_NAMES: Record<BreakpointType, string> = {
        exec: "выполнение",
        read: "чтение",
        write: "запись",
        opcode: "опкод",
    };

    const KIND_NAMES: Record<Exclude<StopInfo["kind"], "breakpoint">, string> = {
        step: "Шаг",
        "step-over": "Шаг через",
        "step-out": "Выход из подпрограммы",
        "run-to-cursor": "Выполнено до курсора",
        "step-back": "Шаг назад",
        pause: "Пауза",
        halt: "HLT",
    };

    function stopReason(stop: StopInfo): string {
        if (stop.kind !== "breakpoint" || !stop.breakpoint) return KIND_NAMES[stop.kind as keyof typeof KIND_NAMES];
        const bp = stop.breakpoint;
        const n = debuggerState.breakpoints.findIndex((b) => b.id === bp.id);
        const label = n >= 0 ? `Точка останова ${n + 1}` : "Точка останова";
        const a = stop.access;
        if (a?.operation === "write") {
            return `${label}: запись ${hex(a.address, 4)} ← ${hex(a.value, 2)} (было ${hex(a.old ?? 0, 2)}), команда ${hex(a.pc, 4)}`;
        }
        if (a?.operation === "read") {
            return `${label}: чтение ${hex(a.address, 4)} → ${hex(a.value, 2)}, команда ${hex(a.pc, 4)}`;
        }
        return `${label}: ${TYPE_NAMES[bp.type]} ${hex(bp.address, bp.type === "opcode" ? 2 : 4)}`;
    }

    // Digit groups split by a thin space: 13 407 078.
    function num(n: number): string {
        return n.toLocaleString("ru-RU").replace(/\s/g, "\u2009");
    }

    // T-states → milliseconds of emulated time at the CPU clock.
    function ms(ticks: number): string {
        return ((ticks * 1000) / dbg.machine.runner.FREQ).toLocaleString("ru-RU", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).replace(/\s/g, "\u2009");
    }

    const stop = $derived(debuggerState.stop);
    const canStepBack = $derived.by(() => {
        debuggerState.stop; // dependency
        return (dbg.history?.size ?? 0) > 0;
    });

    // Signed deltas: a step back makes them negative.
    function signed(n: number, text: string): string {
        return n < 0 ? `−${text.replace("-", "")}` : `+${text}`;
    }
    const hitId = $derived(paused && stop?.kind === "breakpoint" ? stop.breakpoint?.id : undefined);
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="bp-editor" onkeydown={isolateKeys} onkeyup={isolateKeys}>
    <div class="toolbar">
        {#if paused}
            <button type="button" class="run go-pause" data-text="Продолжить (F5)" onclick={ongo}>▶ Пуск</button>
        {:else}
            <button type="button" class="go-pause" data-text="Остановить (F5)" onclick={onpause}>⏸ Пауза</button>
        {/if}
        <button type="button" disabled={!paused} data-text="Шаг (F11)" onclick={onstep}>⤼ Шаг</button>
        <button type="button" disabled={!paused} data-text="Шаг через (F10)" onclick={onstepover}>⤽ Через</button>
        <button type="button" disabled={!paused} data-text="Выход из подпрограммы (Shift+F11)" onclick={onstepout}>⤴ Выход</button>
        <button
            type="button"
            disabled={!paused || !canStepBack}
            title={canStepBack ? "Шаг назад (F7)" : "Шаг назад: включите запись на вкладке «Трасса»"}
            onclick={onstepback}>⤺</button
        >
        <span class="spacer"></span>
        <button type="button" onclick={addNew}>+ Точка останова</button>
    </div>

    <div class="status" class:running={!paused}>
        {#if !paused}
            <span class="reason">▶ Выполняется…</span>
        {:else if stop}
            <span class="reason" class:hit={stop.kind === "breakpoint"}>■ {stopReason(stop)}</span>
            <span class="timing">
                <span data-text="Тактов с предыдущей остановки">{signed(stop.deltaTicks, num(stop.deltaTicks))} т ({ms(Math.abs(stop.deltaTicks))} мс)</span>
                <span data-text="Команд с предыдущей остановки">{signed(stop.deltaInstructions, num(stop.deltaInstructions))} ком.</span>
                <span class="stopwatch" data-text="Секундомер: тактов с последнего сброса">⏱ {num(stop.stopwatch)} т ({ms(stop.stopwatch)} мс)</span>
                <button type="button" class="reset" data-text="Сбросить секундомер" onclick={() => dbg.resetStopwatch()}>⟲</button>
            </span>
        {:else}
            <span class="reason">■ Пауза</span>
        {/if}
    </div>

    <div class="tabs">
        <button type="button" class:active={tab === "bp"} onclick={() => (tab = "bp")}>Точки останова ({debuggerState.breakpoints.length})</button>
        <button type="button" class:active={tab === "stack"} onclick={() => (tab = "stack")}>Стек вызовов</button>
        <button type="button" class:active={tab === "search"} onclick={() => (tab = "search")}>Поиск</button>
        <button type="button" class:active={tab === "periph"} onclick={() => (tab = "periph")}>Периферия</button>
        <button type="button" class:active={tab === "trace"} onclick={() => (tab = "trace")}>Трасса</button>
    </div>

    {#if tab === "stack"}
        <CallStack memory={dbg.machine.memory} cpu={dbg.machine.cpu} {symbols} {paused} {ongotocode} {ongotodata} />
    {:else if tab === "search"}
        <MemorySearch {dbg} {symbols} {paused} {ongotodata} {ongotocode} />
    {:else if tab === "periph"}
        <Peripherals machine={dbg.machine} {paused} {ongotodata} />
    {:else if tab === "trace"}
        <TraceView {dbg} {symbols} {paused} {ongotocode} {ongotodata} />
    {:else}
    <div class="header">
        <span class="col-active">Вкл</span>
        <span class="col-type">Тип</span>
        <span class="col-addr">Адрес/Опкод</span>
        <span class="col-len">Длина</span>
        <span class="col-count">Счёт</span>
        <span class="col-hits">Попад.</span>
        <span class="col-temp">Врем.</span>
        <span class="col-del"></span>
        <span class="col-cond"></span>
    </div>

    <div class="rows">
        {#each debuggerState.breakpoints as bp (bp.id)}
            <div class="row" class:inactive={!bp.active} class:hit={bp.id === hitId}>
                <span class="col-active">
                    <input type="checkbox" checked={bp.active} onchange={() => toggleActive(bp)} />
                </span>
                <span class="col-type">
                    <select value={bp.type} onchange={(e) => setType(bp, (e.currentTarget as HTMLSelectElement).value as BreakpointType)}>
                        <option value="exec">exec</option>
                        <option value="read">read</option>
                        <option value="write">write</option>
                        <option value="opcode">opcode</option>
                    </select>
                </span>
                <span class="col-addr">
                    <input
                        type="text"
                        class:error={addressErrors[bp.id]}
                        title={addressErrors[bp.id] ?? (bp.type === "opcode" ? "Опкод (hex)" : symbols.describe(bp.address) || "Адрес или выражение: putc, HL, [SP]")}
                        value={hex(bp.address, addressWidth(bp.type))}
                        size={addressWidth(bp.type) + 1}
                        onchange={(e) => commitAddress(bp, (e.currentTarget as HTMLInputElement).value)}
                    />
                </span>
                <span class="col-len">
                    {#if bp.type === "read" || bp.type === "write"}
                        <input
                            type="number"
                            value={bp.length}
                            min="1"
                            max="65536"
                            onchange={(e) => commitLength(bp, (e.currentTarget as HTMLInputElement).value)}
                        />
                    {:else}
                        <span class="dim">—</span>
                    {/if}
                </span>
                <span class="col-count">
                    <input
                        type="number"
                        value={bp.count}
                        min="0"
                        onchange={(e) => commitCount(bp, (e.currentTarget as HTMLInputElement).value)}
                    />
                </span>
                <span class="col-hits">{bp.hits}</span>
                <span class="col-temp">
                    <input type="checkbox" checked={bp.temp} onchange={() => toggleTemp(bp)} />
                </span>
                <span class="col-del">
                    <button type="button" class="del" onclick={() => remove(bp)} data-text="Удалить">×</button>
                </span>
                <span class="col-cond">
                    <button
                        type="button"
                        class="cond-toggle"
                        class:set={bp.condition}
                        title={bp.condition ? `Условие: ${bp.condition}` : "Добавить условие"}
                        onclick={() => (conditionOpen = { ...conditionOpen, [bp.id]: !conditionOpen[bp.id] })}
                    >?</button>
                </span>
            </div>
            {#if bp.condition || conditionOpen[bp.id]}
                {@const err = debuggerState.breakpoints && dbg.conditionErrors.get(bp.id)}
                <div class="cond-row" class:inactive={!bp.active}>
                    <span class="dim">если</span>
                    <input
                        type="text"
                        class:error={err}
                        value={bp.condition ?? ""}
                        placeholder={bp.type === "read" || bp.type === "write" ? "VAL==0 && %A>10" : "%A==20 && HL>=76D0"}
                        title={err ?? "Условие (выражение): ==, !=, <, >, &&, ||, !, [слово], {байт}, %регистр; VAL — прочитанный/записанный байт. Пусто — всегда."}
                        onchange={(e) => commitCondition(bp, e.currentTarget.value)}
                    />
                </div>
            {/if}
        {/each}
        {#if debuggerState.breakpoints.length === 0}
            <div class="empty">Нет точек останова. Нажмите «+ Точка останова» или F9 в окне кода.</div>
        {/if}
        <div class="note">
            Точки останова действуют и при закрытом отладчике: остановка открывает его{debuggerState.program ? `; набор для ${debuggerState.program}` : ""}.
        </div>
    </div>
    {/if}
</div>

<style>
    .bp-editor {
        height: 100%;
        display: flex;
        flex-direction: column;
        background-color: #000;
        color: #ddd;
        font-family: monospace;
        font-size: small;
    }
    .toolbar {
        display: flex;
        gap: 4px;
        padding: 4px;
        border-bottom: 1px solid #333;
        align-items: center;
    }
    .toolbar button {
        font-family: monospace;
        font-size: 1em;
        padding: 2px 6px;
        cursor: pointer;
        border: 1px solid #555;
    }
    .toolbar button.run {
        background-color: #2a5;
        color: white;
        border-color: #4d8;
    }
    .toolbar button.go-pause {
        min-width: 7em;
    }
    .toolbar button:disabled {
        opacity: 0.35;
        cursor: not-allowed;
    }
    .spacer {
        flex: 1;
    }
    .header,
    .row {
        display: grid;
        /* active | type | addr/opcode | len | count | hits | temp | del | cond */
        grid-template-columns: 32px 74px 72px 50px 50px 48px 44px 28px 24px;
        gap: 4px;
        align-items: center;
        padding: 2px 4px;
    }
    .header {
        color: #888;
        border-bottom: 1px solid #222;
        font-size: 0.85em;
        white-space: nowrap;
    }
    .row.inactive {
        opacity: 0.5;
    }
    .note {
        color: #555;
        font-size: 0.85em;
        padding: 4px 6px;
    }
    .tabs {
        display: flex;
        gap: 2px;
        padding: 2px 4px 0;
        border-bottom: 1px solid #333;
    }
    .tabs button {
        font-family: monospace;
        font-size: 0.9em;
        background: transparent;
        color: #888;
        border: 1px solid transparent;
        border-bottom: none;
        padding: 2px 8px;
        cursor: pointer;
    }
    .tabs button.active {
        color: #fff;
        border-color: #444;
        background-color: #111;
    }
    .row input.error {
        border-color: #f55;
        background-color: #422;
    }
    .cond-row {
        display: flex;
        gap: 6px;
        align-items: center;
        padding: 0 4px 3px 40px;
    }
    .cond-row input {
        flex: 1;
        font-family: monospace;
        background-color: #111;
        color: #fc6;
        border: 1px solid #333;
        padding: 1px 3px;
    }
    .cond-row input.error {
        border-color: #f55;
    }
    .cond-row.inactive {
        opacity: 0.5;
    }
    button.cond-toggle {
        background: transparent;
        color: #777;
        border: 1px solid #444;
        cursor: pointer;
        padding: 0 4px;
    }
    button.cond-toggle.set {
        color: #fc6;
        border-color: #a83;
    }
    .row.hit {
        background-color: #4a1a1a;
        box-shadow: inset 3px 0 0 #f55;
    }
    .status {
        display: flex;
        flex-wrap: wrap;
        gap: 2px 12px;
        align-items: center;
        padding: 3px 6px;
        border-bottom: 1px solid #333;
        color: #ccc;
        min-height: 1.4em;
    }
    .status.running {
        color: #6c6;
    }
    .status .reason.hit {
        color: #f77;
    }
    .status .reason {
        flex-basis: 100%;
    }
    .status .timing {
        display: flex;
        flex-wrap: wrap;
        gap: 0 12px;
        align-items: center;
        color: #999;
    }
    .status .timing > span {
        white-space: nowrap;
    }
    .status .stopwatch {
        color: #fc6;
    }
    .status button.reset {
        font-family: monospace;
        background: transparent;
        color: #fc6;
        border: 1px solid #554;
        cursor: pointer;
        padding: 0 4px;
    }
    .status button.reset:hover {
        background-color: #554;
    }
    .rows {
        overflow: auto;
        flex: 1;
    }
    .row input[type="text"],
    .row input[type="number"] {
        font-family: monospace;
        background-color: #111;
        color: #fff;
        border: 1px solid #333;
        padding: 1px 2px;
        width: 100%;
        box-sizing: border-box;
    }
    .row select {
        font-family: monospace;
        background-color: #111;
        color: #fff;
        border: 1px solid #333;
        padding: 1px 2px;
        width: 100%;
        box-sizing: border-box;
    }
    .dim {
        color: #555;
    }
    .col-active,
    .col-temp,
    .col-del,
    .col-hits {
        text-align: center;
    }
    button.del {
        background: transparent;
        color: #c66;
        border: 1px solid #533;
        cursor: pointer;
        padding: 0 4px;
    }
    button.del:hover {
        background-color: #533;
        color: white;
    }
    .empty {
        padding: 12px;
        color: #666;
        text-align: center;
    }
</style>
