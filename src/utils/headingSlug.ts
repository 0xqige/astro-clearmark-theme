import type { MarkdownHeading } from "astro";
import crypto from "crypto";

const hashHeading = (text: string) => {
  const normalized = text.normalize("NFKC").trim();
  if (!normalized) {
    return "section";
  }

  return crypto.createHash("md5").update(normalized).digest("hex").slice(0, 6);
};

export class HeadingSlugger {
  private readonly counts = new Map<string, number>();

  slug(text: string): string {
    const baseSlug = hashHeading(text);
    const nextCount = (this.counts.get(baseSlug) ?? 0) + 1;
    this.counts.set(baseSlug, nextCount);
    return nextCount === 1 ? baseSlug : `${baseSlug}-${nextCount}`;
  }
}

export const getHeadingSlugs = (headings: MarkdownHeading[]) => {
  const slugger = new HeadingSlugger();

  return headings.map(heading => ({
    ...heading,
    slug: slugger.slug(heading.text),
  }));
};
