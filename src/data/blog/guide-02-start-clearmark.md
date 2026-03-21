---
author: ClearMark
pubDatetime: 2026-03-21T09:40:00Z
title: Start ClearMark
slug: guide-start-clearmark.en
lang: en
translationKey: guide-start-clearmark
draft: false
tags:
  - clearmark-guide
  - getting-started
category: Guide
description: Get ClearMark running with the shortest path possible, then understand what the development, build, preview, and checking commands are each responsible for.
summary: The barrier to starting ClearMark is low. What matters more is understanding what `dev`, `build`, `preview`, and `lint` each verify, and which pages and signals you should inspect after the first startup.
---

For a content theme, the best startup experience is seeing the homepage in a few minutes, not spending half a day cleaning up scaffolding first.

## Before you begin, know what commands you will use

The core commands are defined in `package.json`. The most common ones are:

- `pnpm run dev`
- `pnpm run build`
- `pnpm run preview`
- `pnpm run lint`
- `pnpm run format:check`

If you understand the boundary of responsibility for each one, the rest of the experience becomes much smoother.

## The minimum startup flow

Install dependencies first, then start the local development environment:

```bash
pnpm install
pnpm run dev
```

The development server runs at `http://localhost:4321` by default.

If you only want to see the site quickly, that is enough to get started.

## What `pnpm run dev` is actually good for

Development mode is best for:

- editing article copy
- adjusting layout and styles
- previewing page structure
- quickly checking whether interactions still work

Its advantage is fast feedback, but it is not a complete simulation of the production site.

## What the other common commands do

### `pnpm run build`

This is the most important command. In this repository it runs:

1. `astro check`
2. `astro build`
3. `pagefind --site dist`
4. replace `public/pagefind/` with the latest search index

The most important part is still `pnpm run build`, because ClearMark's search depends on Pagefind and the complete index is only generated during the build.

### `pnpm run preview`

This command serves the production build locally.
If you want to confirm what the deployed site will roughly look like, use `preview`, not only `dev`.

### `pnpm run lint`

This command mainly handles style and static quality checks.
It does not replace a build, but it helps catch obvious issues earlier.

### `pnpm run format:check`

Once you start editing content or code in batches, this command helps confirm that formatting still matches the project conventions.

## Why you need to look at both development mode and build mode

Development mode is good for editing copy, tuning layout, and fast previews.
Build mode is what confirms that the site is complete and usable when it is actually deployed.

The following pieces are especially worth checking after a build:

- whether search works
- whether RSS is generated
- whether the sitemap is output
- whether OG images work
- whether no article is hidden by a future date unexpectedly

## A steadier first-start flow

If you want fewer surprises, use this order the first time:

1. `pnpm install`
2. `pnpm run dev`
3. check the homepage, post page, and search page in the browser
4. `pnpm run build`
5. `pnpm run preview`

That flow lets you verify both development ergonomics and production output.

## What to check first after startup

Browse the site in this order:

1. the homepage, to confirm featured posts and recent posts both render
2. a post detail page, to confirm the summary, table of contents, tags, sharing, and previous or next links work
3. the search page, to confirm the UI loads
4. the tag page and archive page, to confirm content aggregation works
5. the About page, to confirm the site introduction is still the default copy

You will quickly see which parts still need to be replaced with your own content.

## What to inspect on each page

### Homepage

Focus on:

- whether the site title and intro are still default copy
- whether the featured section makes sense
- whether the latest post list has content
- whether tags, RSS, and navigation links work

### Post detail page

Focus on:

- whether title, author, and date are correct
- whether the summary block appears
- whether the table of contents is generated
- whether code block styling and the copy button work
- whether the previous and next path makes sense

### Search page

Focus on:

- whether the search UI loads
- whether the input appears
- whether article content can actually be found after a build

### Tag page and archive page

Focus on:

- whether tags aggregate correctly
- whether pagination is correct
- whether the archive page renders as expected

### About page

Focus on:

- whether the site introduction is still example content
- whether the image and links are still default assets

## A practical standard for the first startup

Do not rush to judge whether the theme looks good at first start. Ask the more important questions first:

- does it start cleanly
- is the page structure complete
- are content pages already readable
- does the build pass cleanly

If those are stable, customization is worth doing next.

## A common misunderstanding

Some people see no search results and assume the Pagefind setup is broken. In this theme, the more common reason is simply that no full build has been run yet.

So before you doubt the search setup, run:

```bash
pnpm run build
```

Another common misunderstanding is assuming that if something works in development mode, it must also be fine in production.
For a content site, that is too optimistic. Search, RSS, sitemap, and OG images are all worth checking against the build output.

## Where to investigate first if the first startup fails

Check in this order:

1. whether dependencies were installed completely
2. whether the Node or pnpm version is unusual
3. whether the frontmatter in `src/data/blog/` contains mistakes
4. whether the issue only appears during the build stage

Many cases that look like a broken theme end up being a single article with frontmatter that does not match the content model.

## The first real task after startup

Do not rush into layout changes. Update the site name, author, and description in `src/config.ts` first, then replace the starter posts in `src/data/blog/`. For most people using a theme, those two places contain the real first round of changes.

If you have already finished the startup flow, read `Replace Site Information` next. If you are ready to start publishing immediately, go straight to `Publish Your First Post`.
