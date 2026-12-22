<script lang="ts">
  import Seo from "#lib/components/Seo.svelte";

  let { data } = $props();

  const monthYear = (date: string): string =>
    new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      timeZone: "UTC",
    });
</script>

<Seo
  title="Writing"
  path="/writing"
  description="Notes by Michael Simon on research, software, and theories of knowledge."
/>

<div class="layout-md">
  <h1 class="heading2">writing</h1>
  <ul class="prose">
    {#each data.posts as post (post.slug)}
      <li>
        <a href="/writing/{post.slug}">{post.title}</a>,
        <time datetime={post.date}>{monthYear(post.date)}</time>{#if post.draft}, draft{/if}
        <br />{post.description}
      </li>
    {/each}
  </ul>
</div>
