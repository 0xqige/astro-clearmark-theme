---
author: ClearMark
pubDatetime: 2026-03-21T09:30:00Z
title: 替换站点信息
slug: guide-replace-site-info
lang: zh
translationKey: guide-replace-site-info
draft: false
tags:
  - clearmark-guide
  - 配置
category: 指南
description: 把默认主题改成你自己的站点，详细替换站点元信息、作者资料、社交链接和全局风格。
summary: 第一次定制 ClearMark 时，最值得认真处理的是配置层。只要把 src/config.ts、src/constants.ts 和全局配色改对，站点的标题、作者、RSS、OG 图、结构化数据和整体气质都会立刻切换成你自己的。
---

很多人上来先改首页布局，其实那往往不是最高回报的第一步。ClearMark 最值得先换掉的是“身份信息”。只要配置层还是默认值，这个站点看起来再好看，也仍然像一个示例项目。

## 为什么这一篇要先认真做

站点信息不只是显示在 About 页或页脚里，它还会进入很多你平时不一定第一眼看到的地方:

- 浏览器标题
- 页面描述
- Open Graph 分享信息
- RSS 输出
- 结构化数据
- 作者信息
- 默认时区和语言

也就是说，`src/config.ts` 里的几行配置，其实会影响几乎整个站点的“身份声明”。

## 先改 `src/config.ts`

这个文件控制了站点最核心的全局配置。当前仓库中的字段如下:

- `website`
- `author`
- `profile`
- `title`
- `desc`
- `ogImage`
- `lightAndDarkMode`
- `postPerIndex`
- `postPerPage`
- `scheduledPostMargin`
- `showArchives`
- `showBackButton`
- `editPost`
- `dynamicOgImage`
- `dir`
- `lang`
- `timezone`

如果这里还保留默认值，后面的 SEO、OG 图、RSS、结构化数据都会继续带着示例站点信息。

## 这些字段分别影响什么

### 与站点身份直接相关

- `website`
  站点完整网址，影响 canonical、RSS、OG 等绝对地址生成。这里必须填真实线上域名，而不是本地地址。
- `author`
  默认作者名。文章 frontmatter 没有单独写作者时，会回退到这里。
- `profile`
  作者主页地址。结构化数据中的作者链接会用到它，通常指向你的 about 页面。
- `title`
  站点标题，会进入浏览器标题、首页文案、站点级 OG 图等多个位置。
- `desc`
  站点描述，会进入首页、meta description 以及部分结构化数据。
- `ogImage`
  站点级默认分享图路径，通常放在 `public/` 下。

### 与站点行为相关

- `lightAndDarkMode`
  是否启用明暗主题切换。如果你只想保留单主题，可以从这里关掉。
- `postPerIndex`
  首页每次展示多少篇文章。
- `postPerPage`
  `/posts/` 列表页每页展示多少篇文章。
- `scheduledPostMargin`
  定时发布的容差，单位是毫秒。默认值是 15 分钟，用来避免时区或构建时间造成的误差。
- `showArchives`
  是否显示归档页入口。
- `showBackButton`
  文章详情页是否显示“返回上一页”按钮。
- `editPost`
  是否展示“编辑页面”入口。只有你真的准备好了仓库地址和公开编辑链路时再打开。
- `dynamicOgImage`
  没有单独 `ogImage` 的文章是否自动生成文章 OG 图。

### 与语言和排版相关

- `dir`
  文本方向，默认 `ltr`。如果你的内容是阿拉伯语或希伯来语一类的从右到左语言，这里才需要改。
- `lang`
  HTML 默认语言。当前主题默认中文站点用 `zh`。
- `timezone`
  全局默认时区。文章没有单独声明时，会用这里。

## 一份更像真实项目的示例

如果你要把这个主题改成自己的内容站，可以从下面这样的配置开始:

```ts
export const SITE = {
  website: "https://notes.example.com/",
  author: "Qige",
  profile: "https://notes.example.com/about/",
  desc: "一个记录产品、工程与内容工作的双语笔记站点。",
  title: "Qige Notes",
  ogImage: "site-og.jpg",
  lightAndDarkMode: true,
  postPerIndex: 6,
  postPerPage: 8,
  scheduledPostMargin: 15 * 60 * 1000,
  showArchives: true,
  showBackButton: false,
  editPost: {
    enabled: false,
    text: "Edit page",
    url: "",
  },
  dynamicOgImage: true,
  dir: "ltr",
  lang: "zh",
  timezone: "Asia/Shanghai",
} as const;
```

先不要急着追求“完美配置”。第一轮最重要的是把身份信息换对。

## 哪几个字段最容易被忽略

