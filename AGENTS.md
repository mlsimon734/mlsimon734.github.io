# Project Conventions

## Package Manager

Use `bun` — not `npm`. All commands: `bun run`, `bun install`, `bunx`, etc.

## Dev Server

`bun run dev` runs Vite through [portless](https://github.com/vercel-labs/portless), installed
globally (`bun add -g portless`), so every checkout gets a stable HTTPS URL instead of a port:
`https://mlsimon734-github-io.localhost` for the main checkout, and
`https://<branch>.mlsimon734-github-io.localhost` for a worktree, named after the last segment of
its branch. Parallel worktrees never fight over a port. `bunx vite dev` still serves without it.

Agents: start the dev server with the sandbox off. Portless 0.15.8 counts any process it cannot
signal as dead, and inside the sandbox that is every process outside it, so a sandboxed
`bun run dev` deletes other checkouts' routes when it registers its own.

## Stack

- SvelteKit 3 + Svelte 5 + Tailwind CSS 4 + TypeScript
- Static site (GitHub Pages) via `@sveltejs/adapter-static`

## TypeScript

`bun run check` and `bun run check:watch` use TypeScript 7 through `svelte-check --tsgo`. The native
compiler is installed as the `@typescript/native` alias. Keep `typescript` on version 6 because
SvelteKit and Svelte tooling still require its JavaScript compiler API. This is the
[supported Svelte setup](https://github.com/sveltejs/language-tools/blob/master/packages/svelte-check/README.md#typescript-7-supports).
The Renovate rule targets only the `typescript` dependency name so the native alias can receive 7.x
updates.

## Linting & Formatting

- `bun run lint` — oxlint (lints `<script>` blocks of `.svelte` plus `.ts`/`.js`)
- `bun run lint:fix` — apply oxlint auto-fixes
- `bun run format` — prettier (with `prettier-plugin-svelte` + `prettier-plugin-tailwindcss`)
- `bun run format:check` — verify formatting without writing
- Config in `.prettierrc`: 2-space, double quotes, trailing commas, 100 col
- Markdown uses `proseWrap: "always"` at the shared 100 col — paragraphs hard-wrap on format, so
  prose diffs stay line-scoped instead of one long line. Don't hand-wrap; let `bun run format` do
  it.

## Fonts

- Serif: Newsreader (`--font-serif`), the face for everything but code. There is no sans.
- Mono: JetBrains Mono (`--font-mono`)

## Color Palette

Warm sunset theme using CSS custom properties:

- `--color-warm-*` (50–800) — warm neutrals
- `--color-sunset-amber-*` (50–500) — primary accent
- `--color-sunset-orange-*` (400–500) — secondary accent

## Patterns

- The site has four destinations, named by plain-word links in the header: `/` carries the bio and
  the ASCII horizon; `/research` lists the research; `/writing` lists the posts; `/misc` holds
  everything else (side projects, quotes, links) as short labelled lists. Under them sit the art
  pieces at `/projects/*`, linked from `/misc`, and the posts at `/writing/[slug]`, whose back link
  points at `/writing`.
- `/misc` is a markdown page, `src/routes/misc/+page.md`: a `###` label and a bullet list per
  section, styled by `.prose`. Add a section by adding a label and a list.
- The lists share their styles (`.section-head`, `.entry`, `.entry-title`, `.entry-desc`,
  `.entry-figure`) as global classes in `src/app.css`. A page's `<h1>` is a lowercase `.heading2`,
  as on the art pages.
- Margin notes are the signature device: a `.margin-row` holds a block and an optional second child
  (usually a `.margin-note`), set in a right-hand margin column on wide screens and directly under
  the block on narrow ones. They are global classes in `src/app.css`, so markdown posts can use them
  as plain HTML.
- No entrance or scroll animation, icon rows, or arrow glyphs on links. Type and spacing do the
  work; links use the `.link` underline.
- `aria-hidden="true"` on decorative elements
- Respect `prefers-reduced-motion` (the horizon and particle pieces do)

## Blog Posts

Posts are markdown in `src/posts/`, rendered by [mdsvex](https://mdsvex.pngwn.io/) through the
existing site — there is no separate blog platform. Drafting happens in Obsidian; publishing means
copying the finished markdown into `src/posts/`.

Frontmatter is the contract in `PostMeta` (`src/lib/posts.ts`):

```yaml
---
title: "Post Title"
date: "2026-07-25" # ISO YYYY-MM-DD; drives sort order and sitemap lastmod
description: "One sentence. Used on the index and as the meta description."
draft: true # optional
---
```

- The filename is the slug: `src/posts/lobsters-first.md` → `/writing/lobsters-first`.
- `draft: true` keeps a post out of the homepage list, the sitemap, and the prerendered build, and
  marks it `noindex`. Drafts still render in `bun run dev` so you can read them in place.
- The homepage lists posts through `src/routes/+page.ts`. `/writing/[slug]` is prerendered;
  `entries()` in `src/routes/writing/[slug]/+page.ts` enumerates published posts so nothing depends
  on the crawler finding a link.
- `src/routes/sitemap.xml/+server.ts` picks up posts automatically.

Body styles live in the global `.prose` block in `src/app.css` — they must stay unscoped, since the
markup comes from mdsvex rather than a `.svelte` file.

**Gotcha:** mdsvex parses `{` as a Svelte expression. Escape literal braces as `\{`, or put the run
inside a fenced code block.

**Gotcha:** mdsvex 1.x has its own parser, not CommonMark. Write italics as `_x_` and bold as
`**x**`: `*x*` renders bold and `__x__` renders italic. Skip `@mdsvex/migrate` on posts, since it
rewrites bold to `*x*`, which Prettier then turns into italics. Bare URLs need `<https://…>`, a hard
line break is a trailing `\`, and in prose `--` is an en dash and `---` an em dash. Two `~` in a
paragraph make a subscript, so write "about 150k" as `\~150k`.
