<script lang="ts">
    import { computerOfFile } from "#lib/core/rk86_computers.js";
    import { file_ext } from "#lib/core/rk86_file_parser.js";
    import { RK86_EXTENSIONS } from "#lib/core/rk86_file_emit.js";
    import { downloadAs } from "#lib/web/download_as";

    // "Скачать" asks for the tape format in a small menu under the button;
    // a format other than the file's own is converted in the browser.
    let {
        name,
        buttonClass = "",
        theme = "light",
    }: {
        name: string;
        buttonClass?: string;
        theme?: "light" | "dark";
    } = $props();

    let open = $state(false);
    let root = $state<HTMLSpanElement>();
    let menu = $state<HTMLDivElement>();

    const sourceExt = $derived(file_ext(name).toLowerCase());
    // The file's own format first.
    // A program of another computer doesn't run on the RK: no RK tape formats for it.
    const formats = $derived(
        computerOfFile(name) ? [sourceExt, "bin"] : [sourceExt, ...RK86_EXTENSIONS.filter((ext) => ext !== sourceExt)],
    );

    $effect(() => {
        name;
        open = false;
    });

    // The menu goes to the top layer (popover), so a dialog's overflow
    // does not clip it; it is placed under the button, or above it when
    // there is no room below.
    let menuStyle = $state("");

    $effect(() => {
        if (!open || !menu || !root) return;
        menu.showPopover?.();
        const button = root.getBoundingClientRect();
        const height = menu.offsetHeight;
        const below = button.bottom + 4 + height <= window.innerHeight;
        const top = below ? button.bottom + 4 : Math.max(4, button.top - 4 - height);
        const left = Math.min(button.left, window.innerWidth - menu.offsetWidth - 4);
        menuStyle = `top: ${top}px; left: ${left}px;`;
        menu.querySelector("button")?.focus();
    });

    function onWindowChange() {
        if (open) open = false;
    }

    function onWindowPointerdown(e: PointerEvent) {
        if (open && root && !root.contains(e.target as Node)) open = false;
    }

    function onKeydown(e: KeyboardEvent) {
        if (!open) return;
        if (e.key === "Escape") {
            // Only the menu closes, not the dialog around it.
            e.preventDefault();
            e.stopPropagation();
            open = false;
            root?.querySelector<HTMLButtonElement>(".download-toggle")?.focus();
        } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            e.stopPropagation();
            const items = [...(menu?.querySelectorAll("button") ?? [])];
            const index = items.indexOf(document.activeElement as HTMLButtonElement);
            const next = (index + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
            items[next]?.focus();
        } else if (e.key === "Enter" || e.key === " ") {
            // Keep Enter for the menu item, not the surrounding list.
            e.stopPropagation();
        }
    }

    function choose(ext: string) {
        open = false;
        downloadAs(name, ext);
    }
</script>

<svelte:window onpointerdown={onWindowPointerdown} onresize={onWindowChange} onscroll={onWindowChange} />

<!-- svelte-ignore a11y_no_static_element_interactions -->
<span class="download {theme}" bind:this={root} onkeydown={onKeydown}>
    <button
        type="button"
        class="download-toggle {buttonClass}"
        aria-haspopup="menu"
        aria-expanded={open}
        title="Сохранить файл в выбранном формате"
        onclick={() => (open = !open)}>Скачать ▾</button
    >
    {#if open}
        <div class="menu" role="menu" popover="manual" style={menuStyle} bind:this={menu}>
            <div class="menu-title">Формат файла</div>
            {#each formats as ext (ext)}
                <button type="button" role="menuitem" onclick={() => choose(ext)}>
                    .{ext}{#if ext === sourceExt}<span class="native">исходный</span>{/if}
                </button>
            {/each}
        </div>
    {/if}
</span>

<style>
    .download {
        position: relative;
        display: inline-flex;
    }
    .menu {
        position: fixed;
        inset: auto;
        margin: 0;
        z-index: 30;
        min-width: 9em;
        padding: 4px;
        border-radius: 6px;
        display: flex;
        flex-direction: column;
        font-size: 0.85rem;
        font-family: inherit;
    }
    .menu-title {
        padding: 2px 8px 4px;
        font-size: 0.85em;
    }
    .menu button {
        display: flex;
        justify-content: space-between;
        gap: 1em;
        padding: 4px 8px;
        border: none;
        border-radius: 4px;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
    }
    .native {
        font-size: 0.85em;
        opacity: 0.6;
    }
    .light .menu {
        background: white;
        color: #333;
        border: 1px solid #ccc;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
    }
    .light .menu-title {
        color: #888;
    }
    .light .menu button:hover,
    .light .menu button:focus-visible {
        background: #eee;
        outline: none;
    }
    .dark .menu {
        background: #333;
        color: white;
        border: 1px solid #666;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
    }
    .dark .menu-title {
        color: #999;
    }
    .dark .menu button:hover,
    .dark .menu button:focus-visible {
        background: #555;
        outline: none;
    }
</style>
