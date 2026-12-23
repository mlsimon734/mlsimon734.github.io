<script lang="ts">
  import { Moon, Sun } from "@lucide/svelte";
  import { page } from "$app/state";

  const nav = [
    { href: "/research", label: "research" },
    { href: "/writing", label: "writing" },
    { href: "/misc", label: "misc" },
  ];

  // A section owns its subpages too, so /writing/<slug> counts as writing.
  const isCurrent = (href: string): boolean =>
    page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);

  function applyOtherTheme() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  }

  // A view transition fades the whole page as one image, so no part changes ahead of another.
  function toggleTheme() {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("startViewTransition" in document)) applyOtherTheme();
    else document.startViewTransition(applyOtherTheme);
  }
</script>

<header class="layout-md">
  <div class="header-content">
    <a href="/" class="name">Michael Simon</a>
    <nav class="nav">
      {#each nav as item (item.href)}
        <a href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>{item.label}</a
        >
      {/each}
      <!-- CSS picks the icon, so the right one shows before the page is interactive. -->
      <button
        type="button"
        onclick={toggleTheme}
        aria-label="Switch between light and dark"
        title="Switch between light and dark"
      >
        <Sun size={18} class="sun" aria-hidden="true" />
        <Moon size={18} class="moon" aria-hidden="true" />
      </button>
    </nav>
  </div>
</header>

<style>
  .header-content {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.25rem 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--color-theme-border);
  }

  .name {
    font-weight: 600;
    white-space: nowrap;
    color: var(--color-theme-heading);
  }

  .nav {
    display: flex;
    align-items: center;
    gap: clamp(0.625rem, 3vw, 1rem);
  }

  /* Padded for touch without changing the row's height or its right edge. */
  .nav button {
    margin: -0.5rem;
    padding: 0.5rem;
    cursor: pointer;
  }

  .nav :global(.sun),
  :global(html[data-theme="dark"]) .nav :global(.moon) {
    display: none;
  }

  :global(html[data-theme="dark"]) .nav :global(.sun) {
    display: block;
  }

  .nav a,
  .nav button {
    color: var(--color-theme-muted);
  }

  .nav a:hover,
  .nav button:hover,
  .nav a[aria-current="page"] {
    color: var(--color-theme-heading);
  }

  /* Keeps the name, links and icon on one line on small phones. */
  @media (max-width: 24rem) {
    .nav {
      font-size: 1rem;
    }
  }
</style>
