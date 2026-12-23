<script lang="ts">
  import { page } from "$app/state";
  import SocialLinks from "./SocialLinks.svelte";
</script>

<footer class="layout-md mt-16 pb-12">
  {#if page.url.pathname !== "/"}
    <SocialLinks class="mb-4" />
  {/if}

  <p class="footer-note">updated {__LAST_UPDATE__}</p>
</footer>

<style>
  .footer-note {
    font-size: 0.9375rem;
    color: var(--color-theme-muted);
  }
</style>
