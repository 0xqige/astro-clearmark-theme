import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { getUi } from "@/i18n/ui";
import { filterPostsByLocale, getPostPath } from "@/utils/blog";
import { SITE } from "@/config";

export async function GET() {
  const locale = "en";
  const t = getUi(locale);
  const posts = await getCollection("blog");
  const sortedPosts = filterPostsByLocale(posts, locale);
  return rss({
    title: `${SITE.title} (${locale.toUpperCase()})`,
    description: t.site.description,
    site: SITE.website,
    items: sortedPosts.map(post => ({
      link: getPostPath(post),
      title: post.data.title,
      description: post.data.description,
      pubDate: new Date(post.data.modDatetime ?? post.data.pubDatetime),
    })),
  });
}
