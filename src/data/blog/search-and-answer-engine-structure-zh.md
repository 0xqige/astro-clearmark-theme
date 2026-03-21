---
author: ClearMark
pubDatetime: 2026-03-21T09:30:00Z
title: 为什么 ClearMark 默认对 SEO 和 GEO 更友好
lang: zh
translationKey: seo-and-geo-by-default
draft: false
tags:
  - SEO
  - GEO
  - 文档
description: 解释 ClearMark 如何让内容更容易被搜索引擎抓取、理解、总结，并更容易被生成式答案系统引用。
summary: ClearMark 通过清晰的文章结构、完整一致的元数据、分层 schema 输出，以及静态 HTML 中可直接读取的重要内容，让 SEO 和 GEO 都更容易做好。
faq:
  - question: ClearMark 主要解决了 SEO 和 GEO 的什么问题？
    answer: 它主要解决“页面语义不明确”的问题，让搜索引擎和 AI 系统更容易判断页面类型、摘要、作者、日期、语言和正文边界。
  - question: ClearMark 是把 GEO 当成一套独立技巧来做吗？
    answer: 不是。ClearMark 把 GEO 视为扎实 SEO 基础之上的延伸能力，再通过摘要、FAQ 和稳定结构降低 AI 抽取与引用的成本。
---

很多主题把 SEO 理解成一组 meta 标签，把 GEO 视为以后再说的问题。ClearMark 的做法更直接：只要页面结构足够明确、稳定、容易解析，它就会同时更利于搜索引擎和生成式答案系统使用。

## 问题在哪里

无论是传统搜索引擎，还是生成式答案系统，本质上都要先判断“这个页面到底在讲什么”。当下面这些情况出现时，理解成本就会迅速上升：

- 页面类型不明确
- 文章摘要藏得太深
- 作者和日期信息前后不一致
- 主要内容依赖客户端脚本才能看完整
- 标题只是视觉样式，看起来像结构，实际上没有结构

这些细节单看都不大，但叠在一起就会让抓取、理解、总结和引用都变得更困难。

## ClearMark 的解决方案

ClearMark 默认通过几条规则来解决这个问题：

- 按页面类型输出 schema，而不是把所有页面都当成 `BlogPosting`
- 在文章页稳定展示摘要、日期、作者、语言和标签
- canonical、Open Graph、Twitter 和 JSON-LD 使用同一套来源
- FAQ 同时输出静态 HTML 与结构化数据，方便直接抽取
- 正文在服务端渲染后的 HTML 里就保持可读，而不是依赖增强脚本之后才变完整

重点不是“钻算法空子”，而是尽量降低页面被解释的成本。

## 代码示例：按页面类型输出 schema

第一步不是“多加几个 meta 标签”，而是先避免语义错位。比如首页和 about 页如果也输出 `BlogPosting`，搜索引擎和 AI 系统就会先被错误信号干扰。

在 ClearMark 里，布局层会根据页面类型切换 schema：

```ts
const structuredDataByType = {
  website: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.title,
    headline: `${schemaTitle}`,
    description,
    url: canonicalHref,
    inLanguage: normalizedLanguage,
  },
  "blog-posting": {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: `${schemaTitle}`,
    description,
    ...(summary && { abstract: summary }),
    image: `${socialImageURL}`,
    mainEntityOfPage: canonicalHref,
    url: canonicalHref,
    inLanguage: normalizedLanguage,
    author: [authorData],
    ...(pubDatetime && { datePublished: pubDatetime.toISOString() }),
    ...(modDatetime && { dateModified: modDatetime.toISOString() }),
    ...(keywords.length > 0 && { keywords }),
  },
  person: {
    "@context": "https://schema.org",
    "@type": "Person",
    name: `${schemaTitle}`,
    description,
    url: profile || canonicalHref,
    image: `${socialImageURL}`,
  },
} as const;
```

这样做的意义很直接：

- 首页回答“这是什么站点”
- about 页面回答“这是谁”
- 文章页回答“这是一篇什么内容、谁写的、什么时候发布”

对 SEO 来说，这是更准确的页面语义；对 GEO 来说，这是更低的抽取成本。

## 代码示例：文章 frontmatter 直接承载可抽取信息

ClearMark 不把 GEO 友好建立在隐藏规则上，而是把关键字段直接放进 frontmatter，让内容与输出之间的关系清晰可见。

```yaml
---
title: 为什么 ClearMark 默认对 SEO 和 GEO 更友好
description: 解释 ClearMark 如何让内容更容易被搜索引擎抓取、理解、总结，并更容易被生成式答案系统引用。
summary: ClearMark 通过清晰的文章结构、完整一致的元数据、分层 schema 输出，以及静态 HTML 中可直接读取的重要内容，让 SEO 和 GEO 都更容易做好。
tags:
  - SEO
  - GEO
faq:
  - question: ClearMark 主要解决了 SEO 和 GEO 的什么问题？
    answer: 它主要解决“页面语义不明确”的问题。
---
```

