<script lang="ts">
    let { onclose }: { onclose: () => void } = $props();

    const OPTIONS = [
        {
            href: "https://buy.stripe.com/3cIcN5e1X9Jp9yDeJT8Ra03",
            title: "Банковская карта",
            amount: "$5",
            note: "Карта, Apple Pay или Google Pay через Stripe",
        },
        {
            href: "https://ko-fi.com/alexandersupport",
            title: "Ko-fi",
            amount: "от £3",
            note: "PayPal или карта, сумма на ваш выбор, можно ежемесячно",
        },
    ];

    function handleKeydown(e: KeyboardEvent) {
        // Клавиши не должны уходить в эмулятор, пока открыт диалог.
        e.stopPropagation();
        if (e.key === "Escape") {
            e.preventDefault();
            onclose();
        }
    }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="donate" onkeydown={handleKeydown}>
    <div class="header">
        <span class="title">Поддержать проект</span>
        <span class="hint">Esc — закрыть</span>
    </div>

    <p class="intro">
        Эмулятор, ассемблер и каталог программ бесплатны и без рекламы. Если они вам пригодились, можно угостить автора
        кофе. Спасибо!
    </p>

    <div class="options">
        {#each OPTIONS as option (option.href)}
            <a class="option" href={option.href} target="_blank" rel="noopener" onclick={onclose}>
                <span class="option-head">
                    <span class="option-title">{option.title}</span>
                    <span class="option-amount">{option.amount}</span>
                </span>
                <span class="option-note">{option.note}</span>
            </a>
        {/each}
    </div>
</div>

<style>
    .donate {
        display: flex;
        flex-direction: column;
        gap: 14px;
        width: min(80vw, 520px);
    }
    .header {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 12px;
    }
    .title {
        font-weight: bold;
        font-size: 1.1em;
    }
    .hint {
        color: #999;
        font-size: 0.8em;
        font-family: monospace;
    }
    .intro {
        margin: 0;
        color: #ccc;
        line-height: 1.45;
    }
    .options {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
    }
    @media (max-width: 520px) {
        .options {
            grid-template-columns: 1fr;
        }
    }
    .option {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 14px 16px;
        border: 1px solid #444;
        border-radius: 6px;
        background: #1a1a1a;
        color: white;
        text-decoration: none;
        transition:
            border-color 0.15s,
            background-color 0.15s;
    }
    .option:hover,
    .option:focus-visible {
        border-color: #4a9;
        background: #20302a;
        outline: none;
    }
    .option-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 8px;
    }
    .option-title {
        font-weight: bold;
    }
    .option-amount {
        font-family: monospace;
        font-size: 1.2em;
        color: #ffcc00;
    }
    .option-note {
        color: #aaa;
        font-size: 0.85em;
        line-height: 1.35;
    }
</style>
