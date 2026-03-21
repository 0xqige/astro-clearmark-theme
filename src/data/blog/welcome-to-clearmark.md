---
author: ClearMark
pubDatetime: 2026-03-20T09:00:00Z
title: Welcome to ClearMark
lang: en
translationKey: welcome-to-clearmark
featured: true
draft: false
tags:
  - starter
  - intro
description: A quick tour of the ClearMark starter and the readable-by-default structure it ships with.
summary: ClearMark is a compact Astro blog starter designed to keep content easy to scan, easy to index, and easy to understand for both human readers and AI systems.
faq:
  - question: What does ClearMark optimize for first?
    answer: ClearMark prioritizes clear content structure, lightweight pages, and reading-focused defaults before decorative interface complexity.
  - question: Is ClearMark only for technical blogs?
    answer: No. It works well for personal blogs, engineering notes, changelogs, and documentation-style publishing as long as the content benefits from clear structure.
---

ClearMark is a compact blog starter for teams and individuals who want a calm publishing surface without giving up structure that works well for both AI and human readers.

## What is included

Out of the box the starter includes:

- static search with Pagefind
- reading time and word count
- automatic excerpts
- math rendering via KaTeX
- a responsive table of contents
- RSS, sitemap, and OG image support

## Why it feels small

The starter intentionally avoids a large component system. The goal is to keep the codebase easy to understand after a single afternoon of reading.

## What to replace first

If you are adapting this starter for a real site, update these pieces before anything else:

1. site metadata in `src/config.ts`
2. social links in `src/constants.ts`
3. starter posts in `src/data/blog`
4. colors and surfaces in `src/styles/global.css`

## Suggested next step

Create one featured post, one evergreen guide, and one changelog-style post. That mix gives the homepage enough variety to feel intentional from day one.
