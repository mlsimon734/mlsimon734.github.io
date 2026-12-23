<script lang="ts">
  import { page } from "$app/state";
  import AsciiHorizon from "#lib/components/AsciiHorizon.svelte";
  import Seo from "#lib/components/Seo.svelte";
</script>

<Seo
  title={`${page.status}`}
  noindex
  description="The page you were looking for was not found on Michael Simon's website."
/>

<div class="layout-md">
  <div class="error-horizon" aria-hidden="true">
    <AsciiHorizon />
  </div>

  <section class="error-block">
    <p class="error-code">{page.status}</p>
    <p class="error-line text-3xl">
      {page.status === 404 ? "Page not found." : "Something went wrong."}
    </p>
    <p class="mt-8">
      <a href="/" class="link">Home</a>
    </p>
  </section>
</div>

<style>
  .error-horizon {
    opacity: 0.4;
    filter: saturate(0.6);
    transition: opacity 0.6s ease;
  }

  .error-block {
    text-align: center;
    margin-top: 2rem;
  }

  .error-code {
    color: var(--color-theme-subtle);
    font-variant-numeric: tabular-nums;
    margin-bottom: 0.5rem;
  }

  .error-line {
    color: var(--color-theme-heading);
  }
</style>
