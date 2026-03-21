---
author: ClearMark
pubDatetime: 2026-03-21T09:30:00Z
title: Replace Site Information
slug: guide-replace-site-info.en
lang: en
translationKey: guide-replace-site-info
draft: false
tags:
  - clearmark-guide
  - configuration
category: Guide
description: Turn the default theme into your own site by replacing site metadata, author profile details, social links, and the global visual tone.
summary: The configuration layer is the highest-leverage place to start customizing ClearMark. Once `src/config.ts`, `src/constants.ts`, and the global color variables are correct, the title, author, RSS, OG images, structured data, and overall tone all switch to your own identity.
---

Many people start by changing the homepage layout, but that is rarely the highest-return first step. The most important thing to replace in ClearMark is site identity. As long as the configuration layer still uses defaults, the site still feels like a demo project no matter how polished it looks.

## Why this deserves careful work first

Site information does not only show up on the About page or in the footer. It also feeds places you may not notice at first glance:

- browser titles
- page descriptions
- Open Graph share data
- RSS output
- structured data
- author information
- default timezone and language

That means a few lines in `src/config.ts` shape the identity statement of almost the entire site.

## Update `src/config.ts` first

This file controls the core global settings. The current repository includes:

- `website`
- `author`
- `profile`
- `title`
- `desc`
- `ogImage`
- `lightAndDarkMode`
- `postPerIndex`
- `postPerPage`
- `scheduledPostMargin`
- `showArchives`
- `showBackButton`
- `editPost`
- `dynamicOgImage`
- `dir`
- `lang`
- `timezone`

If defaults remain here, SEO output, OG images, RSS, and structured data will all continue to carry example site information.

## What these fields affect

### Fields directly tied to site identity

- `website`
  The full site URL. It affects canonical URLs, RSS, OG, and other absolute URLs. This must be your real production domain, not a local address.
- `author`
  The default author name. When frontmatter does not define an author, the theme falls back to this value.
- `profile`
  The author homepage. The author link in structured data uses it, usually pointing to your About page.
- `title`
  The site title. It appears in browser titles, homepage copy, and site-level OG output.
- `desc`
  The site description. It appears on the homepage, in meta descriptions, and in some structured data.
- `ogImage`
  The default site-level share image, usually stored under `public/`.

### Fields tied to site behavior

- `lightAndDarkMode`
  Whether light and dark theme switching is enabled. Turn it off here if you only want a single theme.
- `postPerIndex`
  How many posts the homepage shows at a time.
- `postPerPage`
  How many posts each `/posts/` page shows.
- `scheduledPostMargin`
  The tolerance window for scheduled publishing, in milliseconds. The default is 15 minutes to reduce timezone and build-timing edge cases.
- `showArchives`
  Whether to show the archive entry point.
- `showBackButton`
  Whether post detail pages show a back button.
- `editPost`
  Whether to show an edit-page link. Only enable it when the repository URL and edit path are actually ready.
- `dynamicOgImage`
  Whether posts without their own `ogImage` should receive an automatically generated post OG image.

### Fields tied to language and layout

- `dir`
  Text direction. The default is `ltr`. You only need to change it for right-to-left languages such as Arabic or Hebrew.
- `lang`
  The default HTML language. In this theme, a Chinese-first site uses `zh`.
- `timezone`
  The global default timezone. Posts inherit it if they do not declare their own.

## A more realistic example

If you want to turn the theme into your own content site, you could start with something like this:

```ts
export const SITE = {
  website: "https://notes.example.com/",
  author: "Qige",
  profile: "https://notes.example.com/about/",
  desc: "A bilingual note site about product, engineering, and content work.",
  title: "Qige Notes",
  ogImage: "site-og.jpg",
  lightAndDarkMode: true,
  postPerIndex: 6,
  postPerPage: 8,
  scheduledPostMargin: 15 * 60 * 1000,
  showArchives: true,
  showBackButton: false,
  editPost: {
    enabled: false,
    text: "Edit page",
    url: "",
  },
  dynamicOgImage: true,
  dir: "ltr",
  lang: "zh",
  timezone: "Asia/Shanghai",
} as const;
```

