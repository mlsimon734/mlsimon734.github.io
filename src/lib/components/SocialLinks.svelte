<script lang="ts">
  import { FileText, Mail } from "@lucide/svelte";
  import { SiGithub, SiGooglescholar, SiX } from "@icons-pack/svelte-simple-icons";
  import AiCv from "./AiCv.svelte";
  import SiLinkedin from "./SiLinkedin.svelte";

  let { class: className = "" }: { class?: string } = $props();

  const links = [
    { label: "Email", href: "mailto:mlsimon@cs.ucla.edu", icon: Mail },
    { label: "GitHub", href: "https://github.com/mlsimon734", icon: SiGithub },
    {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=A9w7q54-NEUC&hl=en",
      icon: SiGooglescholar,
    },
    { label: "LinkedIn", href: "https://linkedin.com/in/michael-simon02", icon: SiLinkedin },
    { label: "X", href: "https://x.com/mlsimon0", icon: SiX },
    { label: "CV", href: "/cv.pdf", icon: AiCv },
    { label: "Résumé", href: "/resume.pdf", icon: FileText },
  ] as const;
</script>

<p class="social-links {className}">
  {#each links as link (link.href)}
    <a href={link.href} aria-label={link.label} title={link.label}>
      <link.icon size={20} title="" aria-hidden="true" />
    </a>
  {/each}
</p>

<style>
  .social-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    /* Lines the first icon up with the text; the links are padded for touch. */
    margin-left: -0.25rem;
  }

  a {
    display: block;
    padding: 0.25rem;
    color: var(--color-theme-muted);
  }

  a:hover {
    color: var(--color-theme-heading);
  }
</style>
