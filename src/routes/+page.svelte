<script lang="ts">
  import AsciiHorizon from "#lib/components/AsciiHorizon.svelte";
  import SocialLinks from "#lib/components/SocialLinks.svelte";
  import Seo from "#lib/components/Seo.svelte";
</script>

<Seo type="profile" />

<div class="layout-md">
  <h1 class="sr-only">Michael Simon</h1>

  <section class="bio">
    <img src="/headshot.jpg" alt="" width="600" height="600" />
    <p>
      I'm an (accidental) CS PhD student at
      <span class="org"
        ><img src="/logos/ucla.png" alt="" />
        <a href="https://www.cs.ucla.edu" class="link">UCLA</a>,</span
      >
      advised by
      <a href="https://emjun.github.io" class="link">Eunice Jun</a> at the
      <span class="org"
        ><img src="/logos/candle.svg" alt="" />
        <a href="https://ucla-cdl.org" class="link">C&amp;DL</a>.</span
      >
    </p>
    <p>
      I work on both HCI and AI, trying to understand how to empower the uniquely human capabilities
      across reasoning and creativity. Currently, I'm pondering what the future of mathematics and
      AI will look like, reimagining the consumption and verification of scientific research, and
      tinkering with side projects involving computer-use agents, browsers, and games.
    </p>
    <p>
      I recently CTO'd at
      <a href="https://excavaite.com" class="link">Excavaite</a>, an agentic intellectual property
      mining and protection platform.
    </p>

    <p>
      Previously, I worked at
      <a href="https://about.meta.com" class="link">Meta</a>
      on CodeGen and at
      <a href="https://www.confluent.io" class="link">Confluent</a>
      on core Kafka metadata. Earlier, I trained CV models for grape and leaf-mineral analysis at
      <a href="https://www.agrofocal.com" class="link">Agrofocal</a>, and explored diffusion for
      autonomous-vehicle perception in the
      <a href="https://bzhou.ucla.edu" class="link">UCLA VAIL Lab</a>.
    </p>

    <p>
      Outside the office, I'm an avid climber and traveler, and a returning reader and pianist. Most
      of all, I enjoy talking and philosophizing with interesting people.
    </p>

    <SocialLinks />
  </section>

  <div class="horizon">
    <AsciiHorizon />
  </div>
</div>

<style>
  .bio > :global(p + p) {
    margin-top: 1.25rem;
  }

  .org {
    white-space: nowrap;
  }

  .org img {
    display: inline;
    width: 0.875em;
    height: 0.875em;
    border-radius: 2px;
    vertical-align: -0.075em;
  }

  .bio > img {
    float: right;
    width: clamp(6rem, 27%, 13rem);
    height: auto;
    margin: 0.375rem 0 0.25rem 1.5rem;
  }

  .horizon {
    clear: both;
    padding-top: 3rem;
  }
</style>
