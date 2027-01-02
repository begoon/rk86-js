<script lang="ts">
    import type { Snippet } from "svelte";
    import { GROUPS, commandShortcut, detectMac, type Command } from "./commands";

    let {
        commands,
        links,
        center,
        trailing,
    }: {
        commands: Command[];
        // Text links right after the icon groups.
        links?: Snippet;
        center?: Snippet;
        trailing?: Snippet;
    } = $props();

    let openMenu = $state<string | null>(null);
    let mac = $state(false);
    $effect(() => {
        mac = detectMac();
    });

    const groups = $derived(
        GROUPS.map((g) => {
            const items = commands.filter((c) => c.group === g.id);
            return { ...g, items, quick: items.filter((c) => c.quick) };
        }),
    );
    const chips = $derived(commands.filter((c) => c.chip));

    function tip(c: Command): string {
        const shortcut = commandShortcut(c, mac);
        return shortcut ? `${c.label}   ${shortcut}` : c.label;
    }

    function run(c: Command) {
        if (c.disabled) return;
        openMenu = null;
        c.run();
    }

    function toggleMenu(id: string) {
        openMenu = openMenu === id ? null : id;
    }

    function onWindowPointerDown(e: PointerEvent) {
        if (!openMenu) return;
        if ((e.target as HTMLElement).closest(".menu")) return;
        openMenu = null;
    }

    function onWindowKeyDown(e: KeyboardEvent) {
        if (openMenu && e.key === "Escape") {
            e.preventDefault();
            e.stopImmediatePropagation();
            openMenu = null;
        }
    }
</script>

<svelte:window onpointerdowncapture={onWindowPointerDown} onkeydowncapture={onWindowKeyDown} />

{#snippet iconButton(c: Command)}
    <button
        type="button"
        class="icon-button"
        class:active={c.active}
        class:flashing={c.flash}
        disabled={c.disabled}
        tabindex={-1}
        aria-label={c.label}
        data-tip={tip(c)}
        onclick={() => run(c)}
    >
        <img class="icon" src={c.icon} alt="" />
    </button>
{/snippet}

{#snippet menuPanel(items: Command[])}
    <div class="menu-panel" role="menu">
        {#each items as c (c.id)}
            <button
                type="button"
                role="menuitem"
                class="menu-item"
                disabled={c.disabled}
                tabindex={-1}
                onclick={() => run(c)}
            >
                <span class="menu-icon">
                    {#if c.icon}<img src={c.icon} alt="" />{/if}
                </span>
                <span class="menu-label">{c.label}</span>
                <span class="menu-check">{c.active ? "✓" : ""}</span>
                <span class="menu-key">{commandShortcut(c, mac)}</span>
            </button>
        {/each}
    </div>
{/snippet}

<div class="toolbar">
        {#each groups as g (g.id)}
            <div class="group">
                {#each g.quick as c (c.id)}
                    {@render iconButton(c)}
                {/each}
                <div class="menu">
                    <button
                        type="button"
                        class="icon-button group-trigger"
                        class:open={openMenu === g.id}
                        class:compact={g.quick.length > 0}
                        class:flashing={g.items.some((c) => c.flash && !c.quick)}
                        tabindex={-1}
                        aria-label={g.label}
                        data-tip={g.label}
                        onclick={() => toggleMenu(g.id)}
                    >
                        {#if g.quick.length === 0}
                            <img class="icon" src={g.icon} alt="" />
                        {/if}
                        <span class="caret">▾</span>
                    </button>
                    {#if openMenu === g.id}
                        {@render menuPanel(g.items)}
                    {/if}
                </div>
            </div>
        {/each}

    {@render links?.()}

    <div class="center">{@render center?.()}</div>

    <div class="chips">
        {@render trailing?.()}
        {#each chips as c (c.id)}
            <button
                type="button"
                class="chip"
                class:on={c.active}
                tabindex={-1}
                data-tip={tip(c)}
                onclick={() => run(c)}
            >
                {c.chip}
            </button>
        {/each}
    </div>
</div>

<style>
    .toolbar {
        display: flex;
        align-items: center;
        gap: 4px;
        width: 100%;
        min-width: 0;
    }
    .group {
        display: flex;
        align-items: center;
        gap: 2px;
        padding: 0 6px;
        border-left: 1px solid #333;
    }
    .group:first-child {
        border-left: none;
    }
    .menu {
        position: relative;
        display: flex;
    }
    .icon {
        width: 2em;
        height: 2em;
        vertical-align: middle;
    }
    .icon-button,
    .chip,
    .menu-item {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
    }
    .icon-button {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 2px;
        border-radius: 6px;
    }
    .icon-button:hover:not(:disabled),
    .icon-button.open {
        background: #2a2a2a;
    }
    .icon-button.active {
        outline: 2px solid white;
        outline-offset: -2px;
    }
    .icon-button.flashing {
        outline: 2px solid #4cf;
        outline-offset: -2px;
    }
    .icon-button:disabled {
        opacity: 0.35;
        cursor: not-allowed;
    }
    .group-trigger {
        gap: 1px;
        color: #aaa;
    }
    .group-trigger.compact {
        align-self: stretch;
        padding: 0 3px;
    }
    .caret {
        font-size: 0.9em;
    }

    .menu-panel {
        position: absolute;
        top: calc(100% + 4px);
        left: 0;
        z-index: 1500;
        min-width: 300px;
        display: flex;
        flex-direction: column;
        padding: 4px;
        background: #1e1e1e;
        border: 1px solid #444;
        border-radius: 6px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
    }
    .menu-item {
        display: grid;
        grid-template-columns: 1.5em 1fr 1em auto;
        align-items: center;
        gap: 8px;
        padding: 5px 8px;
        border-radius: 4px;
        color: #eee;
        font-family: sans-serif;
        font-size: 0.8rem;
        white-space: nowrap;
    }
    .menu-item:hover:not(:disabled) {
        background: #2f4f7a;
    }
    .menu-item:disabled {
        opacity: 0.4;
        cursor: not-allowed;
    }
    .menu-icon img {
        width: 1.5em;
        height: 1.5em;
        display: block;
    }
    .menu-check {
        color: #ffcc00;
        text-align: center;
    }
    .menu-key {
        font-family: monospace;
        color: #888;
        padding-left: 12px;
    }

    .center {
        flex: 1;
        display: flex;
        justify-content: center;
    }
    .chips {
        display: flex;
        align-items: center;
        gap: 4px;
    }
    .chip {
        position: relative;
        padding: 2px 6px;
        border: 1px solid #444;
        border-radius: 4px;
        color: #777;
        font-family: monospace;
        font-size: 0.75rem;
    }
    .chip:hover {
        border-color: #888;
        color: #ccc;
    }
    .chip.on {
        background: white;
        border-color: white;
        color: black;
    }

    /* Tooltip right under the hovered control instead of a distant hint. */
    [data-tip]:hover::after {
        content: attr(data-tip);
        position: absolute;
        top: calc(100% + 6px);
        left: 50%;
        translate: -50% 0;
        z-index: 2000;
        padding: 3px 7px;
        border-radius: 4px;
        background: white;
        color: black;
        font-family: sans-serif;
        font-size: 0.75rem;
        white-space: pre;
        pointer-events: none;
    }
    /* Edge groups: anchor the tooltip to the screen side so it is not
     * clipped by the viewport. */
    .group:first-child [data-tip]:hover::after {
        left: 0;
        translate: none;
    }
    .chips [data-tip]:hover::after {
        left: auto;
        right: 0;
        translate: none;
    }
    .menu:has(.menu-panel) [data-tip]::after {
        display: none;
    }
</style>
