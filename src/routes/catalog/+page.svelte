<script lang="ts">
    import { resolve } from "$app/paths";
    import { staticUrl } from "#lib/static_url";
    import type { CatalogEntry } from "#lib/catalog_data";
    import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();
    const catalog = $derived(data.catalog);

    const hex4 = (n: number) => n.toString(16).toUpperCase().padStart(4, "0");

    let filter = $state("");

    const filtered = $derived(
        filter.length < 2
            ? catalog
            : catalog.filter(
                  (e) =>
                      e.name.toLowerCase().includes(filter.toLowerCase()) ||
                      e.title.toLowerCase().includes(filter.toLowerCase()) ||
                      e.description.toLowerCase().includes(filter.toLowerCase()),
              ),
    );

    let searchElement = $state<HTMLInputElement>();

    const quickFilters =["игра", "бейсик", "тетрис", "xonix", "ассемблер", "микрон", "тест"];

    let zoomImages = $state<string[]>([]);
    let zoomIndex = $state(0);

    function openZoom(entry: CatalogEntry, index: number) {
        zoomImages = entry.screenshots.map((s) => `${resolve('/catalog')}/${entry.name}/${s}`);
        zoomIndex = index;
    }

    function closeZoom() {
        zoomImages = [];
    }

    function zoomNav(dir: number) {
        if (zoomImages.length === 0) return;
        zoomIndex = (zoomIndex + dir + zoomImages.length) % zoomImages.length;
    }

    // "/" jumps to the search field (unless already typing in a field),
    // Esc clears it. Both are off while the screenshot overlay is open.
    function onWindowKeydown(e: KeyboardEvent) {
        if (zoomImages.length > 0 || e.ctrlKey || e.metaKey || e.altKey) return;
        const target = e.target as HTMLElement | null;
        const typing = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable;
        if (e.key === "/" && !typing) {
            e.preventDefault();
            searchElement?.focus();
            searchElement?.select();
        } else if (e.key === "Escape" && filter) {
            e.preventDefault();
            filter = "";
        }
    }

    let overlayEl = $state<HTMLDivElement>();
    $effect(() => { if (zoomImages.length > 0) overlayEl?.focus(); });
</script>

<svelte:window onkeydown={onWindowKeydown} />

