<script lang="ts">
    import { onMount, tick } from "svelte";
    import { replaceState } from "$app/navigation";
    import { resolve } from "$app/paths";
    import { staticUrl } from "#lib/static_url";
    import type { CatalogEntry } from "#lib/catalog_data";
    import { COMPUTERS, computerById, RK86 } from "#lib/core/rk86_computers";
    import { catalogCategories } from "#lib/catalog_categories";
    import type { PageData } from "./$types";
    import DownloadButton from "../DownloadButton.svelte";
    import LiveView, { canRunLive } from "../LiveView.svelte";
    import TimeMachine, { UNKNOWN_YEAR, stopOf, type Stop } from "./TimeMachine.svelte";

    let { data }: { data: PageData } = $props();
    const catalog = $derived(data.catalog);

    const hex4 = (n: number) => n.toString(16).toUpperCase().padStart(4, "0");
    const stripTags = (html: string) => html.replace(/<[^>]*>/g, " ");

    // Search ignores case, ё/е and the alphabet: both the query and the text
    // are also compared transliterated, so "tetris" finds «Тетрис» and
    // "xonix" finds «Ксоникс».
    const TRANSLIT: Record<string, string> = {
        а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ж: "zh", з: "z", и: "i", й: "i",
        к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u",
        ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e",
        ю: "yu", я: "ya",
    };
    const normalize = (text: string) => text.toLowerCase().replaceAll("ё", "е");
    const translit = (text: string) =>
        [...text]
            .map((c) => TRANSLIT[c] ?? c)
            .join("")
            .replace(/x/g, "ks")
            .replace(/[cq]/g, "k")
            .replace(/w/g, "v");

    const searchIndex = $derived(
        new Map(
            catalog.map((e) => {
                const text = normalize(`${e.name} ${stripTags(e.title)} ${stripTags(e.description)} ${e.origin?.computer ?? ""} ${e.computer ?? ""}`);
                return [e.name, { text, latin: translit(text) }];
            }),
        ),
    );

    function matches(entry: CatalogEntry, words: string[]) {
        const index = searchIndex.get(entry.name)!;
        return words.every((w) => index.text.includes(w) || index.latin.includes(translit(w)));
    }

    // Sorting by title ignores the "Игра" prefix and quotes, so games are
    // listed by their names.
    const titleKey = (e: CatalogEntry) =>
        normalize(stripTags(e.title))
            .replace(/^игр[аы]\s+/, "")
            .replace(/[«»"'“”]/g, "")
            .trim();

    // The computer whose programs are listed; EVERY_COMPUTER mixes them.
    const RK = RK86.name;
    const EVERY_COMPUTER = "*";
    const computerOf = (e: CatalogEntry) => e.computer ?? RK;
    const computers = $derived([RK, ...new Set(catalog.flatMap((e) => e.computer ?? []))]);
    let computer = $state(RK);

    let filter = $state("");
    let category = $state("");
    // The computer a program was written for; ANY_ORIGIN is every ported one.
    const ANY_ORIGIN = "*";
    let origin = $state("");
    let sort = $state<"catalog" | "title" | "year">("catalog");
    let view = $state<"full" | "compact">("compact");
    // The year chosen in «Машина времени», null for all of them.
    let year = $state<Stop | null>(null);

    const words = $derived(normalize(filter).split(/\s+/).filter(Boolean));
    const found = $derived(words.length === 0 ? catalog : catalog.filter((e) => matches(e, words)));
    const onComputer = (list: CatalogEntry[], name: string) =>
        name === EVERY_COMPUTER ? list : list.filter((e) => computerOf(e) === name);
    const ofComputer = $derived(onComputer(catalog, computer));
    const searched = $derived(onComputer(found, computer));

    // Only the RK has programs that came from other computers.
    function chooseComputer(name: string) {
        computer = name;
        if (name !== RK && name !== EVERY_COMPUTER) origin = "";
        if (year !== null && !onComputer(catalog, name).some((e) => stopOf(e) === year)) year = null;
    }
    const inCategory = (e: CatalogEntry) => !category || e.category === category;
    const inOrigin = (e: CatalogEntry) =>
        !origin || (origin === ANY_ORIGIN ? e.origin !== undefined : e.origin?.computer === origin);
    const inYear = (e: CatalogEntry) => year === null || stopOf(e) === year;
    // What the scale of years shows: everything but the choice of the year.
    const ofAllYears = $derived(searched.filter((e) => inCategory(e) && inOrigin(e)));
    const filtered = $derived.by(() => {
        const list = ofAllYears.filter(inYear);
        if (sort === "catalog") return list;
        // The programs without a year come last.
        if (sort === "year") return [...list].sort((a, b) => (a.year ?? 9999) - (b.year ?? 9999));
        return [...list].sort((a, b) => titleKey(a).localeCompare(titleKey(b), "ru"));
    });
    const countByCategory = $derived.by(() => {
        const counts = new Map<string, number>();
        for (const e of searched) if (inOrigin(e) && inYear(e)) counts.set(e.category, (counts.get(e.category) ?? 0) + 1);
        return counts;
    });
    // The computers, those with the most programs first.
    const origins = $derived.by(() => {
        const counts = new Map<string, number>();
        for (const { origin } of catalog) if (origin) counts.set(origin.computer, (counts.get(origin.computer) ?? 0) + 1);
        return [...counts].sort((a, b) => b[1] - a[1]).map(([computer]) => computer);
    });
    const countByOrigin = $derived.by(() => {
        const counts = new Map<string, number>([[ANY_ORIGIN, 0]]);
        for (const e of searched) {
            if (!e.origin || !inCategory(e) || !inYear(e)) continue;
            for (const key of [ANY_ORIGIN, e.origin.computer]) counts.set(key, (counts.get(key) ?? 0) + 1);
        }
        return counts;
    });

    // The programs of the computer shown that were ported to the RK: they are in the
    // RK's list, not in this one.
    const GENITIVE: Record<string, string> = { Микроша: "«Микроши»", "Апогей БК-01": "«Апогея»" };
    const PORTED: Partial<Record<Intl.LDMLPluralRule, [string, string]>> = {
        one: ["программа", "перенесена"],
        few: ["программы", "перенесены"],
    };
    const ported = $derived.by(() => {
        const count = computer === RK ? 0 : catalog.filter((e) => e.origin?.computer === computer).length;
        const [noun, verb] = PORTED[new Intl.PluralRules("ru").select(count)] ?? ["программ", "перенесены"];
        return { count, text: `Ещё ${count} ${noun} ${GENITIVE[computer] ?? computer} ${verb} на Радио-86РК.` };
    });
    function showPorted() {
        const from = computer;
        filter = "";
        category = "";
        year = null;
        chooseComputer(RK);
        origin = from;
    }

    function resetFilters() {
        filter = "";
        category = "";
        origin = "";
        year = null;
        searchElement?.focus();
    }

    // The search, computer, category, origin, sort and year live in the URL (?q=, ?on=, ?cat=, ?from=, ?sort=, ?year=),
    // so a filtered list can be reloaded, bookmarked and shared. Read after
    // mount: the page is prerendered, so the URL is not known at build time.
    let mounted = $state(false);
    // Set once the #NAME link has been read (plain, not $state).
    let linkRead = false;
    const VIEW_KEY = "rk86:catalog:view";

    onMount(async () => {
        const params = new URLSearchParams(location.search);
        filter = params.get("q") ?? "";
        const cat = params.get("cat") ?? "";
        category = catalogCategories.includes(cat) ? cat : "";
        const on = params.get("on") ?? "";
        computer = on === "all" ? EVERY_COMPUTER : (computerById(on)?.name ?? RK);
        const from = params.get("from") ?? "";
        origin = from === ANY_ORIGIN || origins.includes(from) ? from : "";
        const order = params.get("sort");
        sort = order === "title" || order === "year" ? order : "catalog";
        try {
            if (localStorage.getItem(VIEW_KEY) === "full") view = "full";
        } catch {}
        const stop = params.get("year");
        if (stop) {
            const known = stop === UNKNOWN_YEAR ? stop : Number(stop);
            if (catalog.some((e) => stopOf(e) === known)) year = known;
        }
        const hashName = location.hash ? decodeURIComponent(location.hash.slice(1)) : "";
        const linked = catalog.find((e) => e.name === hashName);
        if (linked && computer !== EVERY_COMPUTER) computer = computerOf(linked);
        mounted = true;

        await tick();
        // A link to one program (#NAME) scrolls to its card once the list is
        // filtered as the URL says, and opens its details: the dialog in the
        // tile view, the «Информация» table in the full view.
        const target = hashName ? document.getElementById(hashName) : null;
        targetName = target ? hashName : "";
        linkRead = true;
        if (target) {
            target.scrollIntoView();
            const entry = catalog.find((e) => e.name === hashName);
            if (entry && view === "compact") infoEntry = entry;
            else if (entry) metaOpen = new Set([...metaOpen, entry.name]);
        } else if (matchMedia("(pointer: fine)").matches) searchElement?.focus({ preventScroll: true });
    });

    $effect(() => {
        if (!mounted) return;
        const url = new URL(location.href);
        const set = (key: string, value: string) => (value ? url.searchParams.set(key, value) : url.searchParams.delete(key));
        set("q", filter.trim());
        set("on", computer === RK ? "" : (COMPUTERS.find((c) => c.name === computer)?.id ?? "all"));
        set("cat", category);
        set("from", origin);
        set("sort", sort === "catalog" ? "" : sort);
        set("year", year === null ? "" : String(year));
        if (linkRead && !targetName) url.hash = "";
        if (url.href !== location.href) replaceState(url, {});
    });

    // Searching or picking a section ends the #NAME link: the outline goes
    // and the hash leaves the URL (in the effect above). linkRead only
    // gates the runs caused by filter or category changes.
    $effect(() => {
        filter;
        computer;
        category;
        origin;
        year;
        if (!linkRead) return;
        targetName = "";
    });

    $effect(() => {
        if (!mounted) return;
        try {
            localStorage.setItem(VIEW_KEY, view);
        } catch {}
    });

    let searchElement = $state<HTMLInputElement>();

    // The program the #NAME link points to gets an outline. CSS :target
    // misses it: the cards are rendered after mount (the saved view), when
    // the browser has already matched the hash.
    let targetName = $state("");

    // Cards whose file data (addresses, checksum) is shown, by «Информация».
    let metaOpen = $state(new Set<string>());

    function toggleMeta(name: string) {
        const next = new Set(metaOpen);
        if (!next.delete(name)) next.add(name);
        metaOpen = next;
    }

    function onHashChange() {
        targetName = location.hash ? decodeURIComponent(location.hash.slice(1)) : "";
    }

    // Screenshot viewer.
    let zoomEntry = $state<CatalogEntry | null>(null);
    let zoomIndex = $state(0);
    let zoomDialog = $state<HTMLDialogElement>();

    const shotUrl = (entry: CatalogEntry, shot: string) => `${resolve("/catalog")}/${entry.name}/${shot}`;

    // The "close" event of a <dialog> comes asynchronously, so its handlers
    // check the dialog is still closed before clearing (a quick reopen would
    // otherwise be emptied).
    // The viewer is a modal <dialog> like the tile details, so opened from
    // the details it lands on top of them; the browser returns focus to the
    // clicked screenshot on close.
    function openZoom(entry: CatalogEntry, index: number) {
        zoomEntry = entry;
        zoomIndex = index;
    }

    function closeZoom() {
        zoomDialog?.close();
    }

    // Set on load and on window resize: is the shown screenshot enlarged?
    let zoomUpscaled = $state(false);
    let zoomImage = $state<HTMLImageElement>();

    function measureZoom() {
        const image = zoomImage;
        if (!image || !image.naturalWidth) return;
        const scale = Math.min(image.clientWidth / image.naturalWidth, image.clientHeight / image.naturalHeight);
        zoomUpscaled = scale >= 1;
    }

    function zoomNav(dir: number) {
        if (!zoomEntry) return;
        const n = zoomEntry.screenshots.length;
        zoomIndex = (zoomIndex + dir + n) % n;
    }

    $effect(() => {
        if (zoomEntry && zoomDialog && !zoomDialog.open) zoomDialog.showModal();
    });

    // "/" jumps to the search field (unless already typing in a field),
    // Esc clears it. Both are off while the screenshot viewer is open.
    function onWindowKeydown(e: KeyboardEvent) {
        if (zoomEntry || infoEntry || e.ctrlKey || e.metaKey || e.altKey) return;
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

    // Tile details: the "i" button opens the description and file data in a
    // modal <dialog> (Esc, focus and the backdrop are handled natively).
    let infoEntry = $state<CatalogEntry | null>(null);
    let infoDialog = $state<HTMLDialogElement>();

    $effect(() => {
        if (infoEntry && infoDialog && !infoDialog.open) infoDialog.showModal();
    });

    // One "back to top" button, shown once the header has scrolled away.
    let scrolled = $state(false);
    function onWindowScroll() {
        scrolled = window.scrollY > 600;
    }

    // All programs open in one emulator tab, reused by later clicks, instead
    // of a new tab per click.
    const EMULATOR_TAB = "rk86-emulator";

    // Stable link to one program: the catalog without filters plus #NAME,
    // which scrolls to its card (and opens the details in the tile view).
    const programLink = (entry: CatalogEntry) =>
        new URL(`${resolve("/catalog")}#${encodeURIComponent(entry.name)}`, location.href).href;

    // "Поделиться" copies the link and says so on the button for a moment.
    // The other version of a game, from its details: the dialog moves to it.
    function openVersion(name: string) {
        const entry = catalog.find((e) => e.name === name);
        if (!entry) return;
        if (computer !== EVERY_COMPUTER) chooseComputer(computerOf(entry));
        if (view === "compact") infoEntry = entry;
        else tick().then(() => document.getElementById(name)?.scrollIntoView());
    }

    let copiedName = $state("");
    let copiedTimer: ReturnType<typeof setTimeout> | undefined;

    async function share(entry: CatalogEntry) {
        const link = programLink(entry);
        try {
            await navigator.clipboard.writeText(link);
        } catch {
            // No clipboard access (insecure origin, denied): let the user copy it.
            prompt("Ссылка на программу:", link);
            return;
        }
        copiedName = entry.name;
        clearTimeout(copiedTimer);
        copiedTimer = setTimeout(() => (copiedName = ""), 2000);
    }
</script>

<svelte:window onhashchange={onHashChange} onkeydown={onWindowKeydown} onscroll={onWindowScroll} onresize={measureZoom} />

<svelte:head>
    <title>Каталог программ — Радио-86РК</title>
    <style>
        html {
            scrollbar-gutter: stable;
        }
        body {
            background-color: white;
            color: #333;
        }
    </style>
</svelte:head>


{#snippet actions(entry: CatalogEntry, withDownload = true)}
    <a
        class="action run"
        href="{resolve('/')}?run={entry.name}"
        target={EMULATOR_TAB}
        title="Загрузить в эмулятор и сразу запустить">Запустить</a
    >
    <a
        class="action load"
        href="{resolve('/')}?load={entry.name}"
        target={EMULATOR_TAB}
        title="Только загрузить в память; запуск в Мониторе: G{hex4(entry.entry)}">Загрузить</a
    >
    {#if withDownload}
        <DownloadButton name={entry.name} buttonClass="action download" />
        <button
            type="button"
            class="action share"
            class:copied={copiedName === entry.name}
            title="Скопировать ссылку на эту программу"
            onclick={() => share(entry)}>{copiedName === entry.name ? "Ссылка скопирована ✓" : "Поделиться"}</button
        >
    {/if}
{/snippet}

<!-- The file name is a direct link to the file as it is. -->
{#snippet fileLink(entry: CatalogEntry)}
    <a class="file-link" href={staticUrl(`files/${entry.name}`)} download={entry.name} title="Скачать {entry.name} как есть"
        >{entry.name}</a
    >
{/snippet}

<!-- The computer the file runs on; «перенос»: an RK program that came from another computer. -->
{#snippet badge(entry: CatalogEntry)}
    {#if entry.computer}
        <span class="badge original" title="Работает на компьютере {entry.computer}">{entry.computer}</span>
    {:else if entry.origin}
        <span class="badge" title="Программа для Радио-86РК, написана для: {entry.origin.computer}">перенос: {entry.origin.computer}</span>
    {/if}
{/snippet}

{#snippet versions(entry: CatalogEntry)}
    {#each entry.versions ?? [] as name (name)}
        {@const other = catalog.find((e) => e.name === name)}
        {#if other}
            <p class="version">
                {other.computer && other.computer === entry.origin?.computer ? "Оригинал" : "Версия"}, {computerOf(other)}:
                <button type="button" class="link-button" onclick={() => openVersion(name)}>{name}</button>
            </p>
        {/if}
    {/each}
{/snippet}

{#snippet metaTable(entry: CatalogEntry)}
    <table>
        <tbody>
            {#if entry.year}
                <tr><td>Год:</td><td>{entry.year}</td></tr>
            {/if}
            <tr><td>Компьютер:</td><td>{computerOf(entry)}</td></tr>
            {#if entry.origin}
                <tr><td>Написана для:</td><td>{entry.origin.computer}</td></tr>
                {#if entry.origin.by || entry.origin.year}
                    <tr
                        ><td>Перенос на РК:</td><td>{[entry.origin.by, entry.origin.year].filter(Boolean).join(", ")}</td></tr
                    >
                {/if}
            {/if}
            <tr><td>Адреса и длина:</td><td>{hex4(entry.start)}—{hex4(entry.end)}, {hex4(entry.size)}</td></tr>
            <tr><td>Стартовый адрес:</td><td>{hex4(entry.entry)} (в Мониторе: G{hex4(entry.entry)})</td></tr>
            <tr><td>Контрольная сумма:</td><td>{hex4(entry.checkSum)}</td></tr>
            <tr><td>Маркер E6:</td><td>{entry.leadingE6 ? "есть" : "нет"}</td></tr>
        </tbody>
    </table>
{/snippet}

<main>
    <h1 id="top">Каталог программ для Радио-86РК, «Микроши» и «Апогея БК-01»</h1>
    <p class="help">
        <b>Запустить</b> — загрузить программу в эмулятор и сразу запустить.
        <b>Загрузить</b> — только загрузить в память; запустить её потом можно командой Монитора <code>G</code> с
        адресом из карточки.
        <b>Скачать</b> — сохранить файл ленты в выбранном формате (имя файла в карточке — ссылка на исходный файл).
        <b>Поделиться</b> — скопировать ссылку на программу. Эмулятор открывается в соседней вкладке, одной на все программы.
    </p>

    <div class="computers segmented" role="group" aria-label="Компьютер">
        {#each [...computers, EVERY_COMPUTER] as name (name)}
            <button type="button" class:active={computer === name} aria-pressed={computer === name} onclick={() => chooseComputer(name)}
                >{name === EVERY_COMPUTER ? "Все" : name} <small>{onComputer(found, name).length}</small></button
            >
        {/each}
    </div>
    {#if ported.count > 0}
        <p class="ported">{ported.text} <button type="button" class="link-button" onclick={showPorted}>Показать</button></p>
    {/if}

    <div class="sticky-header">
        <div class="search-row">
            <!-- The count stays under the search field when the controls wrap. -->
            <div class="search-column">
                <span class="search-box">
                    <input
                        type="search"
                        placeholder="Название, автор, файл…  ( / )"
                        aria-label="Поиск по каталогу"
                        bind:value={filter}
                        bind:this={searchElement}
                    />
                    {#if filter}
                        <button
                            type="button"
                            class="clear-button"
                            aria-label="Очистить поиск"
                            title="Очистить (Esc)"
                            onclick={() => {
                                filter = "";
                                searchElement?.focus();
                            }}>×</button
                        >
                    {/if}
                </span>
                <p class="found">
                    Найдено: {filtered.length} из {ofComputer.length}
                    {#if filter || category || origin || year !== null}
                        · <button type="button" class="link-button" onclick={resetFilters}>сбросить</button>
                    {/if}
                </p>
            </div>
            <span class="view-controls">
                <label class="category-select">
                    <span class="visually-hidden">Раздел</span>
                    <select bind:value={category} title="Раздел">
                        <option value="">Все ({searched.filter((e) => inOrigin(e) && inYear(e)).length})</option>
                        {#each catalogCategories as cat (cat)}
                            <option value={cat}>{cat} ({countByCategory.get(cat) ?? 0})</option>
                        {/each}
                    </select>
                </label>
                {#if computer === RK || computer === EVERY_COMPUTER}
                <label>
                    <span class="visually-hidden">Откуда перенесена</span>
                    <select bind:value={origin} title="Для какого компьютера программа была написана сначала">
                        <option value="">Написанные для любого</option>
                        <option value={ANY_ORIGIN}>Перенесённые на РК ({countByOrigin.get(ANY_ORIGIN)})</option>
                        {#each origins as computer (computer)}
                            <option value={computer}>С компьютера: {computer} ({countByOrigin.get(computer) ?? 0})</option>
                        {/each}
                    </select>
                </label>
                {/if}
                <label>
                    <span class="visually-hidden">Порядок</span>
                    <select bind:value={sort} title="Порядок">
                        <option value="catalog">Похожие рядом</option>
                        <option value="title">По названию</option>
                        <option value="year">По году</option>
                    </select>
                </label>
                <span class="segmented" role="group" aria-label="Вид">
                    <button
                        type="button"
                        class:active={view === "compact"}
                        aria-pressed={view === "compact"}
                        onclick={() => (view = "compact")}>Плитки</button
                    >
                    <button type="button" class:active={view === "full"} aria-pressed={view === "full"} onclick={() => (view = "full")}
                        >Подробно</button
                    >
                </span>
            </span>
        </div>
    </div>

    <TimeMachine catalog={ofComputer} entries={ofAllYears} bind:selected={year} />

    {#if filtered.length === 0}
        <div class="empty-state">
            <p>
                Ничего не найдено{#if filter}&nbsp;по запросу «{filter}»{/if}{#if category}&nbsp;в разделе «{category}»{/if}{#if origin}&nbsp;для выбранного компьютера{/if}{#if year !== null}&nbsp;за выбранный год{/if}.
            </p>
            {#if (category || origin || year !== null) && searched.length > 0}
                <p>
                    Без отбора по разделу, компьютеру и году найдено: {searched.length}.
                    <button
                        type="button"
                        class="link-button"
                        onclick={() => {
                            category = "";
                            origin = "";
                            year = null;
                        }}>Показать</button
                    >
                </p>
            {/if}
            {#if computer !== EVERY_COMPUTER && found.length > searched.length}
                <p>
                    На других компьютерах найдено: {found.length - searched.length}.
                    <button type="button" class="link-button" onclick={() => chooseComputer(EVERY_COMPUTER)}>Показать</button>
                </p>
            {/if}
            <p>Попробуйте часть слова или другое написание: поиск понимает и кириллицу, и латиницу.</p>
            <button type="button" class="reset-button" onclick={resetFilters}>Показать все программы</button>
        </div>
    {/if}



    {#if view === "full"}
        {#each filtered as entry (entry.name)}
            <article class="card" class:targeted={entry.name === targetName} id={entry.name}>
                <div class="card-info">
                    <h2>
                        {@html entry.title}
                        {@render badge(entry)}
                        <a class="permalink" href="#{entry.name}" title="Ссылка на эту программу" aria-label="Ссылка на эту программу">#</a>
                    </h2>
                    {#if entry.description}
                        <div class="description">{@html entry.description}</div>
                    {/if}
                    {@render versions(entry)}
                    <div class="actions">{@render actions(entry)}</div>
                    <div class="meta">
                        <div>
                            {@render fileLink(entry)} · {entry.category} · {entry.size} байт ·
                            <button
                                type="button"
                                class="link-button meta-toggle"
                                aria-expanded={metaOpen.has(entry.name)}
                                onclick={() => toggleMeta(entry.name)}>Информация</button
                            >
                        </div>
                        {#if metaOpen.has(entry.name)}
                            {@render metaTable(entry)}
                        {/if}
                    </div>
                </div>
                <div class="card-screens">
                    {#each entry.screenshots as screenshot, si (screenshot)}
                        <button type="button" class="shot" title="Увеличить" onclick={() => openZoom(entry, si)}>
                            <img src={shotUrl(entry, screenshot)} alt="{stripTags(entry.title)}, экран {si + 1}" loading="lazy" />
                        </button>
                    {:else}
                        <span class="no-shots">Нет скриншотов</span>
                    {/each}
                </div>
            </article>
        {/each}
    {:else}
        <div class="tiles">
            {#each filtered as entry (entry.name)}
                <article class="tile" class:targeted={entry.name === targetName} id={entry.name}>
                    {#if entry.screenshots.length > 0}
                        <button
                            type="button"
                            class="shot"
                            title={entry.screenshots.length > 1 ? `Увеличить (скриншотов: ${entry.screenshots.length})` : "Увеличить"}
                            onclick={() => openZoom(entry, 0)}
                        >
                            <img src={shotUrl(entry, entry.screenshots[0])} alt="{stripTags(entry.title)}, экран" loading="lazy" />
                            {#if entry.screenshots.length > 1}
                                <span class="shot-count">1 / {entry.screenshots.length}</span>
                            {/if}
                        </button>
                    {:else}
                        <div class="shot placeholder">Нет скриншота</div>
                    {/if}
                    <h2>{@html entry.title}</h2>
                    {#if entry.computer || entry.origin}
                        <p class="tile-origin">{@render badge(entry)}</p>
                    {/if}
                    <div class="actions">
                        {@render actions(entry, false)}
                        <button
                            type="button"
                            class="info-button"
                            title="Подробнее"
                            aria-label="Подробнее: {stripTags(entry.title)}"
                            onclick={() => (infoEntry = entry)}>i</button
                        >
                    </div>
                </article>
            {/each}
        </div>
    {/if}
</main>

{#if scrolled}
    <a class="to-top" href="#top" title="В начало" aria-label="В начало">↑</a>
{/if}

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
    class="info-dialog"
    bind:this={infoDialog}
    aria-label={infoEntry ? stripTags(infoEntry.title) : undefined}
    onclose={() => {
        if (!infoDialog?.open) infoEntry = null;
    }}
    onclick={(e) => {
        if (e.target === infoDialog) infoDialog?.close();
    }}
>
    {#if infoEntry}
        <div class="info-body">
            <button type="button" class="info-close" aria-label="Закрыть" title="Закрыть (Esc)" onclick={() => infoDialog?.close()}
                >×</button
            >
            <h2>{@html infoEntry.title} {@render badge(infoEntry)}</h2>
            {#if infoEntry.description}
                <div class="description">{@html infoEntry.description}</div>
            {/if}
            {@render versions(infoEntry)}
            {#if canRunLive(infoEntry.name)}
                <LiveView
                    name={infoEntry.name}
                    poster={infoEntry.screenshots.length > 0 ? shotUrl(infoEntry, infoEntry.screenshots[0]) : undefined}
                />
            {/if}
            {#if infoEntry.screenshots.length > 0}
                {@const entry = infoEntry}
                <div class="info-screens">
                    {#each entry.screenshots as screenshot, si (screenshot)}
                        <button type="button" class="shot" title="Увеличить" onclick={() => openZoom(entry, si)}>
                            <img src={shotUrl(entry, screenshot)} alt="{stripTags(entry.title)}, экран {si + 1}" loading="lazy" />
                        </button>
                    {/each}
                </div>
            {/if}
            <div class="actions">{@render actions(infoEntry)}</div>
            <div class="meta">
                <div>{@render fileLink(infoEntry)} · {infoEntry.category} · {infoEntry.size} байт</div>
                {@render metaTable(infoEntry)}
            </div>
        </div>
    {/if}
</dialog>

<!-- Click on the backdrop closes, on the picture shows the next one. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
    class="overlay"
    bind:this={zoomDialog}
    aria-label={zoomEntry ? `Скриншоты: ${stripTags(zoomEntry.title)}` : undefined}
    onclose={() => {
        if (!zoomDialog?.open) zoomEntry = null;
    }}
    onclick={closeZoom}
    onkeydown={(e) => {
        if (e.key === "ArrowLeft") zoomNav(-1);
        else if (e.key === "ArrowRight") zoomNav(1);
    }}
>
    {#if zoomEntry}
        <button type="button" class="zoom-close" aria-label="Закрыть" title="Закрыть (Esc)" onclick={closeZoom}>×</button>
        {#if zoomEntry.screenshots.length > 1}
            <button
                type="button"
                class="zoom-nav prev"
                aria-label="Предыдущий"
                title="Предыдущий (←)"
                onclick={(e) => {
                    e.stopPropagation();
                    zoomNav(-1);
                }}>‹</button
            >
            <button
                type="button"
                class="zoom-nav next"
                aria-label="Следующий"
                title="Следующий (→)"
                onclick={(e) => {
                    e.stopPropagation();
                    zoomNav(1);
                }}>›</button
            >
        {/if}
        <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
        <img
            bind:this={zoomImage}
            class:upscaled={zoomUpscaled}
            onload={measureZoom}
            src={shotUrl(zoomEntry, zoomEntry.screenshots[zoomIndex])}
            alt="{stripTags(zoomEntry.title)}, экран {zoomIndex + 1}"
            onclick={(e) => {
                e.stopPropagation();
                zoomNav(1);
            }}
        />
        <div class="zoom-caption">
            {@html zoomEntry.title}
            {#if zoomEntry.screenshots.length > 1}
                · {zoomIndex + 1} / {zoomEntry.screenshots.length}
            {/if}
        </div>
    {/if}
</dialog>

<style>
    main {
        max-width: 1200px;
        margin: 0 auto;
        padding: 1em 16px;
        font-family: sans-serif;
        color: #333;
    }
    h1 {
        margin: 0 0 0.3em;
        font-size: 1.6em;
    }
    .help {
        margin: 0 0 0.5em;
        font-size: 0.85em;
        color: #666;
    }
    .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
    }

    /* Search, categories and the count stay on screen while scrolling. */
    .sticky-header {
        /* One height for the search field, the dropdowns and the view switch. */
        --control-height: 36px;
        position: sticky;
        top: 0;
        z-index: 10;
        background: white;
        padding: 0.5em 0;
        border-bottom: 1px solid #e5e5e5;
    }
    .search-row {
        display: flex;
        align-items: flex-start;
        gap: 0.75em;
        flex-wrap: wrap;
    }
    .search-column {
        flex: 1 1 18em;
        min-width: 0;
    }
    .search-box {
        position: relative;
        display: flex;
        align-items: center;
    }
    .search-box input {
        width: 100%;
        height: var(--control-height);
        box-sizing: border-box;
        padding: 0 30px 0 12px;
        font-size: 1em;
        border: 1px solid #bbb;
        border-radius: 6px;
    }
    .search-box input::-webkit-search-cancel-button {
        display: none;
    }
    .clear-button {
        position: absolute;
        right: 4px;
        width: 24px;
        height: 24px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: #777;
        font-size: 18px;
        line-height: 1;
        cursor: pointer;
    }
    .clear-button:hover {
        background: #eee;
        color: #333;
    }
    .view-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5em;
        align-items: center;
    }
    select {
        height: var(--control-height);
        box-sizing: border-box;
        padding: 0 6px;
        border: 1px solid #bbb;
        border-radius: 6px;
        background: white;
        font-size: 0.85em;
    }
    .segmented {
        display: inline-flex;
        height: var(--control-height);
        box-sizing: border-box;
        border: 1px solid #bbb;
        border-radius: 6px;
        overflow: hidden;
    }
    .segmented button {
        border: none;
        background: white;
        height: 100%;
        padding: 0 10px;
        font-size: 0.85em;
        cursor: pointer;
    }
    .segmented button + button {
        border-left: 1px solid #bbb;
    }
    .segmented button.active {
        background: #333;
        color: white;
    }
    .found {
        margin: 0.5em 0 0;
        color: #666;
        font-size: 0.85em;
    }
    .link-button {
        border: none;
        background: none;
        padding: 0;
        color: #2a6496;
        text-decoration: underline;
        cursor: pointer;
        font: inherit;
    }
    .tile-origin {
        margin: 0;
        font-size: 0.8em;
    }
    .badge {
        color: #666;
        font-size: 0.95rem;
        font-weight: normal;
        white-space: nowrap;
    }
    .tile-origin .badge {
        font-size: inherit;
    }
    .badge.original {
        padding: 0.1em 0.5em;
        border-radius: 3px;
        background: #1f5f8b;
        color: white;
    }
    .version {
        margin: 0.5em 0;
    }
    .computers {
        flex-wrap: wrap;
        margin-bottom: 0.7em;
    }
    .ported {
        margin: 0 0 8px;
        color: #555;
        font-size: 0.9em;
    }
    .computers small {
        opacity: 0.7;
    }
    .empty-state {
        padding: 2em 0;
        color: #555;
    }
    .empty-state p {
        margin: 0 0 0.7em;
    }
    .reset-button {
        padding: 6px 14px;
        border: 1px solid #bbb;
        border-radius: 6px;
        background: #f5f5f5;
        cursor: pointer;
        font-size: 0.95em;
    }

    /* Full view: one card per program. */
    .card {
        display: flex;
        gap: 1em;
        background: #f3f3f3;
        border-radius: 12px;
        padding: 1em;
        margin-top: 1em;
        scroll-margin-top: 160px;
    }
    .card.targeted,
    .tile.targeted {
        outline: 3px solid #2e7d6b;
        outline-offset: 2px;
        animation: target-flash 1.2s ease-out 2;
    }
    @keyframes target-flash {
        0% {
            box-shadow: 0 0 0 10px rgba(46, 125, 107, 0.35);
        }
        100% {
            box-shadow: 0 0 0 0 rgba(46, 125, 107, 0);
        }
    }
    .card-info {
        flex: 1 1 55%;
        min-width: 0;
    }
    .card h2 {
        margin: 0 0 0.3em 0;
        font-size: 1.15em;
    }
    .permalink {
        color: #aaa;
        text-decoration: none;
        font-weight: normal;
        margin-left: 0.2em;
        visibility: hidden;
    }
    .card:hover .permalink,
    .permalink:focus {
        visibility: visible;
    }
    .permalink:hover {
        color: #333;
    }
    .description {
        margin: 0.3em 0;
        font-size: 0.9em;
        color: #444;
        line-height: 1.4;
    }
    /* <pre> in a title or description (commands) stays inside the sentence. */
    h2 :global(pre),
    .description :global(pre),
    .zoom-caption :global(pre) {
        display: inline;
        margin: 0;
    }
    /* Commands and parameters: slightly smaller, on a soft background that
       works on the grey card and the white dialog alike. */
    h2 :global(pre),
    .description :global(pre) {
        font-size: 0.88em;
        padding: 1px 5px;
        border-radius: 4px;
        background: rgba(0, 0, 0, 0.06);
    }
    .description :global(a) {
        color: inherit;
        text-decoration: underline;
        text-underline-offset: 2px;
    }
    .actions {
        margin-top: 0.6em;
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
    }
    .action {
        display: inline-block;
        padding: 5px 14px;
        border-radius: 6px;
        text-decoration: none;
        font-size: 0.9em;
        color: white;
    }
    .action:hover {
        filter: brightness(0.9);
    }
    .action.run {
        background: #2e7d6b;
    }
    .action.load {
        background: #3f6596;
    }
    .actions :global(.action) {
        display: inline-block;
        padding: 5px 14px;
        border: none;
        border-radius: 6px;
        font: inherit;
        font-size: 0.9em;
        line-height: normal;
        color: white;
        cursor: pointer;
    }
    .actions :global(.action:hover) {
        filter: brightness(0.9);
    }
    .actions :global(.action.download) {
        background: #666;
    }
    .action.share {
        background: white;
        color: #333;
        border: 1px solid #bbb;
        padding: 4px 13px;
    }
    .action.share.copied {
        background: #e6f4ea;
        border-color: #7cb98a;
        color: #1e6b34;
    }
    .file-link {
        color: inherit;
        text-decoration: underline;
        text-underline-offset: 2px;
    }
    .file-link:hover {
        color: #333;
    }
    .meta {
        margin-top: 0.6em;
        font-size: 0.8em;
        color: #666;
    }
    .meta-toggle[aria-expanded="true"] {
        text-decoration-style: dotted;
    }
    .meta table {
        margin-top: 0.3em;
    }
    .meta td:first-child {
        padding-right: 0.5em;
    }
    .card-screens {
        flex: 1 1 45%;
        min-width: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-content: start;
    }
    .shot {
        position: relative;
        padding: 0;
        border: none;
        background: black;
        border-radius: 4px;
        cursor: zoom-in;
        line-height: 0;
    }
    .shot img {
        height: 150px;
        width: auto;
        border-radius: 4px;
    }
    .shot:hover,
    .shot:focus-visible {
        outline: 2px solid #333;
        outline-offset: 1px;
    }
    .no-shots {
        color: #777;
        font-size: 0.85em;
    }

    /* Compact view: tiles with the first screenshot. */
    .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 12px;
        margin-top: 1em;
    }
    .tile {
        container-type: inline-size;
        display: flex;
        flex-direction: column;
        background: #f3f3f3;
        border-radius: 10px;
        padding: 8px;
        scroll-margin-top: 160px;
    }
    .tile .shot img,
    .tile .placeholder {
        width: 100%;
        height: auto;
        aspect-ratio: 936 / 600;
        object-fit: contain;
    }
    .tile .placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        background: #ddd;
        color: #777;
        font-size: 0.8em;
        line-height: 1.2;
        border-radius: 4px;
        cursor: default;
    }
    .tile h2 {
        font-size: 0.95em;
        margin: 0.5em 0 0;
        flex: 1;
    }
    .info-button {
        margin-left: auto;
        width: 26px;
        height: 26px;
        padding: 0;
        border: 1px solid #999;
        border-radius: 50%;
        background: white;
        color: #333;
        font: italic bold 14px Georgia, serif;
        cursor: pointer;
    }
    .info-button:hover {
        background: #333;
        color: white;
    }
    .info-dialog {
        margin: auto; /* Tailwind's reset sets margin: 0, which pins it to the corner */
        width: min(640px, calc(100vw - 32px));
        max-height: calc(100vh - 64px);
        padding: 0;
        border: none;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        font-family: sans-serif;
        color: #333;
    }
    .info-dialog::backdrop {
        background: rgba(0, 0, 0, 0.5);
    }
    .info-body {
        position: relative;
        padding: 1.2em 1.4em;
    }
    .info-body h2 {
        margin: 0 2em 0.4em 0;
        font-size: 1.15em;
    }
    .info-close {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 32px;
        height: 32px;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: #666;
        font-size: 22px;
        line-height: 1;
        cursor: pointer;
    }
    .info-close:hover {
        background: #eee;
        color: #333;
    }
    .info-screens {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 0.7em;
    }
    .info-screens .shot img {
        height: 90px;
    }
    .shot-count {
        position: absolute;
        right: 6px;
        bottom: 6px;
        padding: 2px 6px;
        border-radius: 4px;
        background: rgba(0, 0, 0, 0.65);
        color: white;
        font-size: 11px;
        line-height: 1.3;
    }
    .info-body .meta table {
        margin-top: 0.3em;
    }
    /* The tile's buttons and "i" stay on one row: in narrow tiles the
       buttons get tighter, and as a last resort their text is cut with "…". */
    .tile .actions {
        gap: 4px;
        flex-wrap: nowrap;
        align-items: center;
    }
    .tile .action {
        padding: 4px 8px;
        font-size: 0.8em;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .tile .info-button {
        flex-shrink: 0;
    }
    /* Two-column tiles on phones (about 160 px wide) still fit both
       buttons and "i" with these sizes. */
    @container (max-width: 200px) {
        .tile .actions {
            gap: 2px;
        }
        .tile .action {
            padding: 3px;
            font-size: 11px;
        }
        .tile .info-button {
            width: 20px;
            height: 20px;
            font-size: 11px;
        }
    }

    .to-top {
        position: fixed;
        right: 16px;
        bottom: 16px;
        z-index: 20;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: #333;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        font-size: 20px;
        opacity: 0.8;
    }
    .to-top:hover {
        opacity: 1;
    }

    /* Screenshot viewer. */
    /* A full-screen modal <dialog>: undo the dialog's default box. */
    .overlay {
        width: 100vw;
        height: 100vh;
        max-width: none;
        max-height: none;
        margin: 0;
        padding: 0;
        border: none;
        background: rgba(0, 0, 0, 0.85);
        cursor: zoom-out;
        outline: none;
    }
    .overlay[open] {
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .overlay::backdrop {
        background: transparent;
    }
    /* Every screenshot fills the same box, whatever its file size (some are
       saved at 468 px wide, most at 936 px). Enlarged ones keep sharp pixels;
       pixelated is left off when an image is shrunk, where it would drop
       pixel rows. */
    .overlay img {
        width: 90vw;
        height: 82vh;
        object-fit: contain;
        cursor: pointer;
    }
    .overlay img.upscaled {
        image-rendering: pixelated;
    }
    .zoom-close,
    .zoom-nav {
        position: absolute;
        border: none;
        background: rgba(255, 255, 255, 0.15);
        color: white;
        border-radius: 50%;
        width: 48px;
        height: 48px;
        font-size: 30px;
        line-height: 1;
        cursor: pointer;
    }
    .zoom-close:hover,
    .zoom-nav:hover {
        background: rgba(255, 255, 255, 0.3);
    }
    .zoom-close {
        top: 16px;
        right: 16px;
    }
    .zoom-nav.prev {
        left: 16px;
    }
    .zoom-nav.next {
        right: 16px;
    }
    .zoom-caption {
        position: absolute;
        bottom: 1em;
        left: 1em;
        right: 1em;
        text-align: center;
        color: white;
        opacity: 0.85;
        font-size: 0.9em;
    }

    /* Phones: the card stacks, screenshots scroll sideways. */
    @media (max-width: 700px) {
        h1 {
            font-size: 1.3em;
        }
        /* No button guide on phones, to keep the list close to the top. */
        .help {
            display: none;
        }
        .view-controls {
            flex-wrap: wrap;
        }
        .card {
            flex-direction: column;
            padding: 0.8em;
        }
        .card-screens {
            flex-wrap: nowrap;
            overflow-x: auto;
        }
        .shot img {
            height: 120px;
        }
        .permalink {
            visibility: visible;
        }
        .tiles {
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        }
        .zoom-nav {
            top: auto;
            bottom: 3em;
        }
    }
</style>
