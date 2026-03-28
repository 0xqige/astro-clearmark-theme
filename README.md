# ClearMark

[![English](https://img.shields.io/badge/lang-English-blue.svg)](./README.md) [![中文](https://img.shields.io/badge/lang-中文-red.svg)](./README_CN.md)

A clean, structured Astro blog theme optimized for **both human readers and AI systems**.

ClearMark focuses on making published content **readable, parseable, and citable** across search engines, AI summarizers, RSS readers, and human browsers — without visual gimmicks.

![ClearMark Preview](./public/clearmark-og.jpg)

## Features

**Content Experience**
- Reading time & word count
- Automatic excerpt generation
- Responsive table of contents (auto-generated for long posts)
- KaTeX math rendering
- Code highlighting with diff / line highlight annotations

**Search & Discovery**
- [Pagefind](https://pagefind.app/) static full-text search
- RSS feed
- Auto-generated sitemap
- Tags & archives pages

**SEO & AI Readability**
- Dynamic OG image generation
- Semantic HTML structure
- Build-time `llms.txt` / `llms-full.txt` generation (structured content for AI crawlers)
- Stable frontmatter metadata model

**Internationalization**
- Built-in Chinese / English bilingual support
- Directory-based i18n routing

**Developer Experience**
- Astro 5 + Tailwind CSS 4
- Light / dark mode
- Responsive layout, mobile-friendly
- Full TypeScript coverage
- ESLint + Prettier
- GitHub Actions CI out of the box

## Quick Start

```bash
git clone https://github.com/0xqige/astro-clearmark-theme.git
cd astro-clearmark-theme
pnpm install
pnpm run dev
```

Dev server runs at `http://localhost:4321`.

## Project Structure

```
clearmark/
├── public/
│   ├── clearmark-og.jpg
│   ├── favicon.svg
│   └── pagefind/
├── src/
│   ├── assets/           # Icons and static assets
│   ├── components/       # Astro / React components
│   ├── data/blog/        # Blog posts (Markdown)
│   ├── i18n/             # i18n configuration
│   ├── layouts/          # Page layouts
│   ├── pages/            # Route pages
│   ├── plugins/          # remark / rehype plugins
│   ├── styles/           # Global styles
│   ├── utils/            # Utility functions
│   ├── config.ts         # Site metadata
│   ├── constants.ts      # Social links & share config
│   └── content.config.ts
└── astro.config.ts
```

## Content Model

Posts live in `src/data/blog/`. Supported frontmatter:

```yaml
---
title: Post Title
description: Summary for cards and SEO
pubDatetime: 2026-03-20T09:00:00Z
modDatetime: 2026-03-20T10:00:00Z  # optional
featured: false                     # optional, pin to homepage
draft: false                        # optional
tags: [astro, blog]                 # optional
category: Guides                    # optional
image: ./cover.png                  # optional, post cover
ogImage: ./social.png               # optional, social share image
---
```

Derived at build time: `minutes`, `words`, `excerpt`.

## Customization Order

1. **`src/config.ts`** — Site name, description, author
2. **`src/constants.ts`** — Social links and share channels
3. **`src/styles/global.css`** — Colors and visual style
4. **`src/data/blog/`** — Replace with your own posts

## Commands

| Command | Description |
|---------|-------------|
| `pnpm run dev` | Start dev server |
| `pnpm run build` | Production build (type check + Pagefind index + llms.txt) |
| `pnpm run preview` | Preview build output |
| `pnpm run lint` | ESLint check |
| `pnpm run format:check` | Prettier format check |
| `pnpm run format` | Auto-format |

## Tech Stack

- [Astro](https://astro.build/) 5 — Static site framework
- [Tailwind CSS](https://tailwindcss.com/) 4 — Utility-first CSS
- [Pagefind](https://pagefind.app/) — Static full-text search
- [KaTeX](https://katex.org/) — Math rendering
- [Satori](https://github.com/vercel/satori) — OG image generation
- [Sharp](https://sharp.pixelplumbing.com/) — Image processing

## Credits

ClearMark is derived from [AstroPaper](https://github.com/satnaing/astro-paper) by Sat Naing (MIT License). See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

## License

MIT
