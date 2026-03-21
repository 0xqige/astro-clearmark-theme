---
author: Astro Fusion
pubDatetime: 2026-03-19T15:30:00Z
title: AstroFusion 的实用内容工作流
lang: zh
translationKey: content-workflow
featured: true
draft: false
tags:
  - 文档
  - 工作流
description: 一套足够简单的发布流程，帮助你在 AstroFusion 里组织文章、笔记和参考内容。
---

AstroFusion 最适合搭配一套和主题一样克制的内容工作流。

## 有用的内容分层

对小团队来说，三类内容通常已经够用：

- notes，用来发布短更新
- guides，用来承载长期有效的参考内容
- releases，用来对外呈现产品变化

## Frontmatter 要克制

优先保留那些真正影响发现与维护的字段：

- `title`
- `description`
- `pubDatetime`
- `tags`
- `featured`
- `draft`

只有当读者真的需要知道更新时间时，再添加 `modDatetime`。

## 写作时要想到首页

Featured 区块应该解释这个站点是什么，Latest 区块应该体现站点是否持续更新。如果每篇文章都被当作同等重要，首页会很快失去层次。

## 发布前的默认检查

发布前至少确认：

1. description 脱离上下文后依然自然
2. 标题层级能形成有意义的目录
3. 代码块前后给出了足够的上下文
4. 标签足够具体，能帮助搜索和归档
