<script lang="ts">
  import ForestVgpu from "#lib/components/ForestVgpu.svelte";
  import Seo from "#lib/components/Seo.svelte";
</script>

<Seo
  title="Overgrown"
  path="/misc/overgrown"
  description="A street that a forest has taken back, drawn in particles."
/>

<div class="layout-md">
  <h1 class="heading2">Overgrown</h1>
</div>

<div class="bleed">
  <ForestVgpu />
</div>

<div class="layout-md">
  <div class="prose mt-6">
    <p>
      The idea was a cyberpunk street that a forest has taken back. I generated the image with
      Gemini, estimated its depth with <a href="https://github.com/microsoft/MoGe">MoGe-2</a>, and
      turned the pixels into particles. The motion and camera are borrowed from
      <a href="https://github.com/cullenwebber/three-ml-sharp">three-ml-sharp</a>
      by cullenwebber. Built with <a href="https://github.com/vercel-labs/vgpu">vgpu</a> on WebGPU.
    </p>
  </div>
</div>
