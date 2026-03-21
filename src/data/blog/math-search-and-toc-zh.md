---
author: Astro Fusion
pubDatetime: 2026-03-17T10:15:00Z
title: 用一套轻量组合同时支持公式、搜索与目录
lang: zh
translationKey: math-search-and-toc
draft: false
tags:
  - 功能
  - 文档
description: AstroFusion 默认保留的阅读增强功能，以及它们为什么应该被组合在一起。
---

AstroFusion 的功能面不宽，但保留下来的默认能力彼此之间是互相配合的。

## 搜索

Pagefind 提供静态搜索，不需要再引入一个重量级客户端应用层。这样部署仍然简单，同时也让旧文章更容易被重新找到。

## 数学公式

Markdown 配合 `remark-math` 和 `rehype-katex` 已经足够支撑技术写作。你可以写行内公式 $E = mc^2$，也可以在长文里插入块级公式。

## 目录

只有当标题真正承担结构作用时，目录才有意义。在 AstroFusion 里：

- 移动端目录默认折叠
- 桌面端目录停靠在正文旁边

## 为什么这三者应该放在一起

只要站点承载技术内容，读者就会需要快速浏览、搜索和跳转。这三项能力直接服务于这种行为，而不会把主题推成一套文档框架。
