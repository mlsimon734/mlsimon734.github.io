<script lang="ts">
  import { page } from "$app/state";

  const nav = [
    { href: "/research", label: "research" },
    { href: "/writing", label: "writing" },
    { href: "/misc", label: "misc" },
  ];

  // A section owns its subpages too, so /writing/<slug> counts as writing.
  const isCurrent = (href: string): boolean =>
    page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);
</script>

<header class="layout-md">
  <div class="header-content">
    <a href="/" class="name">Michael Simon</a>
    <nav class="nav">
      {#each nav as item (item.href)}
        <a href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>{item.label}</a
        >
      {/each}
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
    gap: 1rem;
  }

  .nav a {
    color: var(--color-theme-muted);
  }

  .nav a:hover,
  .nav a[aria-current="page"] {
    color: var(--color-theme-heading);
  }
</style>
