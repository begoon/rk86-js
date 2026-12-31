<script module lang="ts">
    // Приветствие показывается один раз: при первом открытии главной
    // страницы без параметров. Ссылки вида ?run=… открывают программу сразу
    // и не тратят этот показ.
    const SEEN_KEY = "rk86:welcome";

    export function shouldWelcome(): boolean {
        if (location.search) return false;
        try {
            return localStorage.getItem(SEEN_KEY) === null;
        } catch {
            // Запомнить показ негде, а показывать каждый раз не нужно.
            return false;
        }
    }

    export function markWelcomeSeen() {
        try {
            localStorage.setItem(SEEN_KEY, "1");
        } catch {}
    }
</script>

<script lang="ts">
    import { resolve } from "$app/paths";
    import { icons } from "#lib/icons";
    import { detectMac } from "./commands";

    let {
        onrun,
        onmenu,
        onhelp,
        onclose,
    }: { onrun: (name: string) => void; onmenu: () => void; onhelp: () => void; onclose: () => void } = $props();

    const mac = detectMac();

    const GAMES = [
        { name: "polnoch.rk", shot: "polnoch.rk-1.png", title: "Полночь", note: "платформер" },
        { name: "tseh86.rk", shot: "tseh86.rk-2.png", title: "ЦЕХ-86", note: "стрелялка от первого лица" },
        { name: "VOLCANO.RKR", shot: "VOLCANO.RKR-2.png", title: "Volcano", note: "спасатели у вулкана, 1987" },
        { name: "bolo.rk", shot: "bolo.rk-2.png", title: "Bolo", note: "бой в лабиринте" },
    ];
</script>

<div class="welcome">
    <div class="header">
        <h2>Добро пожаловать в Радио-86РК!</h2>
        <button type="button" class="close" aria-label="Закрыть" onclick={onclose}>✕</button>
    </div>

    <p class="intro">
        Это эмулятор советского домашнего компьютера 1986 года. Как и настоящий, он включается с почти пустым чёрным
        экраном и ждёт команд. Проще всего начать с готовой программы.
    </p>

    <!-- svelte-ignore a11y_autofocus -->
    <a class="catalog" href={resolve("/catalog")} autofocus>
        <img src={icons["catalog"]} alt="" />
        <span class="catalog-text">
            <strong>Открыть каталог программ</strong>
            <span>Больше двухсот игр и программ с описаниями и снимками экрана</span>
        </span>
        <span class="arrow" aria-hidden="true">→</span>
    </a>

    <h3>Или сразу запустите игру</h3>
    <div class="games">
        {#each GAMES as game (game.name)}
            <button type="button" class="game" onclick={() => onrun(game.name)}>
                <img src="{resolve('/catalog')}/{game.name}/{game.shot}" alt="" />
                <span class="game-title">▶ {game.title}</span>
                <span class="game-note">{game.note}</span>
            </button>
        {/each}
    </div>

    <ul class="tips">
        <li>
            <button type="button" class="link" onclick={onmenu}>Меню всех команд</button>:
            <kbd>{mac ? "⌘" : "Ctrl"}</kbd> + <kbd>K</kbd>. Те же команды есть на панели над экраном.
        </li>
        <li>Свой файл с программой перетащите мышью на экран, и он запустится.</li>
        <li>
            Подробности в <button type="button" class="link" onclick={onhelp}>руководстве</button>. Это окно можно снова
            открыть из меню «Справка».
        </li>
    </ul>
</div>

<style>
    .welcome {
        box-sizing: border-box;
        width: 680px;
        max-width: 100%;
        display: flex;
        flex-direction: column;
        gap: 14px;
        line-height: 1.45;
    }
    .header {
        display: flex;
        justify-content: space-between;
        align-items: start;
        gap: 12px;
    }
    h2 {
        margin: 0;
        font-size: 1.35rem;
        font-weight: bold;
    }
    h3 {
        margin: 4px 0 -4px;
        font-size: 0.95rem;
        color: #ccc;
    }
    .intro {
        margin: 0;
        color: #ccc;
    }
    .close,
    .link,
    .game {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
    }
    .close {
        padding: 2px 8px;
        border-radius: 4px;
        color: #999;
    }
    .close:hover {
        color: white;
        background: #444;
    }
    .catalog {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 14px 18px;
        border-radius: 6px;
        background: #ffcc00;
        color: black;
        text-decoration: none;
    }
    .catalog:hover {
        background: #ffdb4d;
    }
    .catalog img {
        width: 2.2em;
        height: 2.2em;
        filter: brightness(0);
    }
    .catalog-text {
        flex: 1;
        display: flex;
        flex-direction: column;
        font-size: 0.9rem;
    }
    .catalog-text strong {
        font-size: 1.2rem;
    }
    .arrow {
        font-size: 1.6rem;
    }
    .games {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
    }
    .game {
        display: flex;
        flex-direction: column;
        padding: 6px;
        border: 1px solid #444;
        border-radius: 6px;
        background: #1a1a1a;
    }
    .game:hover {
        border-color: #ffcc00;
    }
    .game img {
        width: 100%;
        aspect-ratio: 5 / 3;
        object-fit: contain;
        background: black;
        margin-bottom: 6px;
    }
    .game-title {
        font-weight: bold;
        font-size: 0.9rem;
    }
    .game-note {
        color: #aaa;
        font-size: 0.8rem;
        line-height: 1.3;
    }
    .tips {
        margin: 0;
        padding: 12px 0 0 1.2em;
        border-top: 1px solid #444;
        list-style: disc;
        color: #ccc;
        font-size: 0.9rem;
    }
    .link {
        color: #ffcc00;
        text-decoration: underline;
    }
    .close:focus-visible,
    .link:focus-visible,
    .catalog:focus-visible,
    .game:focus-visible {
        outline: 2px solid white;
        outline-offset: 2px;
    }
    kbd {
        padding: 1px 6px;
        border: 1px solid #666;
        border-radius: 4px;
        background: #333;
        color: white;
        font-family: monospace;
    }
    @media (max-width: 600px) {
        .games {
            grid-template-columns: repeat(2, 1fr);
        }
    }
</style>
