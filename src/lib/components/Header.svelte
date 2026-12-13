<script lang="ts">
  import { onMount } from "svelte";

  const THEME_STORAGE_KEY = "theme";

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
    <button
      type="button"
      class="theme-toggle"
      onclick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={theme === "dark"}
    >
      {theme === "dark" ? "light" : "dark"}
    </button>
  </div>
</header>

<style>
  header {
    border-bottom: 1px solid var(--color-theme-border);
  }

  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem;
    padding-bottom: 1rem;
  }

  .name {
    font-size: 1.25rem;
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

  .theme-toggle {
    padding: 0;
    border: 0;
    background: none;
    color: var(--color-theme-muted);
    font: inherit;
    font-size: 1rem;
    cursor: pointer;
    transition: color 0.2s;
  }

  .theme-toggle:hover {
    color: var(--color-theme-heading);
  }
</style>
