<script lang="ts">
    import { GROUP_LABELS, detectMac, shortcutLabel, type Command } from "./commands";

    let { commands, onclose }: { commands: Command[]; onclose?: () => void } = $props();

    let dialog = $state<HTMLDialogElement>();
    let input = $state<HTMLInputElement>();
    let list = $state<HTMLDivElement>();
    let query = $state("");
    let selected = $state(0);
    let mac = $state(false);
    $effect(() => {
        mac = detectMac();
    });

    const results = $derived.by(() => {
        const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
        if (words.length === 0) return commands;
        return commands.filter((c) => {
            const haystack = `${c.label} ${GROUP_LABELS[c.group]} ${c.chip ?? ""} ${c.keywords ?? ""}`.toLowerCase();
            return words.every((w) => haystack.includes(w));
        });
    });

    $effect(() => {
        void selected;
        list?.querySelector(".selected")?.scrollIntoView({ block: "nearest" });
    });

    export function open() {
        if (dialog?.open) return;
        query = "";
        selected = 0;
        dialog?.showModal();
        setTimeout(() => input?.focus(), 0);
    }

    export function close() {
        dialog?.close();
    }

    export function isOpen(): boolean {
        return dialog?.open ?? false;
    }

    function run(c: Command | undefined) {
        if (!c || c.disabled) return;
        dialog?.close();
        c.run();
    }

    function onKeyDown(e: KeyboardEvent) {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            selected = Math.min(selected + 1, results.length - 1);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            selected = Math.max(selected - 1, 0);
        } else if (e.key === "Enter") {
            e.preventDefault();
            run(results[selected]);
        } else if (query === "" && e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
            // Empty search box: a bound letter runs its command right away,
            // so the old "Cmd/Ctrl+K, letter" habit keeps working. Space,
            // Cyrillic or any unbound character starts a search instead.
            const command = commands.find((c) => c.key === e.key.toLowerCase());
            if (command) {
                e.preventDefault();
                run(command);
            }
        }
    }
</script>

<dialog
    id="command-palette"
    bind:this={dialog}
    onclick={(e) => {
        if (e.target === e.currentTarget) dialog?.close();
    }}
    onclose={() => onclose?.()}
>
    <div class="palette">
        <input
            bind:this={input}
            bind:value={query}
            oninput={() => (selected = 0)}
            onkeydown={onKeyDown}
            type="text"
            placeholder="Буква — команда сразу · пробел или кириллица — поиск"
            spellcheck="false"
            autocomplete="off"
        />
        <div class="results" bind:this={list}>
            {#each results as c, i (c.id)}
                <button
                    type="button"
                    class="row"
                    class:selected={i === selected}
                    disabled={c.disabled}
                    tabindex={-1}
                    onpointermove={() => (selected = i)}
                    onclick={() => run(c)}
                >
                    <span class="row-icon">{#if c.icon}<img src={c.icon} alt="" />{/if}</span>
                    <span class="row-label">{c.label}</span>
                    <span class="row-group">{GROUP_LABELS[c.group]}</span>
                    <span class="row-check">{c.active ? "✓" : ""}</span>
                    <span class="row-key" class:hotkey={!c.key && c.hotkey}>{c.key ? c.key.toUpperCase() : (c.hotkey ?? "")}</span>
                </button>
            {:else}
                <div class="empty">Ничего не найдено</div>
            {/each}
        </div>
        <div class="footer">
            <span>↑↓ выбрать · Enter выполнить · Esc закрыть</span>
            <span>{shortcutLabel("", mac).trim()} — открыть/закрыть</span>
        </div>
    </div>
</dialog>

<style>
    #command-palette {
        position: fixed;
        top: 12vh;
        left: 50%;
        translate: -50% 0;
        margin: 0;
        padding: 0;
        width: min(560px, 92vw);
        background: #1e1e1e;
        color: #eee;
        border: 1px solid #444;
        border-radius: 8px;
        outline: none;
        box-shadow: 0 16px 48px rgba(0, 0, 0, 0.7);
    }
    #command-palette::backdrop {
        background-color: rgba(0, 0, 0, 0.5);
    }
    .palette {
        display: flex;
        flex-direction: column;
        font-family: sans-serif;
        font-size: 0.9rem;
    }
    input {
        all: unset;
        padding: 12px 14px;
        border-bottom: 1px solid #333;
        font-size: 1rem;
    }
    input::placeholder {
        color: #777;
    }
    .results {
        max-height: 60vh;
        overflow-y: auto;
        padding: 4px;
    }
    .row {
        all: unset;
        box-sizing: border-box;
        width: 100%;
        display: grid;
        grid-template-columns: 1.5em 1fr auto 1em minmax(1.5em, auto);
        align-items: center;
        gap: 10px;
        padding: 6px 10px;
        border-radius: 4px;
        cursor: pointer;
    }
    .row.selected {
        background: #2f4f7a;
    }
    .row:disabled {
        opacity: 0.4;
        cursor: not-allowed;
    }
    .row-icon img {
        width: 1.5em;
        height: 1.5em;
        display: block;
    }
    .row-group {
        color: #888;
        font-size: 0.8em;
    }
    .row-check {
        color: #ffcc00;
        text-align: center;
    }
    .row-key {
        font-family: monospace;
        text-align: center;
        background: #ffcc00;
        color: black;
        border-radius: 3px;
    }
    .row-key.hotkey {
        padding: 0 4px;
        background: #444;
        color: #eee;
    }
    .row-key:empty {
        background: none;
    }
    .empty {
        padding: 12px;
        color: #888;
    }
    .footer {
        display: flex;
        justify-content: space-between;
        padding: 6px 12px;
        border-top: 1px solid #333;
        color: #777;
        font-size: 0.75rem;
    }
</style>
