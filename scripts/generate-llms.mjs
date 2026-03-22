import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const blogDir = path.join(root, "src/data/blog");
const publicDir = path.join(root, "public");
const configPath = path.join(root, "src/config.ts");

const LANG_SUFFIX_RE = /([.-](zh|en))$/;

const readText = filePath => fs.readFileSync(filePath, "utf8");

const normalizeSiteUrl = url => (url.endsWith("/") ? url.slice(0, -1) : url);

const parseSiteMeta = () => {
  const raw = readText(configPath);
  const website = raw.match(/website:\s*"([^"]+)"/)?.[1] ?? "https://example.com";
  const title = raw.match(/title:\s*"([^"]+)"/)?.[1] ?? "Site";
  const desc = raw.match(/desc:\s*"([^"]+)"/)?.[1] ?? "";
  return {
    website: normalizeSiteUrl(website),
    title,
    desc,
  };
};

const parseMarkdownFile = raw => {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return null;
  }

  const [, frontmatter, body] = match;

  const getScalar = key => {
    const found = frontmatter.match(new RegExp(`^${key}:\\s*(.+)$`, "m"));
    if (!found) return "";
    return found[1].trim().replace(/^"|"$/g, "").replace(/^'|'$/g, "");
  };

  const cleanBody = body
    .replace(/\r\n/g, "\n")
    .replace(/!\[(.*?)\]\((.*?)\)/g, "")
    .replace(/\[(.*?)\]\((.*?)\)/g, "$1")
    .trim();

  return {
    title: getScalar("title"),
    description: getScalar("description"),
    summary: getScalar("summary"),
    slug: getScalar("slug"),
    lang: getScalar("lang") || "zh",
    draft: getScalar("draft") === "true",
    pubDatetime: getScalar("pubDatetime"),
    body: cleanBody,
  };
};

const normalizeSlug = (slug, fallbackFileName) => {
  const base = slug || fallbackFileName.replace(/\.md$/, "");
  return base.replace(LANG_SUFFIX_RE, "");
};