<svelte:head>
    <style>
        html { scrollbar-gutter: stable; }
        body { background-color: white; color: #333; }
    </style>
</svelte:head>

<main>
    <h1 id="top">Каталог программ для Радио-86РК</h1>
    <div class="sticky-header">
        <div class="search-bar">
            <!-- svelte-ignore a11y_autofocus -->
            <span class="search-box">
                <input type="text" placeholder="Поиск..." bind:value={filter} bind:this={searchElement} autofocus />
                {#if filter}
                    <button
                        type="button"
                        class="clear-button"
                        aria-label="Очистить поиск"
                        title="Очистить"
                        onclick={() => {
                            filter = "";
                            searchElement?.focus();
                        }}>×</button
                    >
                {/if}
            </span>
            <span class="quick-filters">
                {#each quickFilters as qf}
                    <button type="button" class="filter-btn" class:active={filter === qf} onclick={() => (filter = filter === qf ? "" : qf)}
                        >{qf}</button
                    >
                {/each}
            </span>
        </div>
        <p class="dimmed">
            Найдено: {filtered.length} из {catalog.length}
        </p>
    </div>

    {#each filtered as entry}
        <div class="card">
            <div class="card-info">
                <h2>{@html entry.title}</h2>
                {#if entry.description}
                    <p class="description">{@html entry.description}</p>
                {/if}
                <hr />
                <table class="meta">
                    <tbody>
                        <tr><td>Файл:</td><td>{entry.name}</td></tr>
                        <tr><td>Адреса и длина:</td><td>{hex4(entry.start)}—{hex4(entry.end)}, {hex4(entry.size)}</td></tr>
                        <tr><td>Стартовый адрес:</td><td>{hex4(entry.entry)}</td></tr>
                        <tr><td>Контрольная сумма:</td><td>{hex4(entry.checkSum)}</td></tr>
                        <tr><td>Маркер E6:</td><td>{entry.leadingE6 ? "есть" : "нет"}</td></tr>
                    </tbody>
                </table>
                <div class="actions">
                    <a class="run-btn" href="{resolve('/')}?run={entry.name}" target="_blank" rel="noopener">Запустить</a>
                    <a class="load-btn" href="{resolve('/')}?load={entry.name}" target="_blank" rel="noopener">Загрузить</a>
                    <a class="download-btn" href={staticUrl(`files/${entry.name}`)} download={entry.name} target="_blank" rel="noopener">Скачать</a>
                    <a class="top-btn" href="#top">В начало</a>
                </div>
            </div>
            <div class="card-screens">
                {#if entry.screenshots.length > 0}
                    {#each entry.screenshots as screenshot, si}
                        <!-- svelte-ignore a11y_click_events_have_key_events -->
                        <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
                        <img
                            class="screen"
                            src="{resolve('/catalog')}/{entry.name}/{screenshot}"
                            alt="{entry.name} скриншот"
                            loading="lazy"
                            onclick={() => openZoom(entry, si)}
                        />
                    {/each}
                {:else}
                    <span class="dimmed">Нет скриншотов</span>
                {/if}
            </div>
        </div>
    {/each}
</main>

{#if zoomImages.length > 0}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <div
        class="overlay"
        bind:this={overlayEl}
        onclick={closeZoom}
        onkeydown={(e) => {
            if (e.key === "Escape") {
                e.stopPropagation();
                closeZoom();
            }
            else if (e.key === "ArrowLeft") zoomNav(-1);
            else if (e.key === "ArrowRight") zoomNav(1);
        }}
        tabindex="-1"
        role="dialog"
    >
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
        <img src={zoomImages[zoomIndex]} alt="Увеличенный скриншот" onclick={(e) => { e.stopPropagation(); zoomNav(1); }} />
        {#if zoomImages.length > 1}
            <div class="zoom-counter">{zoomIndex + 1} / {zoomImages.length}</div>
        {/if}
    </div>
{/if}

<style>
    main {
        max-width: 96vw;
        margin: 0 auto;
        padding: 1em 0;
        font-family: sans-serif;
        color: #333;
    }
    h1 {
        margin-bottom: 0.5em;
    }
    /* The search field, quick filters and the count stay on screen while scrolling. */
    .sticky-header {
        position: sticky;
        top: 0;
        z-index: 10;
        background: white;
        padding: 0.5em 0;
        border-bottom: 1px solid #eee;
    }
    .sticky-header .dimmed {
        margin: 0.5em 0 0;
    }
    .search-bar {
        display: flex;
        align-items: center;
        gap: 1em;
        flex-wrap: wrap;
    }
    .search-bar input {
        padding: 6px 12px;
        font-size: 1em;
        border: 1px solid #ccc;
        border-radius: 4px;
        width: 20em;
        padding-right: 28px;
    }
    .search-box {
        position: relative;
        display: inline-flex;
        align-items: center;
    }
    .clear-button {
        position: absolute;
        right: 4px;
        width: 22px;
        height: 22px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: #999;
        font-size: 18px;
        line-height: 1;
        cursor: pointer;
    }
    .clear-button:hover {
        background: #eee;
        color: #333;
    }
    .quick-filters {
        display: flex;
        gap: 4px;
        flex-wrap: wrap;
    }
    .filter-btn {
        background: #eee;
        border: 1px solid #ccc;
        border-radius: 4px;
        padding: 4px 8px;
        cursor: pointer;
        font-size: 0.85em;
    }
    .filter-btn.active {
        background: #333;
        color: white;
    }
    .dimmed {
        color: #999;
        font-size: 0.85em;
    }
    .card {
        display: flex;
        gap: 1em;
        background: #eee;
        border-radius: 12px;
        padding: 1em;
        margin-bottom: 1em;
    }
    .card:hover {
        background: #ddd;
    }
    .card-info {
        flex: 0 0 55%;
        min-width: 0;
    }
    .card-info h2 {
        margin: 0 0 0.3em 0;
        font-size: 1.1em;
    }
    .description {
        margin: 0.3em 0;
        font-size: 0.9em;
        color: #555;
    }
    /* <pre> in a title or description (commands) stays inside the sentence. */
    h2 :global(pre),
    .description :global(pre) {
        display: inline;
        margin: 0;
    }
    .description :global(a) {
        color: inherit;
        text-decoration: underline;
        text-underline-offset: 2px;
    }
    hr {
        border: none;
        border-top: 1px solid #ccc;
        margin: 0.5em 0;
    }
    .meta {
        font-size: 0.85em;
    }
    .meta td:first-child {
        color: #888;
        padding-right: 0.5em;
    }
    .actions {
        margin-top: 0.5em;
        display: flex;
        gap: 8px;
    }
    .run-btn,
    .load-btn,
    .download-btn {
        display: inline-block;
        padding: 4px 12px;
        border-radius: 4px;
        text-decoration: none;
        font-size: 0.85em;
    }
    .run-btn {
        background: #4a9;
        color: white;
    }
    .load-btn {
        background: #68b;
        color: white;
    }
    .download-btn {
        background: #888;
        color: white;
    }
    .top-btn {
        background: transparent;
        color: #333;
        margin-left: auto;
    }
    .card-screens {
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        align-content: start;
        align-items: start;
    }
    .screen {
        height: 150px;
        width: auto;
        border-radius: 4px;
        cursor: pointer;
    }
    .screen:hover {
        outline: 2px solid #333;
    }
    .overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        cursor: pointer;
    }
    .overlay img {
        max-width: 90vw;
        max-height: 90vh;
        cursor: pointer;
    }
    .zoom-counter {
        position: absolute;
        bottom: 1em;
        color: white;
        opacity: 0.6;
        font-size: 0.9em;
    }
</style>
