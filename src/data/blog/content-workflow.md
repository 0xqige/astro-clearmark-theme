---
author: Astro Fusion
pubDatetime: 2026-03-19T15:30:00Z
title: A Practical Content Workflow for AstroFusion
lang: en
translationKey: content-workflow
featured: true
draft: false
tags:
  - docs
  - workflow
description: A simple publishing workflow for keeping posts, notes, and reference articles organized inside AstroFusion.
---

AstroFusion works best when the content workflow stays as simple as the theme itself.

## A useful content split

For small teams, three content buckets are usually enough:

- notes for short updates
- guides for evergreen references
- releases for visible product changes

## Frontmatter discipline

Keep frontmatter focused on what improves discovery and maintenance:

- `title`
- `description`
- `pubDatetime`
- `tags`
- `featured`
- `draft`

Only add `modDatetime` when the update matters to readers.

## Writing with the homepage in mind

Featured slots should explain the site. Recent posts should show momentum. If every post is treated as equally important, the homepage will flatten out.

## A good default review pass

Before publishing, verify:

1. the description still reads naturally out of context
2. headings create a useful table of contents
3. code blocks have enough context around them
4. tags are specific enough to help search
