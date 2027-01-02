<script lang="ts">
    import type { Machine } from "#lib/core/rk86_machine";
    import { untrack } from "svelte";
    import { debuggerState, ui } from "./state.svelte";

    let { machine, paused, ongotodata }: { machine: Machine; paused: boolean; ongotodata: (addr: number) => void } =
        $props();

    const hex = (v: number, w: number) => (v >>> 0).toString(16).toUpperCase().padStart(w, "0");
    const bin = (v: number) => v.toString(2).padStart(8, "0");

    // Re-read on every stop; refreshes twice a second while running.
    let tick = $state(0);
    $effect(() => {
        debuggerState.stop; // dependency
        untrack(() => tick++);
    });
    $effect(() => {
        if (paused) return;
        const timer = setInterval(() => tick++, 500);
        return () => clearInterval(timer);
    });

    // All the counters are heard, not only the last one.
    const mixed = $derived(ui.computerId === "apogey");

    const view = $derived.by(() => {
        tick; // dependency
        const { memory, screen, keyboard } = machine;
        const p = memory.profile;
        const port = (offset: number) => memory.read_raw(p.keyboard_ppi_base + offset);
        return {
            ppi: { base: p.keyboard_ppi_base, a: port(0), b: port(1), c: port(2), ctl: port(3) },
            keyboard: { rows: [...keyboard.state], modifiers: keyboard.modifiers },
            vg75: {
                base: p.crtc_base,
                cols: memory.video_screen_size_x,
                rows: memory.video_screen_size_y,
                charHeight: screen.char_height,
                underline: screen.underline_scanline,
                cursorX: screen.cursor_x,
                cursorY: screen.cursor_y,
                transparent: screen.transparent_attr,
                displayOff: screen.display_off,
            },
            dma: {
                base: p.dma_base,
                address: memory.video_memory_base,
                size: memory.video_memory_size,
                reload: memory.dma_reload_base,
                reloadSize: memory.dma_reload_size,
                mode: memory.dma_mode_value,
                offset: screen.dma_offset,
                frame: screen.frame_dma,
            },
            timer: memory.timer && {
                base: memory.computer.timer_base ?? 0,
                counters: [0, 1, 2].map((number) => memory.timer!.state(number, machine.runner.total_ticks)),
            },
            charset: screen.charset,
        };
    });
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="periph">
    <section>
        <div class="title">ВГ75 (контроллер экрана) <span class="dim">@{hex(view.vg75.base, 4)}</span></div>
        <div>
            экран {view.vg75.cols}×{view.vg75.rows}, строк в знаке {view.vg75.charHeight}, подчёркивание в строке
            {view.vg75.underline}
        </div>
        <div>
            курсор X={view.vg75.cursorX} Y={view.vg75.cursorY}, атрибуты
            {view.vg75.transparent ? "прозрачные" : "видимые"}, изображение
            {view.vg75.displayOff ? "выключено" : "включено"}
        </div>
    </section>
    <section>
        <div class="title">ВТ57 (ПДП) <span class="dim">@{hex(view.dma.base, 4)}</span></div>
        <div>
            канал 2: <span class="link" onclick={() => ongotodata(view.dma.address)}>{hex(view.dma.address, 4)}</span>,
            {hex(view.dma.size, 4)} байт; канал 3:
            <span class="link" onclick={() => ongotodata(view.dma.reload)}>{hex(view.dma.reload, 4)}</span>,
            {hex(view.dma.reloadSize, 4)}
        </div>
        <div>
            режим {hex(view.dma.mode, 2)} [{bin(view.dma.mode)}]{view.dma.mode & 0x80 ? ", автозагрузка" : ""}; кадр с
            {hex(view.dma.frame.base + view.dma.frame.offset, 4)}, смещение {view.dma.offset}
        </div>
    </section>
    {#if view.timer}
        <section>
            <div class="title">ВИ53 (таймер) <span class="dim">@{hex(view.timer.base, 4)}</span></div>
            {#each view.timer.counters as counter, number}
                <div>
                    счётчик {number}:
                    {#if counter.mode < 0}
                        не запрограммирован
                    {:else}
                        режим {counter.mode}, {hex(counter.count, 4)}{(number === 2 || mixed) && counter.count
                            ? ` (${Math.round(machine.runner.FREQ / counter.count)} Гц)`
                            : ""}, выход {counter.out ? 1 : 0}, разрешение {counter.gate ? 1 : 0}
                    {/if}
                </div>
            {/each}
            <div>набор символов {view.charset}</div>
        </section>
    {/if}
    <section>
        <div class="title">ППИ клавиатуры <span class="dim">@{hex(view.ppi.base, 4)}</span></div>
        <div>
            A={hex(view.ppi.a, 2)} [{bin(view.ppi.a)}] B={hex(view.ppi.b, 2)} C={hex(view.ppi.c, 2)} упр={hex(view.ppi.ctl, 2)}
        </div>
        <div class="matrix" title="Матрица клавиатуры: строка 0–7, бит 0–7; ■ — нажата">
            {#each view.keyboard.rows as row, r}
                <span class="row">
                    <span class="dim">{r}</span>
                    {#each Array(8) as _, bit}<span class:down={!(row & (1 << bit))}>{row & (1 << bit) ? "·" : "■"}</span>{/each}
                </span>
            {/each}
            <span class="row"><span class="dim">мод</span> {hex(view.keyboard.modifiers, 2)} [{bin(view.keyboard.modifiers)}]</span>
        </div>
    </section>
</div>

<style>
    .periph {
        padding: 4px 6px;
        overflow: auto;
        height: 100%;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 6px;
        line-height: 1.4;
    }
    .title {
        color: #aaa;
    }
    .dim {
        color: #666;
    }
    .link {
        color: lightblue;
        cursor: pointer;
    }
    .matrix {
        display: flex;
        flex-wrap: wrap;
        gap: 0 12px;
        letter-spacing: 1px;
    }
    .row {
        white-space: nowrap;
    }
    .down {
        color: #fc6;
    }
</style>
