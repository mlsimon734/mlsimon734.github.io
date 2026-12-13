<script lang="ts">
  import { SiMeta } from "@icons-pack/svelte-simple-icons";
  import AsciiHorizon from "#lib/components/AsciiHorizon.svelte";
  import SocialLinks from "#lib/components/SocialLinks.svelte";
  import OrgChip from "#lib/components/OrgChip.svelte";
  import ConfluentLogo from "#lib/components/logos/ConfluentLogo.svelte";
  import ExcavaiteLogo from "#lib/components/logos/ExcavaiteLogo.svelte";
  import Seo from "#lib/components/Seo.svelte";

  let { data } = $props();

  const orgColor = {
    ucla: { light: "#2774AE", dark: "#5fa3d9" },
    excavaite: { light: "#d97706", dark: "#fbbf24" },
    meta: { light: "#1877f2", dark: "#60a5fa" },
    confluent: { light: "#173361", dark: "#7aa6d4" },
    agrofocal: { light: "#4d7c0f", dark: "#a3e635" },
    cdl: { light: "#111827", dark: "#e5e7eb" },
  };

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

  type Art = { title: string; line: string; href: string; image: string };

  const art: Art[] = [
    {
      title: "Overgrown",
      line: "An alley at night, strung with lights, as a million drifting grains.",
      href: "/projects/overgrown",
      image: "/work/overgrown.jpg",
    },
    {
      title: "Santa Monica Bay",
      line: "The bay at the current minute, as a million particles.",
      href: "/projects/santa-monica-bay",
      image: "/work/santa-monica-bay.jpg",
    },
  ];

  const monthYear = (date: string): string =>
    new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      timeZone: "UTC",
    });
</script>

<Seo type="profile" />

{#snippet excavaiteLogo()}<ExcavaiteLogo />{/snippet}
{#snippet confluentLogo()}<ConfluentLogo />{/snippet}

<div class="layout-md">
  <h1 class="sr-only">Michael Simon</h1>

  <section class="intro">
    <div class="margin-row">
      <div class="lead">
        <p class="opening">
          I'm Michael, an (accidental) CS PhD student at
          <span class="chip-phrase">
            <OrgChip
              name="UCLA"
              href="https://www.cs.ucla.edu"
              color={orgColor.ucla.light}
              darkColor={orgColor.ucla.dark}
              logoSrc="/logos/ucla.png"
            />,
          </span>
          advised by
          <a href="https://emjun.github.io" class="link">Eunice Jun</a> at the
          <span class="chip-phrase">
            <OrgChip
              name="C&DL"
              href="https://ucla-cdl.org"
              color={orgColor.cdl.light}
              darkColor={orgColor.cdl.dark}
              logoSrc="/logos/candle.svg"
              ariaLabel="Computation & Discovery Lab"
            />.
          </span>
        </p>
        <p>
          I work on HCI and AI, building models and software that help people think, learn, and
          create. Right now that mostly means Syrup, an intermediate representation for scientific
          reasoning that people and models can both work on.
        </p>
        <p>
          I recently CTO'd at
          <span class="chip-phrase">
            <OrgChip
              name="Excavaite"
              href="https://excavaite.com"
              color={orgColor.excavaite.light}
              darkColor={orgColor.excavaite.dark}
              logo={excavaiteLogo}
            />,
          </span>
          an agentic intellectual property mining and protection platform.
        </p>
      </div>
      <div class="portrait">
        <img src="/headshot.jpg" alt="" width="600" height="600" loading="eager" />
      </div>
    </div>

    <div class="margin-row">
      <p>
        Previously, I worked at
        <OrgChip
          name="Meta"
          href="https://about.meta.com"
          color={orgColor.meta.light}
          darkColor={orgColor.meta.dark}
          icon={SiMeta}
        />
        on CodeGen and at
        <OrgChip
          name="Confluent"
          href="https://www.confluent.io"
          color={orgColor.confluent.light}
          darkColor={orgColor.confluent.dark}
          logo={confluentLogo}
        />
        on core Kafka metadata. Earlier, I trained CV models for grape and leaf-mineral analysis at
        <span class="chip-phrase">
          <OrgChip
            name="Agrofocal"
            href="https://www.agrofocal.com"
            color={orgColor.agrofocal.light}
            darkColor={orgColor.agrofocal.dark}
            logoSrc="/logos/agrofocal.ico"
          />,
        </span>
        and explored diffusion for autonomous-vehicle perception in the
        <span class="chip-phrase">
          <OrgChip
            name="UCLA VAIL Lab"
            href="https://bzhou.ucla.edu"
            color={orgColor.ucla.light}
            darkColor={orgColor.ucla.dark}
            logoSrc="/logos/ucla.png"
          />.
        </span>
      </p>
    </div>

    <div class="margin-row">
      <SocialLinks />
    </div>
  </section>

  <div class="horizon">
    <AsciiHorizon />
  </div>

  <section id="research" class="section">
    <div class="margin-row section-head">
      <h2 class="heading2">Research</h2>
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
  </section>

  <section id="art" class="section">
    <div class="margin-row section-head">
      <h2 class="heading2">Art</h2>
      <p class="margin-note">
        The horizon above is the third piece. It follows Los Angeles time and live weather.
      </p>
    </div>
    <ul class="art">
      {#each art as piece (piece.href)}
        <li>
          <a href={piece.href} class="art-piece">
            <img src={piece.image} alt="" width="1200" height="800" loading="lazy" />
            <span class="link entry-title">{piece.title}</span>
            <span class="art-line">{piece.line}</span>
          </a>
        </li>
      {/each}
    </ul>
  </section>

  <section id="writing" class="section">
    <div class="margin-row section-head">
      <h2 class="heading2">Writing</h2>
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
  </section>
</div>

<style>
  .intro {
    display: grid;
    gap: 1.25rem;
  }

  .opening {
    color: var(--color-theme-heading);
    font-size: 1.875rem;
    line-height: 1.25;
    letter-spacing: -0.015em;
    text-wrap: pretty;
  }

  .chip-phrase {
    white-space: nowrap;
  }

  .lead,
  .portrait {
    display: grid;
    gap: 1.25rem;
    align-content: start;
  }

  .portrait {
    align-self: start;
    gap: 0.75rem;
  }

  .portrait img {
    width: 100%;
    max-width: 10rem;
    height: auto;
  }

  .horizon {
    margin-top: 3rem;
  }

  .section {
    margin-top: 4rem;
  }

  .section-head {
    margin-bottom: 1rem;
  }

  .section-head .heading2 {
    margin-bottom: 0;
  }

  .entry {
    padding: 0.5rem 0;
  }

  .entry-title {
    font-weight: 500;
    color: var(--color-theme-heading);
  }

  .entry-desc {
    display: block;
  }

  .entry-figure {
    width: 100%;
    height: auto;
    margin-bottom: 0.75rem;
  }

  .art {
    display: grid;
    gap: 2rem;
  }

  .art-piece {
    display: grid;
    gap: 0.25rem;
    color: inherit;
    text-decoration: none;
  }

  .art-piece img {
    width: 100%;
    height: auto;
    margin-bottom: 0.5rem;
  }

  .art-line {
    font-style: italic;
    color: var(--color-theme-muted);
  }

  @media (min-width: 40rem) {
    .art {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (min-width: 48rem) {
    .portrait img {
      max-width: none;
    }

    .opening {
      font-size: 2rem;
    }
  }
</style>
