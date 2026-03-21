import { readFile } from "node:fs/promises";
import { getCollection } from "astro:content";
import { getPostPath } from "@/utils/blog";

export async function getStaticPaths() {
  const posts = await getCollection("blog", ({ data }) => !data.draft && data.lang === "en");

  return posts.map(post => ({
    params: { slug: getPostPath(post).replace(/^\/en\/posts\//, "") },
    props: { filePath: post.filePath },
  }));
}

export async function GET({ props }: { props: { filePath?: string } }) {
  const markdown =
    props.filePath
      ? await readFile(new URL(`../../../../${props.filePath}`, import.meta.url), "utf-8")
      : "";

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
