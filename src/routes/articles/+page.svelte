<svelte:head>
    <meta http-equiv="refresh" content="0; url=https://articles.rk86.ru/" />
    <title>Redirect to articles.rk86.ru</title>
</svelte:head>

<script lang="ts">
    import { onMount } from "svelte";

    // Deeper paths under /articles/ never reach this page: GitHub Pages
    // serves static/404.html for them, which redirects the same way.
    onMount(() => {
        const rest = window.location.pathname.replace(/^.*?\/articles/, "") || "/";
        window.location.replace("https://articles.rk86.ru" + rest + window.location.search + window.location.hash);
    });
</script>

<p>
    Статьи о Радио-86РК из журнала «Радио» переехали на
    <a href="https://articles.rk86.ru/">articles.rk86.ru</a>…
</p>
