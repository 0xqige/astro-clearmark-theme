---
author: Astro Fusion
pubDatetime: 2026-03-16T08:45:00Z
title: 在不破坏简洁感的前提下定制 AstroFusion
lang: zh
translationKey: customizing-the-starter
draft: false
tags:
  - 定制
  - starter
description: 先改哪些地方最安全，哪些结构最好等内容稳定后再动。
---

很多团队在 starter 还没被真正使用前，就过早开始大改。对 AstroFusion 来说，更稳妥的顺序是先改外层，再改内容模型。

## 优先修改的部分

先从这些地方下手：

- 品牌文案
- 颜色系统
- 社交链接
- featured 文章的选择

这些改动足够让站点有自己的味道，同时不会影响路由或内容行为。

## 建议后置的改动

在内容形态稳定之前，先别急着动这些地方：

- 替换 collection schema
- 重做所有归档视图
- 接评论系统
- 调整永久链接规则

## 一个简单判断标准

如果一项改动会影响每个页面，就先问自己：它是否真的提升了阅读或发布体验？如果不是，就别让它进入第一轮迭代。