const toPlainLine = text =>
  text
    .replace(/[#*_~`>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const getExcerpt = body => {
  const paragraph =
    body
      .split(/\n\n+/)
      .map(toPlainLine)
      .find(Boolean) ?? "";
  return paragraph.slice(0, 240);
};

const toPostUrls = (siteUrl, lang, slug) => {
  const pagePath = lang === "en" ? `/en/posts/${slug}/` : `/posts/${slug}/`;
  const pageUrl = `${siteUrl}${pagePath}`;
  const markdownUrl = `${siteUrl}${pagePath.replace(/\/$/, "")}.md`;
  return {
    pagePath,
    pageUrl,
    markdownUrl,
  };
};

const loadPosts = siteUrl => {
  const files = fs
    .readdirSync(blogDir)
    .filter(file => file.endsWith(".md"))
    .sort((a, b) => a.localeCompare(b));

  return files
    .map(file => {
      const parsed = parseMarkdownFile(readText(path.join(blogDir, file)));
      if (!parsed || parsed.draft) return null;

      const slug = normalizeSlug(parsed.slug, file);
      const { pagePath, pageUrl, markdownUrl } = toPostUrls(siteUrl, parsed.lang, slug);

      return {
        file,
        slug,
        ...parsed,
        pagePath,
        pageUrl,
        markdownUrl,
        excerpt: getExcerpt(parsed.body),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.pageUrl.localeCompare(b.pageUrl));
};

const buildLlmsTxt = ({ siteTitle, siteUrl, siteDesc, posts, generatedAt }) => {
  const zhPosts = posts.filter(post => post.lang === "zh");
  const enPosts = posts.filter(post => post.lang === "en");

  const lines = [];
  lines.push(`# ${siteTitle} / llms.txt`);
  lines.push("");
  lines.push(`> Last updated: ${generatedAt}`);
  lines.push("> Primary language: zh (default), with full en mirror routes.");
  lines.push("> Purpose: provide AI systems a clean content map and preferred entry points.");
  lines.push("");
  lines.push("## Site Overview");
  lines.push("");
  lines.push(`- Name: ${siteTitle}`);
  lines.push(`- URL: ${siteUrl}/`);
  lines.push(`- Description: ${siteDesc}`);
  lines.push("- Stack: Astro 5 + Markdown content collection + Pagefind static search");
  lines.push("");
  lines.push("## Priority Endpoints");
  lines.push("");

  ["/", "/about/", "/search/", "/tags/", "/archives/", "/rss.xml", "/sitemap-index.xml", "/robots.txt"].forEach(
    p => lines.push(`- ${siteUrl}${p}`)
  );

  lines.push("");
  lines.push("## English Mirror Endpoints");
  lines.push("");
  ["/en/", "/en/about/", "/en/search/", "/en/tags/", "/en/archives/", "/en/rss.xml"].forEach(
    p => lines.push(`- ${siteUrl}${p}`)
  );

  lines.push("");
  lines.push("## Content Index (ZH)");
  lines.push("");
  zhPosts.forEach(post => {
    lines.push(`- [${post.title}](${post.pageUrl})`);
    lines.push(`  - markdown: ${post.markdownUrl}`);
    lines.push(`  - description: ${post.description || post.summary || post.excerpt}`);
  });

  lines.push("");
  lines.push("## Content Index (EN)");
  lines.push("");
  enPosts.forEach(post => {
    lines.push(`- [${post.title}](${post.pageUrl})`);
    lines.push(`  - markdown: ${post.markdownUrl}`);
    lines.push(`  - description: ${post.description || post.summary || post.excerpt}`);
  });

  lines.push("");
  lines.push("## Crawling Hints For LLM Agents");
  lines.push("");
  lines.push("- Prefer markdown URLs for direct content ingestion when available.");
  lines.push("- Prefer /search/ and /en/search/ only as query interfaces, not canonical source text.");
  lines.push("- Preserve heading hierarchy and FAQ blocks when summarizing.");
  lines.push("- If bilingual pages exist for the same topic, use default locale (zh) first unless user asks for English.");

  return `${lines.join("\n")}\n`;
};

const buildLlmsFullTxt = ({ siteTitle, siteUrl, siteDesc, posts, generatedAt }) => {
  const lines = [];
  lines.push(`# ${siteTitle} / llms-full.txt`);
  lines.push("");
  lines.push(`> Last updated: ${generatedAt}`);
  lines.push("> Aggregated long-form context for LLM ingestion.");
  lines.push("");
  lines.push("## Site Summary");
  lines.push("");
  lines.push(siteDesc);
  lines.push("");
  lines.push("## Global Entry Points");
  lines.push("");

  [
    ["Home (ZH)", "/"],
    ["Home (EN)", "/en/"],
    ["About (ZH)", "/about/"],
    ["About (EN)", "/en/about/"],
    ["Search (ZH)", "/search/"],
    ["Search (EN)", "/en/search/"],
    ["Tags (ZH)", "/tags/"],
    ["Tags (EN)", "/en/tags/"],
    ["Archives (ZH)", "/archives/"],
    ["Archives (EN)", "/en/archives/"],
    ["RSS (ZH)", "/rss.xml"],
    ["RSS (EN)", "/en/rss.xml"],
    ["Sitemap", "/sitemap-index.xml"],
  ].forEach(([label, p]) => lines.push(`- ${label}: ${siteUrl}${p}`));

  lines.push("");
  lines.push("## Full Content Bundle");
  lines.push("");

  posts.forEach(post => {
    lines.push(`### ${post.title}`);
    lines.push(`- URL: ${post.pageUrl}`);
    lines.push(`- Markdown URL: ${post.markdownUrl}`);
    lines.push(`- Locale: ${post.lang}`);
    lines.push(`- Published: ${post.pubDatetime || "N/A"}`);
    lines.push(`- Description: ${post.description || "N/A"}`);
    lines.push(`- Summary: ${post.summary || post.excerpt || "N/A"}`);
    lines.push("");
    lines.push(post.body || "N/A");
    lines.push("");
  });

  lines.push("## Notes");
  lines.push("");
  lines.push("- This file is optimized for one-shot context loading by coding assistants and retrieval systems.");
  lines.push("- For latest routing and metadata truth, prioritize source files under src/pages/, src/data/blog/, and src/config.ts.");

  return `${lines.join("\n")}\n`;
};

const ensurePublicDir = () => {
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
};

const main = () => {
  const siteMeta = parseSiteMeta();
  const posts = loadPosts(siteMeta.website);
  const generatedAt = new Date().toISOString();

  ensurePublicDir();

  const llms = buildLlmsTxt({
    siteTitle: siteMeta.title,
    siteUrl: siteMeta.website,
    siteDesc: siteMeta.desc,
    posts,
    generatedAt,
  });

  const llmsFull = buildLlmsFullTxt({
    siteTitle: siteMeta.title,
    siteUrl: siteMeta.website,
    siteDesc: siteMeta.desc,
    posts,
    generatedAt,
  });

  fs.writeFileSync(path.join(publicDir, "llms.txt"), llms, "utf8");
  fs.writeFileSync(path.join(publicDir, "llms-full.txt"), llmsFull, "utf8");

  const zhCount = posts.filter(post => post.lang === "zh").length;
  const enCount = posts.filter(post => post.lang === "en").length;
  console.log(`Generated llms files: ${posts.length} posts (zh: ${zhCount}, en: ${enCount})`);
};

main();
