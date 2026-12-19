<script lang="ts">
  import { onMount } from "svelte";
  import { page } from "$app/state";

  const THEME_STORAGE_KEY = "theme";

  const nav = [
    { href: "/research", label: "research" },
    { href: "/writing", label: "writing" },
    { href: "/misc", label: "misc" },
  ];

  // A section owns its subpages too, so /writing/<slug> counts as writing.
  const isCurrent = (href: string): boolean =>
    page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);

  let theme: "light" | "dark" = $state("light");

  onMount(() => {
    const activeTheme = document.documentElement.dataset.theme;
    theme = activeTheme === "dark" ? "dark" : "light";
  });

  function toggleTheme() {
    theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }
</script>

<header class="layout-md">
  <div class="header-content">
    <a href="/" class="name">Michael Simon</a>
    <nav class="nav">
      {#each nav as item (item.href)}
        <a href={item.href} class="quiet" aria-current={isCurrent(item.href) ? "page" : undefined}
          >{item.label}</a
        >
      {/each}
      <button
        type="button"
        class="quiet"
        onclick={toggleTheme}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={theme === "dark"}
      >
        {theme === "dark" ? "light" : "dark"}
      </button>
    </nav>
  </div>
</header>

<style>
  header {
    border-bottom: 1px solid var(--color-theme-border);
  }

  .header-content {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.25rem 1rem;
    padding-bottom: 1rem;
  }

  .name {
    font-size: 1.25rem;
    white-space: nowrap;
    font-weight: 600;
    color: var(--color-theme-heading);
    text-decoration: none;
  }

  .name:hover {
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-decoration-color: var(--color-theme-accent);
    text-underline-offset: 3px;
  }

  .nav {
    display: flex;
    align-items: baseline;
    /* Tightens on a phone so the name and all four words stay on one line. */
    gap: clamp(0.75rem, 2.5vw, 1rem);
  }

  .quiet {
    padding: 0;
    border: 0;
    background: none;
    color: var(--color-theme-muted);
    font: inherit;
    font-size: 1rem;
    text-decoration: none;
    cursor: pointer;
    transition: color 0.2s;
  }

  .quiet:hover,
  .quiet[aria-current="page"] {
    color: var(--color-theme-heading);
  }
</style>
