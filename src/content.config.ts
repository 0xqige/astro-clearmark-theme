import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { SITE } from "@/config";

export const BLOG_PATH = "src/data/blog";

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(SITE.author),
      authorUrl: z.string().url().optional(),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      slug: z.string().optional(),
      lang: z.enum(["zh", "en"]),
      translationKey: z.string(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      image: image().or(z.string()).optional(),
      category: z.string().optional().nullable(),
      description: z.string(),
      summary: z.string().optional(),
      canonicalURL: z.string().optional(),
      faq: z
        .array(
          z.object({
            question: z.string(),
            answer: z.string(),
          })
        )
        .optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),
      minutes: z.number().optional(),
      words: z.number().optional(),
      excerpt: z.string().optional(),
    }),
});

export const collections = { blog };
