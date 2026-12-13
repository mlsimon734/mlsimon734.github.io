<script lang="ts">
  import { page } from "$app/state";
  import SocialLinks from "./SocialLinks.svelte";
</script>

<footer class="layout-md mt-16 pb-12 sm:mt-20 sm:pb-16">
  {#if page.url.pathname !== "/"}
    <SocialLinks class="mb-8" />
  {/if}

  <p class="footer-quote">Lobsters first.</p>
  <p class="footer-note">updated {__LAST_UPDATE__}</p>
</footer>

<style>
  .footer-quote {
    font-style: italic;
    color: var(--color-theme-muted);
  }

  .footer-note {
    font-size: 0.875rem;
    color: var(--color-theme-subtle);
    font-variant-numeric: tabular-nums;
  }
</style>
