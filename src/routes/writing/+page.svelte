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
  <div class="margin-row section-head">
    <h1 class="heading2">writing</h1>
    <p class="margin-note">More coming as I write them.</p>
  </div>
  <ul>
    {#each data.posts as post (post.slug)}
      <li class="margin-row entry">
        <div>
          <a href="/writing/{post.slug}" class="link entry-title">{post.title}</a>
          <span class="entry-desc">{post.description}</span>
        </div>
        <p class="margin-note">
          <time datetime={post.date}>{monthYear(post.date)}</time>{#if post.draft}, draft{/if}
        </p>
      </li>
    {/each}
  </ul>
</div>
