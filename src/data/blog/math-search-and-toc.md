---
author: Astro Fusion
pubDatetime: 2026-03-17T10:15:00Z
title: Math, Search, and TOC in One Lightweight Stack
lang: en
translationKey: math-search-and-toc
draft: false
tags:
  - features
  - docs
description: A compact overview of the reading features AstroFusion keeps by default and why they belong together.
---

AstroFusion keeps a narrow feature set, but the defaults are chosen to work together.

## Search

Pagefind gives static search without introducing a client-heavy application layer. That keeps the template deployable on simple hosting while still making older articles easy to recover.

## Math

Markdown plus `remark-math` and `rehype-katex` is enough for technical writing. You can write inline math like $E = mc^2$ and block expressions when the article needs more structure.

## Table of contents

The TOC is useful when headings carry real meaning. In AstroFusion it is responsive:

- on mobile it collapses
- on desktop it sits beside the article

## Why these three belong together

If a site has technical content, people need to scan, search, and jump. These features support that behavior directly without turning the theme into a documentation framework.
