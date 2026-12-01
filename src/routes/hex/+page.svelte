<script lang="ts">
    import { onMount, tick } from "svelte";
    import { saveAs } from "$lib/web/saver";
    import { character, hex, type Cpu, type Encoding } from "$lib/hexview/decode";
    import { rkHeader, restore, sample, save, uniqueName, type DataRegion, type Entry } from "$lib/hexview/library";

    import { assemblySource, codeRows, operandPreview } from "$lib/hexview/listing";

    let entries = $state.raw<Entry[]>([]);
    let active = $state("sample");
    let file = $derived(entries.find(e => e.id === active) ?? entries[0]);
    const modes = ["Hex", "Disassembly", "Asm"] as const;
    let mode = $derived(file?.mode ?? "Hex");
    let width = $state("16");
    let panelWidth = $state(800);
    let columns = $derived(width === "Fit" ? Math.max(1, Math.floor((panelWidth - 106) / 36)) : Number(width));
    let address = $state(0);
    let selected = $state(0);
    let back = $state<number[]>([]);
    let forward = $state<number[]>([]);
    let editing = $state<number | null>(null);
    let draft = $state("");
    let originalByte = 0;
    let message = $state("");
    let storageError = $state("");
    let filesOpen = $state(false);
    let picker: HTMLInputElement;
    let end = $derived(Math.min(file.bytes.length, file.offset + 65536 - file.base));
    let header = $derived(rkHeader(file.bytes));
    const rowHeight = 24;
    let pane: HTMLDivElement = $state()!;
    let panelHeight = $state(480);
    let scrollTop = $state(0);
    let boundary = $derived(file.offset + address - file.base);

    let selection = $state<{start: number | null} | null>(null);
    let prompt = $derived(selection && (selection.start === null ? "Click the start address." : "Click the end address."));
    let code = $derived(mode !== "Hex" ? codeRows(file, end, boundary, selection?.start) : []);
    let assemblyCheck = $state("");
    $effect(() => {
        if (mode !== "Asm" || file.cpu !== "8080") return;
        const current = file;
        const mappedEnd = end;
        const sourceRows = code;
        let cancelled = false;
        assemblyCheck = "Checking with asm8…";
        import("$lib/hexview/verify-assembly").then(({verifyAssembly}) => {
            if (cancelled) return;
            assemblyCheck = verifyAssembly(assemblySource(current, mappedEnd, sourceRows),
                current.base, current.bytes.subarray(current.offset, mappedEnd));
        }).catch(() => {
            if (!cancelled) assemblyCheck = "Could not load asm8.";
        });
        return () => { cancelled = true; };
    });
    let tableColumns = $derived(mode === "Asm" ? 2 : mode === "Hex" ? 3 : 5);
    let rowCount = $derived(mode === "Hex" ? Math.ceil((end - file.offset) / columns) : code.length);
    let first = $derived(Math.min(rowCount, Math.max(0, Math.floor(scrollTop / rowHeight) - 5)));
    let limit = $derived(Math.min(rowCount, first + Math.ceil(panelHeight / rowHeight) + 12));
    function listingRow(index: number) {
        const row = mode === "Hex"
            ? {pos: file.offset + index * columns, length: columns, tokens: [], region: undefined}
            : code[index];
        const bytes = file.bytes.subarray(row.pos, Math.min(end, row.pos + row.length));
        return {...row, bytes};
    }
    let rows = $derived.by(() => Array.from({length: limit - first}, (_, i) => listingRow(first + i)));

    function persist() {
        try { save(entries, active); storageError = ""; }
        catch { storageError = "Browser storage is unavailable or full. Changes are only in this tab."; }
    }
    const themeKey = "rk86.hexview.theme";
    let dark = $state(false);
    function toggleTheme() {
        dark = !dark;
        try { localStorage.setItem(themeKey, dark ? "dark" : "light"); }
        catch { /* Keep the selected theme for this tab. */ }
    }
    onMount(() => {
        try { dark = localStorage.getItem(themeKey) === "dark"; }
        catch { /* Light is the default when storage is unavailable. */ }
        try {
            const saved = restore();
            if (saved?.entries.length) {
                entries = saved.entries;
                const current = entries.find(e => e.id === saved.active) ?? entries[0];
                active = current.id;
                reset(current.base);
            } else {
                entries = [sample()];
                persist();
            }
        } catch {
            entries = [sample()];
            storageError = "Could not read the stored file library.";
        }
    });
    function reset(base: number) {
        selection = null;
        address = selected = base;
        if (pane) pane.scrollTop = 0;
        back = []; forward = []; editing = null; message = "";
    }
    function update(patch: Partial<Entry>) {
        entries = entries.map(e => e.id === active ? {...e, ...patch} : e);
        persist();
    }
    function selectAddress(pos: number) {
        if (!selection) return;
        const start = selection.start;
        if (start !== null && pos <= start) {
            message = "The end address must be after the start.";
            return;
        }
        if (file.regions.some(region => region.start <= pos && region.end >= (start ?? pos))) {
            message = "That range overlaps an existing data region.";
            return;
        }
        message = "";
        if (start === null) {
            selection = {start: pos};
        } else {
            update({regions: [...file.regions, {start, end: pos}].sort((a, b) => a.start - b.start)});
            selection = null;
        }
    }
    function convertToCode(region?: DataRegion) {
        if (!region || selection || !window.confirm("Convert back to code?")) return;
        if (boundary >= region.start && boundary <= region.end) address = file.base;
        update({regions: file.regions.filter(r => r.start !== region.start)});
    }
    function openEntry(entry: Entry) {
        active = entry.id; reset(entry.base); filesOpen = false; persist();
    }
    function downloadEntry(entry: Entry) {
        saveAs(new Blob([entry.bytes.slice()], {type: "application/octet-stream"}), entry.name);
    }
    function downloadListing() {
        if (mode === "Asm") {
            saveAs(new Blob([assemblySource(file, end, code)], {type: "text/plain;charset=utf-8"}), file.name + ".asm");
            return;
        }
        const lines = Array.from({length: rowCount}, (_, index) => {
            const {pos, bytes, tokens, region} = listingRow(index);
            const addr = hex(file.base + pos - file.offset, 4);
            const byteText = Array.from(bytes, byte => hex(byte)).join(" ");
            const chars = Array.from(bytes, byte => character(byte, file.encoding)).join("");
            if (mode === "Hex") return [addr, byteText, chars].join("\t") + "\n";

            const slots = region ? 16 : file.cpu === "Z80" ? 4 : 3;
            const prefix = addr + "  " + byteText.padEnd(3 * slots - 1) + "  ";
            if (region) return prefix + chars + "\n";
            const assembly = tokens.map(token => token.text).join("");
            const preview = operandPreview(file, end, tokens).text;
            const instruction = preview ? assembly.padEnd(16) + "  " + preview : assembly;
            return prefix + chars.padEnd(slots) + "  " + instruction + "\n";
        });
        const suffix = mode === "Hex" ? ".hex.lst" : ".lst";
        saveAs(new Blob([lines.join("")], {type: "text/plain;charset=utf-8"}), file.name + suffix);
    }
    function deleteEntry(entry: Entry) {
        if (!window.confirm('Delete “' + entry.name + '” from stored files?')) return;
        entries = entries.filter(e => e.id !== entry.id);
        if (!entries.length) entries = [sample()];
        if (active === entry.id) {
            active = entries[0].id;
            reset(entries[0].base);
        }
        persist();
    }
    const maxFileBytes = 0x10000 + 1014;
    async function load(input?: File) {
        if (!input) return;
        if (input.size > maxFileBytes) {
            message = input.name + " exceeds the " + maxFileBytes.toLocaleString() + "-byte file limit.";
            return;
        }
        try {
            const bytes = new Uint8Array(await input.arrayBuffer());
            const entry: Entry = {...sample(), id: crypto.randomUUID(), name: uniqueName(input.name, entries), bytes};
            entries = [...entries, entry]; openEntry(entry);
        } catch { message = "Could not load " + input.name; }
    }
    function navigate(target: number) {
        if (!Number.isInteger(target) || target < file.base || target >= file.base + end - file.offset) {
            message = "Address outside the mapped file."; return;
        }
        if (target !== address || selected !== target) { back.push(selected); forward = []; }
        position(target);
    }
    async function position(target: number) {
        address = selected = target; editing = null; message = "";
        await tick();
        const row = mode === "Hex" ? Math.floor((target - file.base) / columns) : code.findIndex(row => boundary === row.pos || (boundary > row.pos && boundary < row.pos + row.length));
        pane.scrollTop = Math.max(0, row) * rowHeight;
    }
    function historyMove(source: number[], destination: number[]) {
        const target = source.pop();
        if (target !== undefined) { destination.push(selected); position(target); }
    }
    function changeMap(offset: number, base: number) {
        if (!Number.isInteger(offset) || offset < 0 || offset > file.bytes.length ||
            !Number.isInteger(base) || base < 0 || base > 65535) {
            message = "Enter a valid file offset and 16-bit load address."; return;
        }
        update({offset, base}); reset(base);
    }
    function saveByte(pos: number, byte: number) {
        const bytes = file.bytes.slice();
        bytes[pos] = byte;
        update({bytes});
    }
    function edit(pos: number, input: HTMLInputElement) {
        if (!/^[0-9a-f]{0,2}$/i.test(input.value)) {
            input.value = draft;
            return;
        }
        draft = input.value;
        if (draft.length) saveByte(pos, parseInt(draft, 16));
    }
    function focusEditor(node: HTMLInputElement) { node.focus(); node.select(); }
    function parseAddress(value: string) {
        return /^[0-9a-f]{1,4}$/i.test(value.trim()) ? parseInt(value, 16) : NaN;
    }