很多第一次改主题的人会漏掉下面几项:

- `website`
  如果它还是示例域名，你生成出来的 canonical 和 RSS 都会不对。
- `profile`
  如果你做了 about 页面却没改它，作者链接就还是默认地址。
- `ogImage`
  如果你没替换默认图，分享出去时仍然会显示主题示例图。
- `timezone`
  如果你的发布时间面向中文读者，却还保留别的时区，日期显示会让人困惑。
- `editPost`
  如果没配置完整却提前开启，会出现一个无效编辑入口。

## 再看 `src/constants.ts`

这里主要有两类东西:

- 站点自己的社交链接 `SOCIALS`
- 文章页分享链接 `SHARE_LINKS`

默认仓库里 `SOCIALS` 还是空数组，所以如果你希望页脚或其他位置出现自己的站点社交入口，需要在这里补上。

## `SOCIALS` 应该怎么填

如果你希望站点展示自己的 GitHub、X、LinkedIn 或邮箱入口，就在这里补对象。思路很简单: 名称、链接、图标三件套。

你不需要一次把所有平台都补齐。对个人站来说，最常见的最小组合其实只有:

- GitHub
- X 或即刻这类个人输出平台
- 邮箱

如果这些链接还没准备好，宁可先不显示，也不要挂无效入口。

## `SHARE_LINKS` 通常不用先改

`SHARE_LINKS` 是文章页“分享到”按钮的目标地址，它们默认已经能工作。  
除非你明确知道自己要裁掉某些平台，否则第一轮不一定要动它。

更值得优先处理的是站点自己的 `SOCIALS`，因为那更能代表“你是谁”。

## 样式的第一轮修改别太重

ClearMark 的配色主要集中在 `src/styles/global.css`。如果你只是想先换掉默认主题气质，通常改下面这些就够了:

- 背景色
- 前景色
- 边框色
- 强调色
- 面板层次

先改颜色和表面层次，再决定要不要动组件样式。这样风险更低。

## `src/styles/global.css` 里最关键的是哪些变量

这个主题的视觉基底主要由一组 CSS 变量控制。最重要的是:

- `--background`
- `--foreground`
- `--accent`
- `--accent-strong`
- `--border`
- `--surface`
- `--surface-strong`
- `--shadow`

你完全可以先只改亮色主题和暗色主题各自的这几组值。只要这些变量换掉，整个站点的气质就会明显变化。

例如:

```css
:root,
html[data-theme="light"] {
  --background: #f7f4ec;
  --foreground: #1f1d1a;
  --accent: #0f766e;
  --accent-strong: #0b5f58;
  --border: #1f1d1a;
  --surface: #fffdf7;
  --surface-strong: #efe7d3;
  --shadow: #1f1d1a;
}
```

这类修改的风险很低，因为你没有碰布局结构，只是在重定义全局视觉变量。

## 替换默认图片也别忘了

`ogImage` 指向的默认分享图放在 `public/` 下。  
如果你要做自己的站点，至少应该替换:

- 默认站点 OG 图
- favicon
- About 页中使用的封面图

否则用户即使看到你的文章，也仍然会反复遇到主题原始素材。

## 示例文章也属于“站点信息”

很多人会把内容替换放到最后，其实示例文章本身就是品牌感的一部分。只要首页还挂着不属于你的文章，访客就很难真正理解这个站点是谁的。

建议最少先准备三篇:

- 一篇介绍站点定位
- 一篇长期有效的指南
- 一篇更新日志或动态文章

这样首页层次会立刻清晰很多。

## 推荐你按这个顺序完成第一轮替换

1. 改 `src/config.ts` 里的域名、标题、作者、描述、时区
2. 替换 `public/` 里的默认站点图片
3. 在 `src/constants.ts` 补自己的 `SOCIALS`
4. 在 `src/styles/global.css` 改亮暗主题变量
5. 替换 `src/data/blog/` 里的示例文章
6. 最后再决定是否要动布局和组件

## 一份简单的自查清单

改完之后，你可以快速检查这些地方:

- 首页标题是不是已经变成你的站点名
- About 页内容是不是已经不再提到 ClearMark 默认描述
- 浏览器标签页标题是不是正确
- 文章页作者是不是你的名字
- 分享出去的链接预览图是不是自己的图
- RSS 和 Sitemap 是否仍能正常构建

如果这些都对了，说明你已经不是在“使用一个示例主题”，而是在“运行一个自己的站点”。

## 最后一个建议

第一轮配置改动的目标不是做出最有设计感的首页，而是先让站点所有对外信号统一。  
只要身份信息统一，后面的布局优化、内容扩展和风格升级都会更从容。
