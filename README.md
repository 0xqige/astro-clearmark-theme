# ClearMark

ClearMark is a compact Astro blog starter built for content that should stay easy to read for both humans and AI systems. It keeps the structure small while shipping a few useful content features by default:

- reading time and word count
- automatic excerpts
- math rendering with KaTeX
- responsive table of contents
- static search with Pagefind
- RSS, sitemap, and OG image generation

## What It Is

`clearmark` was built from a minimal Astro blog base with a lighter set of reading-oriented enhancements and clearer content structure. The result is easier to customize than a larger documentation theme while still feeling more capable than a plain starter.

The current default content is a small ClearMark starter set with no bundled legacy article set.

## Project Structure

```bash
clearmark/
├── public/
│   ├── clearmark-og.jpg
│   ├── favicon.svg
│   └── pagefind/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   │   └── blog/
│   ├── layouts/
│   ├── pages/
│   ├── plugins/
│   ├── styles/
│   ├── utils/
│   ├── config.ts
│   ├── constants.ts
│   └── content.config.ts
└── astro.config.ts
```

## Content Model

Starter posts live in `src/data/blog/`.

Supported frontmatter:

```yaml
---
title: Example Post
description: Short summary used for cards and SEO.
pubDatetime: 2026-03-20T09:00:00Z
modDatetime: 2026-03-20T10:00:00Z # optional
featured: false                   # optional
draft: false                      # optional
tags: [starter, docs]             # optional
category: Guides                  # optional
image: ./cover.png                # optional
ogImage: ./social.png             # optional
---
```

Derived content metadata:

- `minutes`
- `words`
- `excerpt`

## Running Locally

```bash
pnpm install
pnpm run dev
```

The dev server starts at `http://localhost:4321`.

## Build Commands

```bash
pnpm run build
pnpm run preview
pnpm run lint
pnpm run format:check
```

`pnpm run build` will regenerate `public/llms.txt` and `public/llms-full.txt` before Astro build. These files are build artifacts and are gitignored by default.

`pnpm run build` runs:

1. `astro check`
2. static site build
3. Pagefind indexing
4. replace `public/pagefind` with freshly generated search assets

## Customization Order

The safest first edits are:

1. `src/config.ts` for site metadata
2. `src/constants.ts` for social links
3. `src/styles/global.css` for colors and surfaces
4. `src/data/blog/` for starter content

After that, adjust layout and page structure if your content model is stable.

## Notes

- The starter currently uses Astro 5 and Tailwind CSS 4.
- The homepage and article layouts have already been tuned for both desktop and mobile.
- Search only indexes pages that include `data-pagefind-body`.

## License

This project retains an MIT-compatible upstream base. Review the repository metadata and notices before publishing it as your own standalone package.