Do not chase the perfect configuration in the first round. What matters first is replacing the identity fields correctly.

## The most commonly overlooked fields

People customizing a theme for the first time often miss these:

- `website`
  If it still points at the example domain, your canonical URLs and RSS will be wrong.
- `profile`
  If you built an About page but forgot to update this, the author link still points somewhere else.
- `ogImage`
  If you do not replace the default image, shared links still show the example artwork.
- `timezone`
  If your publishing schedule is for Chinese readers but the timezone stays elsewhere, date display becomes confusing.
- `editPost`
  If you enable it before configuring it fully, users get a broken edit entry.

## Then check `src/constants.ts`

This file mainly contains two groups:

- the site's own social links in `SOCIALS`
- post sharing links in `SHARE_LINKS`

In the default repository, `SOCIALS` is still an empty array. If you want your own GitHub, X, LinkedIn, or email entry points to show up in the footer or elsewhere, add them here.

## How to fill `SOCIALS`

If you want the site to expose your GitHub, X, LinkedIn, or email, add objects here. The basic idea is simple: name, URL, and icon.

You do not need to fill every platform at once. For a personal site, the smallest useful set is usually:

- GitHub
- X or a personal publishing platform
- email

If those links are not ready, it is better to hide them for now than to ship broken links.

## `SHARE_LINKS` usually does not need early changes

`SHARE_LINKS` powers the "share to" buttons on post pages, and the defaults already work.
Unless you know you want to remove certain platforms, this is not usually a first-round change.

Your own `SOCIALS` is more important because it says who you are.

## Keep the first style pass light

ClearMark's colors live mainly in `src/styles/global.css`. If you only want to replace the default tone first, these are usually enough:

- background color
- foreground color
- border color
- accent color
- surface depth

Change colors and surface depth first, then decide whether component-level styling needs to change. That is lower risk.

## Which variables matter most in `src/styles/global.css`

The visual foundation mainly comes from a group of CSS variables. The key ones are:

- `--background`
- `--foreground`
- `--accent`
- `--accent-strong`
- `--border`
- `--surface`
- `--surface-strong`
- `--shadow`

You can start by changing only those variables for both light and dark themes. Once they change, the whole site tone shifts immediately.

For example:

```css
:root,
html[data-theme="light"] {
  --background: #f7f4ec;
  --foreground: #1f1d1a;
  --accent: #0f766e;
  --accent-strong: #0b5f58;
  --border: #1f1d1a;
  --surface: #fffdf7;
  --surface-strong: #efe7d3;
  --shadow: #1f1d1a;
}
```

Changes like this are low risk because they do not touch layout structure. They only redefine the global visual variables.

## Do not forget to replace default images

The default share image referenced by `ogImage` lives under `public/`.
For a real site, you should at least replace:

- the default site OG image
- the favicon
- the cover image used on the About page

Otherwise, even when readers see your content, they keep running into the theme's original assets.

## Starter posts are also part of site identity

Many people postpone content replacement to the end, but starter posts are part of your brand. As long as the homepage still shows posts that are not yours, visitors will struggle to understand whose site this is.

At minimum, prepare:

- one post that introduces the site
- one evergreen guide
- one changelog or update post

That immediately gives the homepage a clearer hierarchy.

## A good order for the first replacement pass

1. update domain, title, author, description, and timezone in `src/config.ts`
2. replace the default site images under `public/`
3. add your own `SOCIALS` in `src/constants.ts`
4. change the light and dark theme variables in `src/styles/global.css`
5. replace the starter posts in `src/data/blog/`
6. only then decide whether layout and components need to change

## A simple review checklist

After the changes, quickly check:

- whether the homepage title is already your site name
- whether the About page no longer mentions ClearMark's default positioning
- whether the browser tab title is correct
