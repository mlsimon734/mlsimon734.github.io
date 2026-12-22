<script lang="ts">
  import OceanSunsetVgpu from "#lib/components/OceanSunsetVgpu.svelte";
  import Seo from "#lib/components/Seo.svelte";
</script>

<Seo
  title="Santa Monica Bay"
  path="/misc/santa-monica-bay"
  description="The view from the Santa Monica pier right now, drawn in particles from live weather."
/>

<div class="layout-md">
  <h1 class="heading2">Santa Monica Bay</h1>
</div>

<div class="bleed">
  <OceanSunsetVgpu />
</div>

<div class="layout-md">
  <div class="prose mt-6">
    <p>
      The view is from the end of the pier, facing where the sun sets today. The sun and stars are
      in their real positions over Los Angeles for this minute, and the moon's is approximate. Live
      wind, cloud cover and humidity shape the waves, clouds and haze. The motion is borrowed from <a
        href="https://github.com/cullenwebber/three-ml-sharp">three-ml-sharp</a
      >
      by cullenwebber. Built with <a href="https://github.com/vercel-labs/vgpu">vgpu</a> on WebGPU.
    </p>
    <p><a href="/misc/santa-monica-bay/webgl">The earlier WebGL version</a></p>
  </div>
</div>