</script>

<svelte:head><title>Hex view · RK86</title></svelte:head>
<svelte:window onkeydown={e => {if (e.key === "Escape" && selection) {selection = null; message = "";}}} ondragover={e => e.preventDefault()} ondrop={e => { e.preventDefault(); load(e.dataTransfer?.files[0]); }} />
<div class="viewer" class:dark>
<main>
    <nav aria-label="Viewer controls">
        <button onclick={() => picker.click()}>Load file…</button>
        <input hidden type="file" bind:this={picker} onchange={() => {load(picker.files?.[0]); picker.value = "";}} />
        <button aria-expanded={filesOpen} onclick={() => filesOpen = !filesOpen}>Files</button>
        {#if entries.length}
            {#each modes as choice}
                <button aria-pressed={mode === choice} onclick={() => {selection = null; update({mode: choice}); position(selected);}}>{choice === "Disassembly" ? "Code" : choice}</button>
            {/each}
            {#if mode === "Hex"}<select aria-label="Bytes per row" bind:value={width}>{#each ["8","16","32","Fit"] as w}<option>{w}</option>{/each}</select>{/if}
            {#if mode === "Disassembly"}
                <button aria-pressed={!!selection} disabled={selection?.start != null || end - file.offset < 2}
                    onclick={() => {selection = selection ? null : {start: null}; message = "";}}>Data</button>
            {/if}
            <button aria-label="Back" title="Back" disabled={!back.length} onclick={() => historyMove(back,forward)}>&lt;&lt;</button>
            <button aria-label="Forward" title="Forward" disabled={!forward.length} onclick={() => historyMove(forward,back)}>&gt;&gt;</button>
            <form onsubmit={e => {e.preventDefault(); navigate(parseAddress(String(new FormData(e.currentTarget).get("address"))));}}>
                <input name="address" aria-label="Go to hexadecimal address" placeholder="Address" maxlength="4" /><button>Go</button>
            </form>
            <button onclick={downloadListing}>Download</button>
            <button class="theme" aria-label="Dark mode" aria-pressed={dark}
                title={dark ? "Switch to light mode" : "Switch to dark mode"} onclick={toggleTheme}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
                    {#if dark}
                        <circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
                    {:else}
                        <path d="M20.5 14.1A8.7 8.7 0 0 1 9.9 3.5 8.8 8.8 0 1 0 20.5 14.1Z"/>
                    {/if}
                </svg>
            </button>
            <span class="range">{file.bytes.length} bytes · {end > file.offset ? hex(file.base,4) + "–" + hex(file.base+end-file.offset-1,4) : "Empty range"}</span>
        {/if}
    </nav>
    {#if filesOpen}
        <section class="library" aria-label="Stored files">
            {#each entries as e (e.id)}
                <div class="file-row"><button onclick={() => openEntry(e)}><strong>{e.name}</strong><span>{e.bytes.length} bytes · {hex(e.base,4)} · skip {e.offset} · {e.encoding} · {e.cpu}</span></button>
                    <button aria-label={"Download " + e.name} title={"Download " + e.name} onclick={() => downloadEntry(e)}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>
                        </svg>
                    </button>
                    <button class="delete" aria-label={"Delete " + e.name} title={"Delete " + e.name} onclick={() => deleteEntry(e)}>×</button>
                </div>
            {/each}
        </section>
    {/if}
    {#if entries.length}
    <section class="settings" aria-label="File settings">
        <label>Name<input value={file.name} onchange={e => {
            const name = uniqueName(e.currentTarget.value.trim() || file.name, entries.filter(item => item.id !== active));
            e.currentTarget.value = name; update({name});
        }} /></label>
        <label>File offset<input class="address-field" type="number" min="0" max={file.bytes.length} value={file.offset} onchange={e => {
            changeMap(e.currentTarget.valueAsNumber, file.base); e.currentTarget.value = String(file.offset);
        }} /></label>
        <label>Load address<input class="address-field" maxlength="4" value={hex(file.base,4)} onchange={e => {
            changeMap(file.offset, parseAddress(e.currentTarget.value)); e.currentTarget.value = hex(file.base,4);
        }} /></label>
        <button disabled={!header} title={header ? "Apply the file offset and load address from the RK header" : "No RK header detected. You can set the file offset manually."}
            onclick={() => header && changeMap(header.offset, header.base)}>Tape</button>
        <label>Encoding<select aria-label="Encoding" value={file.encoding} onchange={e => update({encoding:e.currentTarget.value as Encoding})}><option>ASCII</option><option>RK</option></select></label>
        <label>CPU<select aria-label="CPU" value={file.cpu} onchange={e => update({cpu:e.currentTarget.value as Cpu})}><option>8080</option><option>Z80</option><option>6502</option><option>6800</option></select></label>
        {#if mode === "Asm" && file.cpu === "8080"}
            <span class="assembly-check" role="status">{assemblyCheck}</span>
        {/if}
    </section>
    {#if message || prompt || storageError}
        <p role="status">
            {#if message}
                {message} <button type="button" class="dismiss" aria-label="Dismiss message" title="Dismiss message" onclick={() => message = ""}>×</button>
            {/if}
            {prompt ?? ""} {storageError}
        </p>
    {/if}
    {#snippet byteButtons(start: number, bytes: Uint8Array)}
        {#each bytes as byte, i}
            {@const pos = start+i}
            {#if editing === pos}
                <input class="editor" aria-label="Edit hex byte" use:focusEditor value={draft} maxlength="2"
                    oninput={e => edit(pos,e.currentTarget)}
                    onkeydown={e => {
                        if (e.key === "Escape") saveByte(pos, originalByte);
                        if (e.key === "Enter" || e.key === "Escape") editing = null;
                    }}
                    onblur={() => editing = null} />
            {:else}
                <button class="byte" class:chosen={selected === file.base+pos-file.offset} title="Edit byte"
                    onclick={() => {selected = file.base+pos-file.offset; originalByte = byte; draft = hex(byte); editing = pos;}}>{hex(byte)}</button>
            {/if}
        {/each}
    {/snippet}
    <div class="pane" bind:this={pane} bind:clientHeight={panelHeight} onscroll={() => scrollTop = pane.scrollTop} bind:clientWidth={panelWidth}>
        <table class:disassembly={mode === "Disassembly"}>
        {#if mode === "Disassembly"}
            <colgroup><col class="address-col" /><col class="bytes-col" /><col class="chars-col" /><col class="instruction-col" /><col /></colgroup>
        {/if}
        {#if mode !== "Asm"}
            <thead><tr><th>Address</th><th>Bytes</th><th><span class="encoding-heading">{file.encoding}</span></th>{#if mode === "Disassembly"}<th>Instruction</th><th>Operand preview</th>{/if}</tr></thead>
        {/if}
        <tbody>
        {#if first > 0}<tr aria-hidden="true" style:height={first * rowHeight + "px"}><td colspan={tableColumns}></td></tr>{/if}
        {#each rows as row (row.length === 0 ? row.tokens[0].text : row.pos)}
            {@const label = hex(file.base + row.pos - file.offset,4)}
            <tr class:data-region={!!row.region}
                class:region-start={row.region && row.pos === Math.max(file.offset, row.region.start)}
                class:region-end={row.region && row.pos + row.length === Math.min(end, row.region.end + 1)}>
            {#if mode !== "Asm"}
                <td class="addr">
                {#if selection || row.region}
                    <button class="address-button" class:chosen={selection?.start === row.pos}
                        title={selection ? prompt ?? "" : "Double-click to convert back to code"}
                        onclick={e => {if (selection) selectAddress(row.pos); else if (e.detail === 0) convertToCode(row.region);}}
                        ondblclick={() => convertToCode(row.region)}>{label}</button>
                {:else}{label}{/if}
            </td>
            {/if}
            {#if row.region && mode === "Disassembly"}
                <td colspan="4"><div class="data-row"><div class="data-bytes">{@render byteButtons(row.pos, row.bytes)}</div><span>{Array.from(row.bytes, byte => character(byte, file.encoding)).join("")}</span></div></td>
            {:else}
                {#if mode !== "Asm"}
                <td><div class="bytes" style:min-width={mode === "Hex" ? columns * 27 + "px" : undefined}>
                {@render byteButtons(row.pos, row.bytes)}</div></td>
                <td class="chars"><div>{#each row.bytes as byte,i}<span class:chosen={selected === file.base+row.pos+i-file.offset}>{character(byte,file.encoding)}</span>{/each}</div></td>
                {/if}
                {#if mode !== "Hex"}
                    {@const preview = operandPreview(file, end, row.tokens)}
                    <td class="asm" class:block-label={row.length === 0}>{#each row.tokens as token}{#if token.target !== undefined}<button class="operand" onclick={() => {selected = file.base + row.pos - file.offset; navigate(token.target!);}}>{token.text}</button>{:else}{token.text}{/if}{/each}</td>
                    <td class="preview" data-kind={preview.kind}>{#if preview.href}; <a href={preview.href} target="_blank" rel="noopener noreferrer">{preview.text.slice(2)}</a>{:else}{preview.text}{/if}</td>
                {/if}
            {/if}
            </tr>
        {/each}
        {#if limit < rowCount}<tr aria-hidden="true" style:height={(rowCount - limit) * rowHeight + "px"}><td colspan={tableColumns}></td></tr>{/if}
        </tbody></table>
    </div>
    {/if}
</main>
</div>
<style>
    .viewer{
        --page:#f5f7f6; --text:#182824; --control:#fff; --button:#e1e8e5; --border:#a2b1ac;
        --hover:#d4e9e2; --line:#c6d2cd; --surface:#fff; --muted:#50665e;
        --preview-data:#76603f; --preview-code:#496783;
        --selection:#285f4e; --link:#17664f; --status:#8a440e; --data-background:#edf5f1;
        background:var(--page);color:var(--text);color-scheme:light;min-height:100vh;font-family:system-ui,sans-serif
    }
    .viewer.dark{
        --page:#101719; --text:#e5edeb; --control:#223034; --button:#192529; --border:#47585b;
        --hover:#34554f; --line:#344346; --surface:#151f22; --muted:#9fb6b0;
        --preview-data:#d0b792; --preview-code:#a2bed8;
        --selection:#38564f; --link:#81dbbf; --status:#ffc99e; --data-background:#1e302b; color-scheme:dark
    }
    .theme{display:grid;place-items:center;min-width:36px;min-height:36px}
    main{display:flex;flex-direction:column;height:100dvh;padding:1em 1em 0}
    nav,.settings,form{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    button,input,select{font:inherit;background:var(--control);border:1px solid var(--border);border-radius:4px;padding:5px 10px;color:inherit}
    button{background:var(--button)}
    button,select{cursor:pointer} button:hover,button[aria-pressed=true]{background:var(--hover)}
    button:disabled{opacity:.45;cursor:default} input{width:90px}
    .settings{align-items:end;margin:1em 0 20px;gap:12px}.settings label{display:inline-flex;align-items:center;gap:6px;font-size:13px;white-space:nowrap}.settings label:first-child input{width:200px}
    .settings :is(input,select,button){height:34px}
    .settings .address-field{width:calc(4ch + 22px);font-family:ui-monospace,monospace;appearance:textfield}
    .address-field::-webkit-inner-spin-button,.address-field::-webkit-outer-spin-button{appearance:none;margin:0}
    .pane{flex:1;min-height:0;overflow:auto;overflow-anchor:none;background:var(--surface);border:1px solid var(--line)}
    table{--byte-width:27px;font:14px/24px ui-monospace,monospace;border-collapse:collapse;white-space:pre}
    thead{position:sticky;top:0;background:var(--surface);z-index:1}
    th,td{text-align:left;padding:0 6px}th{font-size:12px;font-weight:500;color:var(--muted)}
    .block-label, .preview[data-kind="data"]{color:var(--preview-data)}
    .preview[data-kind="code"]{color:var(--preview-code)}
    .preview[data-kind="system"]{color:var(--link)}
    .preview a{color:inherit;text-decoration:underline}
    .encoding-heading{display:inline-block;min-width:5ch}
    .addr{color:var(--muted);width:72px}.bytes{display:flex}
    .byte,.editor,.operand{font:inherit;border:0;border-radius:2px;padding:0;background:transparent}
    .byte,.editor{width:var(--byte-width);text-align:center}.chosen,.editor{background:var(--selection);color:white}
    .chars span{display:inline-block;width:9px;text-align:center}.operand{color:var(--link);text-decoration:underline}
    .disassembly{table-layout:fixed;width:calc(72px + 93px + 49px + 58ch)}
    .address-col{width:72px}
    .bytes-col{width:93px}
    .chars-col{width:49px}
    .instruction-col{width:calc(16ch + 12px)}
    .address-button{font:inherit;border:0;padding:0;background:transparent;width:100%;text-align:left}
    .address-button.chosen{background:var(--selection)}
    .data-region{background:var(--data-background)}
    .data-region td{position:relative}
    .region-start td::before,.region-end td::after{content:"";position:absolute;left:0;right:0;height:1px;background:var(--line);pointer-events:none;z-index:1}
    .region-start td::before{top:0}
    .region-end td::after{bottom:0}
    .data-row,.data-bytes{display:flex}
    .data-bytes{width:calc(16 * var(--byte-width))}
    .disassembly .bytes{width:calc(3 * var(--byte-width))}
    .disassembly .bytes > *{min-width:0}
    .disassembly .chars > div{display:flex;width:27px}
    .disassembly .chars span{min-width:0}
    .disassembly .chars > div:has(:nth-child(4)){font-size:11px}
    .range{margin-left:auto;color:var(--muted);font-size:13px;white-space:nowrap}.library{display:grid;gap:4px;margin-top:12px}
    .assembly-check{align-self:center;color:var(--muted);font-size:13px}
    .file-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:4px}
    .file-row .delete{font-size:20px;line-height:1}
    .file-row button:first-child{display:flex;justify-content:space-between;gap:12px;text-align:left;flex-wrap:wrap}
    p{color:var(--status);margin-bottom:8px}
    .dismiss{background:transparent;border:0;padding:0;min-width:24px;min-height:24px}
</style>
