---
author: ClearMark
pubDatetime: 2026-03-21T08:20:00Z
title: Build a Bilingual Site
slug: guide-build-bilingual-site.en
lang: en
translationKey: guide-build-bilingual-site
draft: false
tags:
  - clearmark-guide
  - multilingual
category: Guide
description: When maintaining Chinese and English content in ClearMark, learn how to organize language versions, translation mapping, page entry points, and long-term maintenance strategy.
summary: ClearMark already ships with a Chinese and English page structure. What you still need to decide is which content is worth maintaining in two languages, how to use `lang` and `translationKey`, and how to keep language switching, search, and content updates consistent over time.
---

The hardest part of a multilingual site is not whether language switching works. It is whether the relationship between versions becomes chaotic over time. ClearMark already prepares the structural foundation.

## The language base in the current theme

This repository clearly supports:

- `zh`
- `en`

Chinese is the default language, and English pages use the `/en/` prefix. The language switcher is already wired into the layouts and post pages.

## How the theme actually decides two posts are translations of each other

In the current repository, translation relationships are not guessed from file names. They are determined through two pieces together:

- the same `translationKey`
- files at the same content layer

That means if you want two posts to map to each other in the language switcher, similar titles are not enough. They must share a `translationKey`.

## `translationKey` is the core of bilingual content

If you want a Chinese post and an English post to be recognized as two versions of the same content, they must share the same `translationKey`.

For example:

- Chinese post: `translationKey: guide-start-clearmark`
- English post: `translationKey: guide-start-clearmark`

That is what lets the language switcher know they correspond.

## `lang` and `translationKey` need to be read together

For bilingual content, at minimum these two fields must stay stable:

- `lang`
- `translationKey`

For example:

```yaml
---
title: Start ClearMark
lang: en
translationKey: guide-start-clearmark
---
```

```yaml
---
title: 启动 ClearMark
lang: zh
translationKey: guide-start-clearmark
---
```

The title, summary, and publication time can differ between versions, but the logic of these two fields must stay clear.

## When the language switcher shows that another version is unavailable

The current language switcher does not force bilingual coverage.
If the other language version does not exist, it shows that the current page has no matching version in that language.

That means you can safely:

- publish Chinese first
- add English later
- translate only the core content

The theme does not break if one language version is temporarily missing.

## When bilingual content is worth the effort

Not every post needs to be maintained in two languages. The content that usually deserves bilingual support first is:

- site introductions
- core onboarding guides
- evergreen guides
- product explanations for international readers

High-frequency short updates usually do not need to stay bilingual at the same pace.

## Which content to translate first for the best payoff

If your capacity is limited, prioritize:

1. content that will stay featured on the homepage
2. posts that new readers are most likely to encounter first
3. site positioning and core usage instructions
4. guides that are often shared or cited

That usually produces the best return for the effort.

## A steadier maintenance strategy

A practical approach is to run the whole series in Chinese first, then add English only for the most important pieces.
That is more realistic than forcing every post to be bilingual from day one, and it fits most team capacity better.

## A more realistic bilingual publishing workflow

You can use this flow directly:

1. write the Chinese original first
2. publish it with `lang: zh`
3. reserve a stable `translationKey`
4. when the English version is ready, add the matching article with `lang: en`
5. then verify the language switcher and route mapping

The benefit is that you reserve structure for bilingual publishing from the first day without slowing down every publish with a mandatory translation step.

## Routes and slugs are also part of the bilingual strategy

The current theme generates article paths from the post `slug` and the current language:

- Chinese posts use `/posts/...`
- English posts use `/en/posts/...`

That means you can keep slugs semantically similar across languages, or name them differently to fit each language.
But whether or not the slug matches, `translationKey` should stay stable.

## Search and bilingual content

The search system recognizes language and filters by the language information on the page.
So bilingual content is not one mixed page of two texts. Each language version participates in search and indexing as its own page.

That matters because:

- Chinese readers are not overwhelmed by English results
- English readers can stay inside their own language path

## When not to force full bilingual coverage

If these conditions apply, you do not need to start with a fully bilingual site:

- content updates happen frequently
- the team does not have stable translation resources
- readers mostly use a single language
- many posts have a short lifecycle

In those cases, bilingual core pages and evergreen content are enough.

## Do not treat bilingual work as pure copy translation

Bilingual content affects:

- route structure
- search filtering
- page-level switching
- SEO and language declarations

So it is not only text translation. It is part of the site's information architecture. ClearMark already provides the framework. The remaining work is a content strategy decision.

## A quick review before publishing a new language version

Every time you add another language version, quickly confirm:

1. whether `lang` is correct
2. whether `translationKey` matches the original
3. whether the article is really worth bilingual maintenance
4. whether the language switcher can find the counterpart
5. whether the title, summary, and tags still fit that language's readers

If these stay stable, the bilingual site will not drift out of control as content grows.
