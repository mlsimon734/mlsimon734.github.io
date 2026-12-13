<script lang="ts">
  let { class: className = "" }: { class?: string } = $props();

  const links: { label: string; href: string }[] = [
    { label: "email", href: "mailto:mlsimon@cs.ucla.edu" },
    { label: "github", href: "https://github.com/mlsimon734" },
    { label: "scholar", href: "https://scholar.google.com/citations?user=A9w7q54-NEUC&hl=en" },
    { label: "linkedin", href: "https://linkedin.com/in/michael-simon02" },
    { label: "x", href: "https://x.com/mlsimon0" },
    { label: "cv", href: "/cv.pdf" },
    { label: "résumé", href: "/resume.pdf" },
  ];
</script>

<p class={className}>
  {#each links as link, i (link.href)}
    {#if i > 0}<span aria-hidden="true">{"\u00a0· "}</span>{/if}<a
      href={link.href}
      class="link"
      target={link.href.startsWith("mailto:") ? undefined : "_blank"}
      rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}>{link.label}</a
    >
  {/each}
</p>
