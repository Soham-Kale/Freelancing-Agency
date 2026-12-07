import type { CategoryId, Post } from "@/lib/blog/types";
import { getCategory } from "@/lib/blog/categories";
import { formatDate, isPreview, readingTime } from "@/lib/blog/posts";

/** The serialisable slice of a post that cards and the client-side search need. */
export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  category: CategoryId;
  categoryName: string;
  accent: string;
  tags: string[];
  date: string;
  dateLabel: string;
  minutes: number;
  image: string;
  alt: string;
  preview: boolean;
};

export function toSummary(p: Post): PostSummary {
  const c = getCategory(p.category);
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    categoryName: c.name,
    accent: c.accent,
    tags: p.tags,
    date: p.publishedAt,
    dateLabel: formatDate(p.publishedAt),
    minutes: readingTime(p),
    image: p.cover.image,
    alt: p.cover.alt,
    preview: isPreview(p),
  };
}
