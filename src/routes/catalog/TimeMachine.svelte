<script lang="ts" module>
    import type { CatalogEntry } from "#lib/catalog_data";

    // A stop of the time machine: a year, or the programs without one.
    export const UNKNOWN_YEAR = "?";
    export type Stop = number | typeof UNKNOWN_YEAR;
    export const stopOf = (entry: CatalogEntry): Stop => entry.year ?? UNKNOWN_YEAR;
</script>

<script lang="ts">
    import { tick } from "svelte";

    interface Props {
        // The whole catalog keeps the stops in place while filters change.
        catalog: CatalogEntry[];
        entries: CatalogEntry[];
        // null: no year chosen, all of them are listed.
        selected: Stop | null;
    }
    let { catalog, entries, selected = $bindable() }: Props = $props();

    // Seven categories are too many colours for small dots: three groups.
    const GROUPS = [
        { name: "Игры", color: "#3987e5" },
        { name: "Языки, ассемблеры, утилиты", color: "#d95926" },
        { name: "Демо, музыка, тесты", color: "#199e70" },
    ];
    const groupOf = (entry: CatalogEntry) =>
        entry.category === "Игры" ? 0 : ["Демо", "Музыка", "Тесты"].includes(entry.category) ? 2 : 1;

    const stops = $derived.by(() => {
        const years = [...new Set(catalog.flatMap((e) => e.year ?? []))].sort((a, b) => a - b);
        const list: Stop[] = catalog.some((e) => e.year === undefined) ? [...years, UNKNOWN_YEAR] : years;
        const byStop = new Map<Stop, number[]>(list.map((stop) => [stop, []]));
        for (const entry of entries) byStop.get(stopOf(entry))?.push(groupOf(entry));
        return list.map((stop, i) => {
            const previous = list[i - 1];
            const isGap = typeof stop === "number" && typeof previous === "number" && stop - previous > 1;
            return {
                stop,
                groups: byStop.get(stop)!.sort((a, b) => a - b),
                gap: isGap ? (stop - previous === 2 ? `${stop - 1}` : `${previous + 1}–${stop - 1}`) : "",
                // Only a long silence is worth a label on the scale.
                long: isGap && stop - previous > 5,
            };
        });
    });

    // One dot is one program; a sunflower spiral packs them into a round
    // bubble whose area grows with their number.
    const DOT_RADIUS = 3.5;
    const SPACING = 4.4;
    const radius = (count: number) => SPACING * Math.sqrt(count) + DOT_RADIUS + 2;
    const dot = (i: number) => {
        const r = SPACING * Math.sqrt(i + 0.5);
        const angle = i * 2.399963;
        return { x: r * Math.cos(angle), y: r * Math.sin(angle) };
    };

    const years = $derived(stops.filter((s) => s.stop !== UNKNOWN_YEAR));
    const unknown = $derived(stops.find((s) => s.stop === UNKNOWN_YEAR));
    const current = $derived(stops.find((s) => s.stop === selected));
    const currentIndex = $derived(stops.findIndex((s) => s.stop === selected));
    const previousStop = $derived(stops.slice(0, Math.max(currentIndex, 0)).findLast((s) => s.groups.length > 0));
    const nextStop = $derived(stops.slice(currentIndex + 1).find((s) => s.groups.length > 0));

    const label = (stop: Stop) => (stop === UNKNOWN_YEAR ? "Год неизвестен" : String(stop));

    let machineElement = $state<HTMLElement>();
    let trackElement = $state<HTMLDivElement>();
    const pressed = (parent?: HTMLElement) => parent?.querySelector<HTMLElement>('[aria-pressed="true"]');

    // Keeps the chosen year in the middle when the scale is wider than the
    // screen; scrollIntoView() would also move the page.
    $effect(() => {
        selected;
        const stopElement = pressed(trackElement);
        if (!trackElement || !stopElement) return;
        trackElement.scrollLeft = stopElement.offsetLeft - (trackElement.clientWidth - stopElement.offsetWidth) / 2;
    });

    // A second click on the chosen year shows all years again.
    const toggle = (stop: Stop) => (selected = selected === stop ? null : stop);

    // The arrows, Home and End move the choice, from the focused year when
    // none is chosen.
    async function onKeydown(e: KeyboardEvent) {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const from = selected === null ? ((e.target as HTMLElement).dataset.stop ?? "") : String(selected);
        const index = stops.findIndex((s) => String(s.stop) === from);
        const filled = (s: { groups: number[] }) => s.groups.length > 0;
        const targets: Record<string, { stop: Stop } | undefined> = {
            ArrowLeft: stops.slice(0, Math.max(index, 0)).findLast(filled),
            ArrowRight: stops.slice(index + 1).find(filled),
            Home: stops.find(filled),
            End: stops.findLast(filled),
        };
        if (!(e.key in targets)) return;
        e.preventDefault();
        const target = targets[e.key];
        if (!target) return;
        selected = target.stop;
        await tick();
        pressed(machineElement)?.focus({ preventScroll: true });
    }
