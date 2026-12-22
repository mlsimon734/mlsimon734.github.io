<script lang="ts">
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import SocialLinks from "./SocialLinks.svelte";

  let theme = $state<"light" | "dark">("light");
  const other = $derived(theme === "dark" ? "light" : "dark");

  onMount(() => {
    theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  });

  function toggleTheme() {
    theme = other;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }
</script>

<footer class="layout-md mt-16 pb-12">
  {#if page.url.pathname !== "/"}
    <SocialLinks class="mb-4" />
  {/if}

  <p class="footer-note">
    updated {__LAST_UPDATE__} ·
    <button type="button" onclick={toggleTheme}>{other} mode</button>
  </p>
</footer>

<style>
  .footer-note {
    font-size: 0.9375rem;
    color: var(--color-theme-muted);
  }

  button {
    cursor: pointer;
  }

  button:hover {
    color: var(--color-theme-heading);
  }
</style>
