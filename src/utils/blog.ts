import type { CollectionEntry } from "astro:content";
import type { Locale } from "@/i18n/config";
import type { LocaleLinks } from "./locale";
import getSortedPosts from "./getSortedPosts";
import { localizePath } from "./locale";

export type BlogEntry = CollectionEntry<"blog">;

const getParentDirectory = (filePath: string | undefined) =>
  filePath?.split("/").slice(0, -1).join("/") ?? "";

export const getPostSlug = (post: BlogEntry) =>
  (post.data.slug ?? post.id.split("/").at(-1) ?? post.id).replace(/([.-](zh|en))$/, "");

export const getPostPath = (post: BlogEntry, locale = post.data.lang) =>
  localizePath(`/posts/${getPostSlug(post)}`, locale);

export const getPostMarkdownPath = (post: BlogEntry, locale = post.data.lang) =>
  `${getPostPath(post, locale).replace(/\/$/, "")}.md`;

export const isSameTranslationGroup = (a: BlogEntry, b: BlogEntry) =>
  a.data.translationKey === b.data.translationKey &&
  getParentDirectory(a.filePath) === getParentDirectory(b.filePath);

export const getPostTranslations = (posts: BlogEntry[], currentPost: BlogEntry) =>
  getSortedPosts(
    posts.filter(
      post => post.id !== currentPost.id && isSameTranslationGroup(post, currentPost)
    )
  );

export const getPostLocaleLinks = (
  posts: BlogEntry[],
  currentPost: BlogEntry
): LocaleLinks => {
  const translations = [currentPost, ...getPostTranslations(posts, currentPost)];
  return Object.fromEntries(
    translations.map(post => [post.data.lang, getPostPath(post)])
  ) as LocaleLinks;
};

export const filterPostsByLocale = (posts: BlogEntry[], locale: Locale) =>
  getSortedPosts(posts.filter(post => post.data.lang === locale));
