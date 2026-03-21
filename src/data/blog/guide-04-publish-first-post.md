---
author: ClearMark
pubDatetime: 2026-03-21T09:20:00Z
title: Publish Your First Post
slug: guide-publish-first-post.en
lang: en
translationKey: guide-publish-first-post
featured: true
draft: false
tags:
  - clearmark-guide
  - writing
category: Guide
description: Start from a new Markdown file, walk through the full first-post flow in ClearMark, and understand what each frontmatter field actually does.
summary: Publishing in ClearMark is not complicated. What really determines post quality is whether the frontmatter is written clearly. The title, summary, tags, language, translation mapping, draft state, and FAQ all directly affect presentation, search, and structured output.
faq:
  - question: Which fields are required for a first post?
    answer: At minimum you should provide title, description, pubDatetime, lang, and translationKey. Add the others when needed.
---

All article content in ClearMark lives under `src/data/blog/`. Publishing your first post is essentially adding a new `.md` file there.

## Understand one thing before publishing

In this theme, frontmatter is not optional metadata.
It directly participates in:

- post list rendering
- search summaries
- tag aggregation
- structured data
- language switching
- OG images and sharing contexts

So publishing is not only writing the body. It is also writing clear content metadata.

## A minimal frontmatter

You can start from this template:

```yaml
---
author: Your Name
pubDatetime: 2026-03-21T08:30:00Z
title: Your First Post
slug: your-first-post
lang: en
translationKey: your-first-post
draft: false
tags:
  - clearmark-guide
description: Summarize the article in one complete sentence.
summary: Use one or two more sentences to explain why this post matters to readers.
---
```

Write the body directly after the frontmatter.

## What each common field does

### `title`

This controls the post title display, card recognition, and browser title.
Keep it specific instead of abstract.

### `description`

This is one of the most important fields to write carefully. It appears in list pages and search contexts, and it often shapes how shared previews are understood.
A steadier way to write it is to explain in one complete sentence what problem the post solves.

### `summary`

If you provide `summary`, the post detail page shows it before the body as a visible summary block.
It should usually be a little fuller than `description` and state the reader value directly.

### `tags`

This field powers tag aggregation and retrieval.
It is not decorative. It is part of classification and rediscovery.

### `lang`

The content collection in this repository requires every post to declare `lang`, with `zh` or `en` as allowed values.
If you are writing in English, use `en`.

### `translationKey`

This is the key mapping field for bilingual content.
If you later add a Chinese version, both language versions must share the same `translationKey`.

### `draft`

This controls whether the post is publicly visible.
If you are still drafting, not ready to publish, or just want the file in the repository first, set it to `true`.

### `featured`

This controls whether the post can appear as highlighted site content.
Do not overuse it. Reserve it for posts that best represent the site or deserve priority reading.

### `pubDatetime`

The publication time affects sort order, the previous and next links, and list ordering.
In ClearMark it is not decorative. It directly affects content organization.

### `modDatetime`

If the post later receives a meaningful update, add this field.
The theme prioritizes ordering by `modDatetime` or `pubDatetime`, so it can change how old or new a post appears.

### `faq`

If the post naturally answers a few recurring questions, write them as `faq`.
That way the page can show an FAQ block and support richer structured output.

## Which fields deserve the most attention

If your time is limited, at least write these carefully:

- `title`
- `description`
- `summary`
- `tags`
- `translationKey`

None of these are fields to fill mechanically. They affect whether people click and whether systems can understand the topic correctly.

## `draft` and publication timing

If you do not want the post to be public yet, set `draft` to `true`.
If you want time-based publishing, set `pubDatetime` to a future time and let the theme control visibility.

Both approaches let you prepare content in the repository without exposing it immediately.

## A fuller example for a tutorial post

If you are writing a tutorial in a series, the frontmatter can look more like this:

```yaml
---
author: ClearMark
pubDatetime: 2026-03-21T09:20:00Z
title: Publish Your First Post
slug: sample-guide-publish-first-post
lang: en
translationKey: sample-guide-publish-first-post
featured: true
draft: false
tags:
  - clearmark-guide
  - writing
category: Guide
description: Start from a new Markdown file and walk through the full first-post flow in ClearMark.
summary: This post explains what each frontmatter field does and what to check before publishing for the first time.
faq:
  - question: Which fields are required?
    answer: At minimum you should provide title, description, pubDatetime, lang, and translationKey.
---
```

That structure is already enough to support full tutorial presentation, summaries, tag aggregation, and FAQ output.

## What should your first post be about

The best opening post is usually not `Hello World`, but one of these:

- explain what this site is going to cover
- write the most useful beginner guide for readers
- document a real product or engineering update

That gives the homepage direction from day one instead of leaving it with placeholder content.

## Review it once before publishing

Before you merge, check:

1. whether the title is specific enough
2. whether `description` still makes sense out of context
3. whether `summary` deserves to appear before the body
4. whether `tags` really help search and archives
5. whether `translationKey` leaves room for future bilingual versions
6. whether `draft` and `featured` are set correctly

That step cuts down later rework significantly.

## Inspect the detail page once before publishing

After writing the post, at least check the rendered detail page once:

- does the summary block read naturally
- do the headings generate a useful table of contents
- are the tags reasonable
- is the date correct
- do code blocks or images render properly

If those are all smooth, your first post already looks like real content.

## One final suggestion

When publishing for the first time, do not only focus on whether the body text is finished.
In ClearMark, whether a post feels complete often depends just as much on whether the frontmatter was written with care.
