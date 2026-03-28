# ClearMark

[![English](https://img.shields.io/badge/lang-English-blue.svg)](./README.md) [![中文](https://img.shields.io/badge/lang-中文-red.svg)](./README_CN.md)

一套为 **AI 与人类共同阅读** 优化、结构清晰的 Astro 博客主题。

ClearMark 不追求花哨的视觉效果，而是让发布的内容在搜索引擎、AI 摘要、RSS 阅读器和人类读者之间都保持 **易读、易解析、易引用**。

![ClearMark 预览](./public/clearmark-og.jpg)

## 核心特性

**内容体验**
- 阅读时间 & 字数统计
- 自动摘要生成
- 响应式目录导航（长文自动生成）
- KaTeX 数学公式渲染
- 代码高亮 + diff / 行高亮标注

**搜索与发现**
- [Pagefind](https://pagefind.app/) 静态全文搜索
- RSS 订阅
- Sitemap 自动生成
- 标签 & 归档页面

**SEO & AI 可读性**
- 自动生成 OG 社交分享图
- 语义化 HTML 结构
- 构建时生成 `llms.txt` / `llms-full.txt`（面向 AI 爬虫的结构化内容）
- 稳定的 frontmatter 元数据模型

**多语言**
- 内置中文 / English 双语支持
- 基于目录的 i18n 路由

**开发体验**
- Astro 5 + Tailwind CSS 4
- 亮色 / 暗色模式自动切换
- 响应式布局，移动端友好
- TypeScript 全覆盖
- ESLint + Prettier 代码规范
- GitHub Actions CI 开箱即用

## 快速开始

```bash
git clone https://github.com/0xqige/astro-clearmark-theme.git
cd astro-clearmark-theme
pnpm install
pnpm run dev
```

开发服务器地址：`http://localhost:4321`

## 项目结构

```
clearmark/
├── public/
│   ├── clearmark-og.jpg
│   ├── favicon.svg
│   └── pagefind/
├── src/
│   ├── assets/          # 图标、图片等静态资源
│   ├── components/      # Astro / React 组件
│   ├── data/blog/       # 博客文章（Markdown）
│   ├── i18n/            # 多语言配置
│   ├── layouts/         # 页面布局
│   ├── pages/           # 路由页面
│   ├── plugins/         # remark / rehype 插件
│   ├── styles/          # 全局样式
│   ├── utils/           # 工具函数
│   ├── config.ts        # 站点元数据配置
│   ├── constants.ts     # 社交链接 & 分享配置
│   └── content.config.ts
└── astro.config.ts
```

## 内容模型

文章放在 `src/data/blog/`，支持以下 frontmatter：

```yaml
---
title: 文章标题
description: 摘要，用于卡片和 SEO
pubDatetime: 2026-03-20T09:00:00Z
modDatetime: 2026-03-20T10:00:00Z  # 可选
featured: false                     # 可选，首页置顶
draft: false                        # 可选，草稿模式
tags: [astro, blog]                 # 可选
category: Guides                    # 可选
image: ./cover.png                  # 可选，文章封面
ogImage: ./social.png               # 可选，社交分享图
---
```

构建时自动派生：`minutes`（阅读时间）、`words`（字数）、`excerpt`（摘要）。

## 自定义顺序

1. **`src/config.ts`** — 站点名称、描述、作者等元数据
2. **`src/constants.ts`** — 社交链接和分享渠道
3. **`src/styles/global.css`** — 颜色、字体等视觉风格
4. **`src/data/blog/`** — 替换为你自己的文章

## 构建命令

| 命令 | 说明 |
|------|------|
| `pnpm run dev` | 启动开发服务器 |
| `pnpm run build` | 生产构建（含类型检查 + Pagefind 索引 + llms.txt） |
| `pnpm run preview` | 预览构建产物 |
| `pnpm run lint` | ESLint 检查 |
| `pnpm run format:check` | Prettier 格式检查 |
| `pnpm run format` | 自动格式化 |

## 技术栈

- [Astro](https://astro.build/) 5 — 静态站点框架
- [Tailwind CSS](https://tailwindcss.com/) 4 — 原子化 CSS
- [Pagefind](https://pagefind.app/) — 静态全文搜索
- [KaTeX](https://katex.org/) — 数学公式渲染
- [Satori](https://github.com/vercel/satori) — OG 图片生成
- [Sharp](https://sharp.pixelplumbing.com/) — 图片处理

## 致谢

ClearMark 基于 [AstroPaper](https://github.com/satnaing/astro-paper)（by Sat Naing，MIT License）演化而来。详见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

## License

MIT
