---
author: ClearMark
pubDatetime: 2026-03-20T09:00:00Z
title: 欢迎来到 ClearMark
lang: zh
translationKey: welcome-to-clearmark
featured: true
draft: false
tags:
  - starter
  - 介绍
description: 快速了解 ClearMark 默认提供的阅读增强能力，以及它为何适合 AI 与人类共同阅读。
summary: ClearMark 是一个紧凑的 Astro 博客 starter，优先保证内容结构清晰、页面轻量，并让文章同时更适合人类阅读和 AI 理解。
faq:
  - question: ClearMark 最优先优化的是什么？
    answer: ClearMark 优先优化内容结构、页面轻量性和阅读体验，而不是先堆叠复杂的装饰性界面能力。
  - question: ClearMark 只适合技术博客吗？
    answer: 不是。它同样适合个人博客、工程笔记、更新日志和偏文档型内容站点，只要内容需要清晰结构，它就能发挥作用。
---

ClearMark 是一个面向团队和个人的紧凑博客 starter。它想做的是提供一个安静的发布表面，同时保留对 AI 与人类都真正有价值的阅读工具与清晰结构。

## 默认包含什么

开箱即用的能力包括：

- 基于 Pagefind 的静态搜索
- 阅读时长与字数统计
- 自动摘要
- 基于 KaTeX 的公式渲染
- 响应式目录
- RSS、站点地图与 OG 图支持

## 为什么它看起来很小

这个 starter 刻意避免引入庞大的组件系统。目标是让你花一个下午读源码之后，就能放心继续改。

## 最先应该替换什么

如果你准备用它做真实站点，建议优先替换这些内容：

1. `src/config.ts` 里的站点信息
2. `src/constants.ts` 里的社交链接
3. `src/data/blog` 里的示例文章
4. `src/styles/global.css` 里的颜色与表面层次

## 建议的下一步

先准备一篇 featured 文章、一篇长期有效的指南，以及一篇 changelog 风格的更新。这样首页会从第一天开始就有层次。