</script>

{#snippet clearButton()}
    <button type="button" class="clear" title="Снять отбор по году" onclick={() => (selected = null)}
        ><span aria-hidden="true">✕</span> Показать все годы</button
    >
{/snippet}

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section class="machine" class:active={selected !== null} aria-label="Машина времени" bind:this={machineElement} onkeydown={onKeydown}>
    <div class="top">
        <h2>Машина времени</h2>
        <ul class="legend" aria-label="Цвета точек">
            {#each GROUPS as group (group.name)}
                <li><span class="swatch" style:background={group.color}></span>{group.name}</li>
            {/each}
        </ul>
        {#if selected === null}
            <span class="note">точка — программа, щелчок по году — отбор</span>
        {:else}
            {@render clearButton()}
        {/if}
    </div>

    <div class="track" bind:this={trackElement}>
        {#each years as { stop, groups, gap, long } (stop)}
            {#if gap}
                <span class="gap" title="В каталоге нет программ за {gap}">{long ? gap : ""}</span>
            {/if}
            {@const r = radius(groups.length)}
            <button
                type="button"
                class="stop"
                aria-pressed={stop === selected}
                aria-label="{label(stop)}, программ: {groups.length}"
                title="{label(stop)}, программ: {groups.length}"
                data-stop={stop}
                disabled={groups.length === 0 && stop !== selected}
                onclick={() => toggle(stop)}
            >
                <span class="bubble">
                    <svg width={r * 2} height={r * 2} viewBox="{-r} {-r} {r * 2} {r * 2}" aria-hidden="true">
                        <circle class="shell" r={r - 1} />
                        {#each groups as group, i (i)}
                            {@const p = dot(i)}
                            <circle cx={p.x} cy={p.y} r={DOT_RADIUS} fill={GROUPS[group].color} />
                        {/each}
                    </svg>
                </span>
                <span class="year">{stop}</span>
                <span class="count">{groups.length || ""}</span>
            </button>
        {/each}
    </div>

    {#if unknown}
        <button
            type="button"
            class="unknown"
            aria-pressed={selected === UNKNOWN_YEAR}
            data-stop={UNKNOWN_YEAR}
            disabled={unknown.groups.length === 0 && selected !== UNKNOWN_YEAR}
            onclick={() => toggle(UNKNOWN_YEAR)}
        >
            <span>Год неизвестен <span class="count">{unknown.groups.length}</span></span>
            <span class="dots" aria-hidden="true">
                {#each unknown.groups as group, i (i)}
                    <span style:background={GROUPS[group].color}></span>
                {/each}
            </span>
        </button>
    {/if}
</section>

{#if selected !== null}
    <header class="year-header">
        <button
            type="button"
            class="jump"
            disabled={!previousStop}
            onclick={() => previousStop && (selected = previousStop.stop)}>← {previousStop ? label(previousStop.stop) : ""}</button
        >
        <h2 aria-live="polite">
            {label(selected)}
            <small>программ: {current?.groups.length ?? 0}</small>
        </h2>
        <button type="button" class="jump" disabled={!nextStop} onclick={() => nextStop && (selected = nextStop.stop)}
            >{nextStop ? label(nextStop.stop) : ""} →</button
        >
        <!-- On phones, where the scale with its own button is hidden. -->
        <div class="phone-clear">{@render clearButton()}</div>
    </header>
{/if}

<style>
    .machine {
        margin-top: 1em;
        background: #14181c;
        color: #e8eaed;
        border-radius: 12px;
        overflow: hidden;
    }
    /* A chosen year: the panel is outlined and offers to clear it. */
    .machine.active {
        outline: 3px solid #ffcc00;
    }
    .clear {
        margin-left: auto;
        padding: 5px 14px;
        border: none;
        border-radius: 6px;
        background: #ffcc00;
        color: black;
        font: inherit;
        font-size: 14px;
        font-weight: bold;
        white-space: nowrap;
        cursor: pointer;
    }
    .clear:hover {
        background: #ffe066;
    }
    .clear:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 2px;
    }
    .phone-clear {
        display: none;
    }
    .top,
    .legend {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0.3em 1.2em;
    }
    .top {
        align-items: center;
        /* The height of the button, with the padding, so that
           choosing a year moves nothing. */
        min-height: 42px;
        padding: 10px 16px 0;
        font-size: 0.8em;
    }
    .top h2 {
        margin: 0;
        font-size: 1.25em;
    }
    .legend {
        margin: 0;
        padding: 0;
        list-style: none;
    }
    .swatch {
        display: inline-block;
        width: 9px;
        height: 9px;
        margin-right: 6px;
        border-radius: 50%;
    }
    .note {
        margin-left: auto;
        color: #a3abb3;
    }
    .track {
        position: relative;
        display: flex;
        align-items: flex-end;
        overflow-x: auto;
        padding: 8px 12px 12px;
    }
    /* Auto margins centre the row and, unlike justify-content, keep its
       start reachable when it is wider than the screen. */
    .track > :global(:first-child) {
        margin-left: auto;
    }
    .track > :global(:last-child) {
        margin-right: auto;
    }
    .stop {
        flex: none;
        display: flex;
        flex-direction: column;
        align-items: center;
        box-sizing: border-box;
        min-width: 36px;
        padding: 6px 1px;
        border: none;
        border-radius: 8px;
        background: none;
        color: inherit;
        font: inherit;
        cursor: pointer;
    }
    .stop:hover:not(:disabled) {
        background: #222930;
    }
    .stop:focus-visible,
    .unknown:focus-visible {
        outline: 2px solid #fff;
        outline-offset: -2px;
    }
    .stop:disabled {
        cursor: default;
        color: #78818a;
    }
    .bubble {
        display: flex;
        align-items: center;
        min-height: 70px;
    }
    .bubble svg {
        display: block;
    }
    .shell {
        fill: #1e252b;
        stroke: #48525c;
    }
    .stop[aria-pressed="true"] .shell {
        stroke: #ffcc00;
        stroke-width: 3;
    }
    .year {
        margin-top: 4px;
        padding: 1px 3px;
        border-radius: 4px;
        font-size: 0.85em;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
    }
    .stop[aria-pressed="true"] .year {
        background: #ffcc00;
        color: black;
        font-weight: bold;
    }
    .count {
        min-height: 1.3em;
        color: #a3abb3;
        font-size: 0.75em;
    }
    .gap {
        flex: none;
        min-width: 8px;
        margin: 0 2px 52px;
        padding-bottom: 3px;
        border-bottom: 1px dashed #5b6670;
        color: #a3abb3;
        font-size: 0.68em;
        white-space: nowrap;
    }

    .unknown {
        display: flex;
        align-items: center;
        gap: 16px;
        width: 100%;
        padding: 10px 16px;
        border: none;
        border-top: 1px solid #2c343b;
        background: none;
        color: inherit;
        font: inherit;
        font-size: 0.85em;
        text-align: left;
        white-space: nowrap;
        cursor: pointer;
    }
    .unknown:hover:not(:disabled) {
        background: #222930;
    }
    .unknown:disabled {
        cursor: default;
        color: #78818a;
    }
    .unknown[aria-pressed="true"] {
        box-shadow: inset 0 0 0 2px #ffcc00;
        border-radius: 0 0 12px 12px;
    }
    .dots {
        display: flex;
        flex-wrap: wrap;
        align-content: center;
        gap: 3px;
        /* Three rows, so that filtering doesn't move the list below. */
        min-height: 30px;
    }
    .dots span {
        width: 8px;
        height: 8px;
        border-radius: 50%;
    }

    .year-header {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 0.5em;
        margin-top: 1em;
    }
    .year-header h2 {
        margin: 0;
        font-size: 1.8em;
        text-align: center;
    }
    .year-header small {
        display: block;
        color: #666;
        font-size: 0.45em;
        font-weight: normal;
    }
    .jump {
        justify-self: start;
        padding: 6px 12px;
        border: 1px solid #bbb;
        border-radius: 6px;
        background: white;
        color: #333;
        font: inherit;
        font-size: 0.9em;
        cursor: pointer;
    }
    .jump:nth-of-type(2) {
        justify-self: end;
    }
    .jump:disabled {
        visibility: hidden;
    }
    /* Phones get no scale, only the chosen year (from a link). */
    @media (max-width: 700px) {
        .machine {
            display: none;
        }
        .year-header h2 {
            font-size: 1.3em;
        }
        .year-header small {
            font-size: 0.65em;
        }
        .phone-clear {
            display: block;
            grid-column: 1 / -1;
            text-align: center;
        }
    }
</style>
