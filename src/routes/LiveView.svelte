<script module lang="ts">
    import { computerOfFile } from "#lib/core/rk86_computers.js";
    import { staticUrl } from "#lib/static_url";

    // The <radio86-emulator> bundle (static/radio86-emulator.js, built by
    // vite.config.ts) is loaded on the first live view, not imported: with
    // bundleStrategy "inline" an import would land in every page.
    let componentLoaded: Promise<void> | undefined;

    function loadComponent(): Promise<void> {
        componentLoaded ??= new Promise<void>((resolve, reject) => {
            if (customElements.get("radio86-emulator")) return resolve();
            const script = document.createElement("script");
            script.type = "module";
            script.src = staticUrl("radio86-emulator.js");
            script.onload = () => customElements.whenDefined("radio86-emulator").then(() => resolve());
            script.onerror = () => {
                componentLoaded = undefined;
                script.remove();
                reject(new Error("radio86-emulator.js не загрузился"));
            };
            document.head.append(script);
        });
        return componentLoaded;
    }

    // Monitor ROMs and font/character data load but don't run; the component is
    // always a Radio-86RK.
    export const canRunLive = (name: string) => !computerOfFile(name) && !/^(mon.*|chars|rk_font)\.bin$/i.test(name);
</script>

<script lang="ts">
    interface Emulator extends HTMLElement {
        paused: boolean;
        setPaused(paused: boolean): void;
    }

    // A live emulator running one catalog file, started on click. Only one
    // runs at a time where it is used (a dialog): each instance is a full
    // CPU loop, and it stops when this component is removed.
    // autostart: start at once instead of showing the poster button (used
    // where a button already asked for the live view).
    let { name, poster, autostart = false }: { name: string; poster?: string; autostart?: boolean } = $props();

    let phase = $state<"idle" | "loading" | "running" | "error">("idle");
    let paused = $state(false);
    let host = $state<HTMLDivElement>();
    let emulator: Emulator | undefined;

    async function start() {
        phase = "loading";
        try {
            await loadComponent();
        } catch {
            phase = "error";
            return;
        }
        if (!host) return;
        const element = document.createElement("radio86-emulator") as Emulator;
        element.setAttribute("focusable", "");
        element.setAttribute("files-path", staticUrl("files/"));
        element.setAttribute("file", name);
        host.replaceChildren(element);
        emulator = element;
        paused = false;
        phase = "running";
        // Keys go to the emulator once it has focus.
        element.focus({ preventScroll: true });
    }

    function togglePause() {
        if (!emulator) return;
        paused = !paused;
        emulator.setPaused(paused);
        emulator.focus({ preventScroll: true });
    }

    // A fresh emulator: works for snapshots too, which restartProgram()
    // can't replay.
    function restart() {
        void start();
    }

    function stop() {
        emulator?.remove();
        emulator = undefined;
        phase = "idle";
    }

    // A new file: back to the poster (the old emulator stops), or straight
    // to the new file with autostart.
    $effect(() => {
        void name;
        if (autostart && host) void start();
        return stop;
    });
</script>

<div class="live" class:running={phase === "running"}>
    <div class="screen" bind:this={host}></div>
    {#if phase !== "running"}
        <button type="button" class="start" onclick={start} disabled={phase === "loading"} title="Запустить программу прямо здесь">
            {#if poster}<img src={poster} alt="" />{/if}
            <span class="label">
                {#if phase === "loading"}Загрузка…{:else if phase === "error"}Не удалось загрузить эмулятор — ещё раз?{:else}▶ Живой просмотр{/if}
            </span>
        </button>
    {:else}
        <div class="controls">
            <span class="hint">Клавиатура работает после щелчка по экрану</span>
            <button type="button" onclick={togglePause}>{paused ? "Продолжить" : "Пауза"}</button>
            <button type="button" onclick={restart}>Сначала</button>
            <button type="button" onclick={stop}>Стоп</button>
        </div>
    {/if}
</div>

<style>
    .live {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .screen:empty {
        display: none;
    }

    /* The emulator draws at 1:1 machine pixels; fit it to the width. */
    .screen :global(radio86-emulator) {
        display: block;
        outline: 2px solid #ccc;
        background: black;
    }
    .screen :global(radio86-emulator:focus) {
        outline-color: #2a2;
    }
    .screen :global(radio86-emulator > div) {
        width: 100% !important;
    }
    .screen :global(radio86-emulator canvas) {
        width: 100%;
        height: auto;
    }

    .start {
        position: relative;
        display: grid;
        place-items: center;
        min-height: 120px;
        padding: 0;
        border: 1px solid #ccc;
        border-radius: 4px;
        background: #111;
        cursor: pointer;
        overflow: hidden;
    }
    .start img {
        display: block;
        width: 100%;
        height: auto;
        opacity: 0.45;
        image-rendering: pixelated;
    }
    .start .label {
        position: absolute;
        padding: 6px 14px;
        border-radius: 4px;
        background: rgb(0 0 0 / 0.7);
        color: #fff;
        font-size: 1.05em;
    }
    .start:hover .label,
    .start:focus-visible .label {
        background: #2a7a2a;
    }
    .start:disabled {
        cursor: progress;
    }

    .controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
    }
    .controls .hint {
        flex: 1;
        color: #777;
        font-size: 0.85em;
    }
    .controls button {
        padding: 3px 10px;
        border: 1px solid #bbb;
        border-radius: 4px;
        background: #f4f4f4;
        color: #222;
        font: inherit;
        font-size: 0.9em;
        cursor: pointer;
    }
    .controls button:hover {
        background: #e8e8e8;
    }
</style>