这里几个字段的职责很明确：

- `description` 负责卡片和搜索摘要
- `summary` 负责文章正文前的可见摘要块，也进入 `BlogPosting.abstract`
- `tags` 进入关键词信号
- `faq` 同时生成正文问答区和 `FAQPage` 结构化数据

## 代码示例：把摘要和 FAQ 变成可见 HTML，而不只是隐形数据

很多站点会把结构化数据写得很全，但正文本身并没有把重点讲清楚。ClearMark 的处理方式是：重要信息既要给机器看，也要给人看。

文章页会在正文前输出摘要块：

```astro
{(summary || description) && (
  <section aria-labelledby="post-summary-title">
    <h2 id="post-summary-title">{t.post.summaryTitle}</h2>
    <p>{summary || description}</p>
  </section>
)}
```

如果有 FAQ，就同时输出可见问答和 `FAQPage`：

```ts
const faqStructuredData =
  faq.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map(item => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;
```

```astro
{faq.length > 0 && (
  <section aria-labelledby="post-faq-title">
    <h2 id="post-faq-title">{t.post.faqTitle}</h2>
    {faq.map(item => (
      <div>
        <h3>{item.question}</h3>
        <p>{item.answer}</p>
      </div>
    ))}
  </section>
)}
```

这部分对 GEO 很重要，因为生成式答案系统通常优先利用“已经分好块、表达直接、可独立抽取”的内容。

## 代码示例：在 meta 中公开 Markdown 原文地址

如果主题本身支持文章的 `.md` 原文访问，那最好不要只把入口藏在正文按钮里，也应该放进 `<head>` 里作为可发现信号。

ClearMark 已经支持为每篇文章生成原始 Markdown 地址：

```ts
export const getPostMarkdownPath = (post: BlogEntry, locale = post.data.lang) =>
  `${getPostPath(post, locale).replace(/\/$/, "")}.md`;
```

然后在布局层输出一个 alternate link：

```astro
const markdownHref = markdownURL ? new URL(markdownURL, Astro.url).href : null;
```

```astro
{markdownHref && (
  <link rel="alternate" type="text/markdown" href={markdownHref} />
)}
```

文章页把这个地址传给布局层：

```ts
const layoutProps = {
  // ...
  markdownURL: getPostMarkdownPath(post),
};
```

这样做的价值有三层：

- 对用户工具来说，可以更容易发现原始文档入口
- 对内容抓取工具来说，可以明确知道这篇文章存在 Markdown 版本
- 对 AI 工作流来说，拿到更干净的原始文本会比解析完整渲染页面更直接

这不是标准 SEO 排名技巧，但它很符合 ClearMark 的目标：让内容既能作为页面阅读，也能作为源文档被引用和处理。

## 一个更具体的对比

如果没有这些默认结构，一篇文章在 HTML 里可能只剩下标题和一大段正文。系统需要自己猜：

- 哪一句是摘要
- 哪些词代表主题
- 作者和日期在哪里
- 哪些内容适合直接回答问题

而在 ClearMark 里，这些信息会被明确拆开：

```html
<meta name="description" content="...">
<script type="application/ld+json">{...BlogPosting...}</script>
<section aria-labelledby="post-summary-title">...</section>
<article id="article">...</article>
<section aria-labelledby="post-faq-title">...</section>
```

这就是为什么它对 SEO 和 GEO 都更友好。它不是神奇地“提升排名”，而是让页面从一开始就更容易被正确理解。

## 为什么这对 SEO 有帮助

传统 SEO 更容易起效，前提是爬虫能快速回答这些问题：

1. 这是什么类型的页面？
2. 主题是什么？
3. 谁写的？
4. 什么时候发布，什么时候更新？
5. 哪个 URL 才是规范地址？

ClearMark 通过页面元数据、结构化数据和清晰可见的正文结构，把这些答案直接给出来。

## 为什么这对 GEO 有帮助

生成式答案系统需要的不只是“能抓到页面”，还需要“能顺利抽取出意义”。

所以 ClearMark 会特别强调：

- 文章开头附近有简短摘要
- 标题真正承担分段语义
- 段落尽量一段一个意思
- 需要时可以使用 FAQ 结构承载直接问答
- 语言和关键词信号与正文内容保持一致

这不能保证一定被引用，但能明显降低被总结和被引用的门槛。

## 一个实际可执行的写作规则

如果你想让主题默认能力真正发挥作用，写文章时至少保持这些约束：

- description 脱离上下文后也要能成立
- 当文章有明确中心观点时，补一段 summary
- 标题用来导航，而不是只做样式
- 标签足够具体，能解释主题范围
- 重要事实写在文本里，不要只放在图片里

ClearMark 真正想做的，不是替你生成“优化过的内容”，而是提供一套对人和 AI 都更容易理解的默认结构。
