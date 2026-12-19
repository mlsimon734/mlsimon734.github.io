<script lang="ts">
  import Seo from "#lib/components/Seo.svelte";

  type Figure = { src: string; alt: string; width: number; height: number };

  type Research = {
    title: string;
    desc: string;
    note: string;
    href?: string;
    image?: Figure;
  };

  const research: Research[] = [
    {
      title: "Syrup",
      desc: "An intermediate representation for bidirectional human-AI scientific reasoning.",
      note: "with Y. Xiao, N. Agarwal and E. Jun. Under review, 2026.",
    },
    {
      title: "SimGen",
      desc: "Simulator-conditioned driving scene generation.",
      note: "NeurIPS 2024.",
    },
    {
      title: "Adaptive Thinking",
      desc: "A chat that sets Claude's thinking budget from how hard the question looks, scored as you type.",
      note: "CS239, spring 2025.",
      href: "https://github.com/mlsimon734/cs239-hci-adaptive-thinking",
    },
    {
      title: "CLIP explainability",
      desc: "How CLIP's representations shift as its pre-training data scales.",
      note: "2023.",
      href: "https://ucladeepvision.github.io/CS188-Projects-2023Winter/2023/03/29/team33-CLIP-CoCa.html",
    },
  ];
</script>

<Seo
  title="Research"
  path="/research"
  description="Research by Michael Simon on HCI and AI, from human-AI scientific reasoning to driving scene generation."
/>

<div class="layout-md">
  <div class="margin-row section-head">
    <h1 class="heading2">research</h1>
    <p class="margin-note">Floodgates soon to open.</p>
  </div>
  <ul>
    {#each research as item (item.title)}
      <li class="margin-row entry">
        <div>
          {#if item.image}
            <img
              src={item.image.src}
              alt={item.image.alt}
              width={item.image.width}
              height={item.image.height}
              loading="lazy"
              class="entry-figure"
            />
          {/if}
          {#if item.href}
            <a href={item.href} class="link entry-title" target="_blank" rel="noopener noreferrer"
              >{item.title}</a
            >
          {:else}
            <span class="entry-title">{item.title}</span>
          {/if}
          <span class="entry-desc">{item.desc}</span>
        </div>
        <p class="margin-note">{item.note}</p>
      </li>
    {/each}
  </ul>
</div>
