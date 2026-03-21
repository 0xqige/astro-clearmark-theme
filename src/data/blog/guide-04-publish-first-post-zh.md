---
author: ClearMark
pubDatetime: 2026-03-21T09:20:00Z
title: 发布第一篇文章
slug: guide-publish-first-post
lang: zh
translationKey: guide-publish-first-post
featured: true
draft: false
tags:
  - clearmark-guide
  - 写作
category: 指南
description: 从新建 Markdown 文件开始，完整走一遍 ClearMark 的首次发文流程，并详细解释 frontmatter 各字段的实际作用。
summary: 在 ClearMark 里发文并不复杂，真正决定文章质量的是 frontmatter 是否写得清楚。标题、摘要、标签、语言、翻译映射、草稿状态和 FAQ 都会直接影响展示、搜索和结构化输出。
faq:
  - question: 发布第一篇文章必须写哪些字段？
    answer: 至少要写 title、description、pubDatetime、lang、translationKey，其他字段按需要补充。
---

ClearMark 的文章内容都放在 `src/data/blog/`。你发布第一篇文章时，本质上就是往这里新增一个 `.md` 文件。

## 发文前先理解一件事

在这个主题里，frontmatter 不是可有可无的附属信息。  
它会直接参与:

- 文章列表展示
- 搜索摘要
- 标签聚合
- 结构化数据
- 语言切换
- OG 图和分享场景

所以“发文”其实不是只写正文，而是同时写一份清楚的内容元数据。

## 一个最小 frontmatter

可以从下面这个模板开始:

```yaml
---
author: 你的名字
pubDatetime: 2026-03-21T08:30:00Z
title: 你的第一篇文章
slug: your-first-post
lang: zh
translationKey: your-first-post
draft: false
tags:
  - clearmark-guide
description: 用一句完整的话概括文章内容。
summary: 再用一两句话解释这篇文章对读者有什么价值。
---
```

正文直接写在 frontmatter 后面即可。

## 每个常用字段分别是干什么的

### `title`

决定文章标题展示、卡片识别和浏览器标题。  
标题应该尽量具体，不要只写抽象句子。

### `description`

这是最值得认真写的字段之一。它会进入列表页和搜索场景，也常常影响分享预览的理解。  
更稳的写法是用一句完整的话说明文章解决什么问题。

### `summary`

如果你提供了 `summary`，文章详情页会把它显示在正文前作为摘要块。  
它适合写得比 `description` 稍微完整一点，直接告诉读者这篇文章的价值。

### `tags`

用于标签聚合与检索。  
它不是装饰字段，而是内容分类和重新发现能力的一部分。

### `lang`

当前仓库内容集合明确要求文章写 `lang`，可选值是 `zh` 或 `en`。  
如果你在做中文文章，就填 `zh`。

### `translationKey`

这是双语文章最关键的映射字段。  
如果未来要给这篇文章补英文版，那么中英文文章必须共享同一个 `translationKey`。

### `draft`

控制文章是否对外可见。  
当你还在写、还没准备发布、或者只是想先把草稿放进仓库时，就把它设成 `true`。

### `featured`

控制这篇文章是否有机会作为站点重点内容出现。  
它不应该滥用，只有那些最能代表站点定位或最值得优先阅读的文章，才适合设为 `true`。

### `pubDatetime`

发布时间决定排序，也会影响“上一篇 / 下一篇”以及列表页顺序。  
在 ClearMark 里，这个字段不是装饰，而是直接参与内容编排。

### `modDatetime`

如果文章后来做了明显更新，可以补这个字段。  
主题会优先按 `modDatetime` 或 `pubDatetime` 排序，所以它也会影响文章的新旧顺序。

### `faq`

如果文章天生会回答几个高频问题，可以直接写成 `faq`。  
这样文章页既会展示 FAQ 区块，也更利于结构化输出。

## 哪些字段最值得花时间打磨

如果你时间有限，至少认真写好这几项:

- `title`
- `description`
- `summary`
- `tags`
- `translationKey`

这些字段都不是“填了就行”，而是会影响用户是否愿意点开，以及系统是否容易理解内容主题。

## `draft` 和发布时间

如果文章还不想公开，把 `draft` 设为 `true`。  
如果你想按时间发布，则把 `pubDatetime` 写成未来时间，主题会根据发布时间控制是否展示。

这两种方式都能帮助你在仓库里提前准备文章，而不必立刻对外可见。

## 一个更完整的教程文章示例

如果你写的是一篇系列教程，frontmatter 可以更接近下面这种写法:

```yaml
---
author: ClearMark
pubDatetime: 2026-03-21T09:20:00Z
title: 发布第一篇文章
slug: sample-guide-publish-first-post
lang: zh
translationKey: sample-guide-publish-first-post
featured: true
draft: false
tags:
  - clearmark-guide
  - 写作
category: 指南
description: 从新建 Markdown 文件开始，完整走一遍 ClearMark 的首次发文流程。
summary: 这篇文章会解释 frontmatter 各字段的作用，以及第一次发布前该检查哪些地方。
faq:
  - question: 必须填写哪些字段？
    answer: 至少要填写 title、description、pubDatetime、lang 和 translationKey。
---
```

这种写法已经足够支撑一篇正式教程的展示、摘要、标签聚合和 FAQ 输出。

## 第一篇文章写什么最合适

最适合的开篇通常不是“Hello World”，而是下面三种之一:

- 介绍这个站点打算写什么
- 给读者一篇最常用的入门指南
- 记录一件真实的产品或工程更新

这样首页从第一天开始就有内容方向，而不是只有一个形式化占位文。

## 发布前先做一轮自查

写完后别急着合并，先确认:

1. 标题是否足够具体
2. `description` 脱离上下文后是否仍然成立
3. `summary` 是否值得放在正文前
4. `tags` 是否真的能帮助搜索和归档
5. `translationKey` 是否考虑了未来双语扩展
6. `draft` / `featured` 是否设置正确

这一步会显著减少后续返工。

## 发布前检查一次详情页

文章写完后，至少看一遍详情页是否正常:

- 摘要块是否自然
- 标题层级是否能生成目录
- 标签是否合理
- 日期是否正确
- 代码块或图片是否显示正常

如果这些都顺畅，你的第一篇文章就已经足够像一篇正式内容了。

## 最后一个建议

第一次发文时，不要只盯着正文写没写完。  
在 ClearMark 里，一篇文章是否“成型”，往往同样取决于 frontmatter 是否写得认真。
