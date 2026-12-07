import type { Block, CategoryId, Post } from "@/lib/blog/types";
import { websiteDevelopmentCostIndia } from "@/content/blog/website-development-cost-india";
import { freelancerVsAgency } from "@/content/blog/freelancer-vs-agency";
import { localSeoIndianBusinesses } from "@/content/blog/local-seo-indian-businesses";
import { videoEditingStylesBusinessMarketing } from "@/content/blog/video-editing-styles-business-marketing";

/** Every article, in any order. Add new posts here after creating content/blog/<slug>.ts. */
const allPosts: Post[] = [
  websiteDevelopmentCostIndia,
  freelancerVsAgency,
  localSeoIndianBusinesses,
  videoEditingStylesBusinessMarketing,
];

const isDev = process.env.NODE_ENV !== "production";

/** Live on the public site: published and its date has arrived. */
export const isLive = (p: Post, now = new Date()) =>
  p.status === "published" && new Date(`${p.publishedAt}T00:00:00+05:30`) <= now;

/** True for posts shown only while developing locally (drafts and scheduled posts). */
export const isPreview = (p: Post) => !isLive(p);

const byDateDesc = (a: Post, b: Post) => b.publishedAt.localeCompare(a.publishedAt);

/** Posts visible right now: live posts in production; every post in development, so drafts can be reviewed. */
export function getPosts(): Post[] {
  return allPosts.filter((p) => isDev || isLive(p)).sort(byDateDesc);
}

/** Every slug, including scheduled ones, so scheduled pages can go live on revalidation without a redeploy. */
export const getAllSlugs = () => allPosts.map((p) => p.slug);

export function getPost(slug: string): Post | undefined {
  const post = allPosts.find((p) => p.slug === slug);
  if (!post) return undefined;
  return isDev || isLive(post) ? post : undefined;
}

export const getPostsByCategory = (id: CategoryId) => getPosts().filter((p) => p.category === id);

export const getPostsForService = (serviceId: Post["service"]) => getPosts().filter((p) => p.service === serviceId);

/** Hand-picked related posts first, then the same category, then shared tags, then newest. */
export function getRelatedPosts(post: Post, count = 3): Post[] {
  const pool = getPosts().filter((p) => p.slug !== post.slug);
  const score = (p: Post) =>
    (post.related?.includes(p.slug) ? 100 : 0) +
    (p.category === post.category ? 10 : 0) +
    (p.service === post.service ? 5 : 0) +
    p.tags.filter((t) => post.tags.includes(t)).length;
  return [...pool].sort((a, b) => score(b) - score(a) || byDateDesc(a, b)).slice(0, count);
}

/** The pinned featured post, or the newest. */
export function getFeaturedPost(): Post | undefined {
  const posts = getPosts();
  return posts.find((p) => p.featured) ?? posts[0];
}

/* ---------- Text helpers ---------- */

/** Removes the inline link and bold marks, leaving plain text. */
export const plainText = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1");

const blockText = (b: Block): string => {
  switch (b.type) {
    case "p":
    case "h2":
    case "h3":
      return b.text;
    case "ul":
    case "ol":
      return b.items.join(" ");
    case "table":
      return [b.caption, ...b.columns, ...b.rows.flat(), b.note ?? ""].join(" ");
    case "callout":
      return `${b.title} ${b.text}`;
    case "takeaways":
      return b.items.join(" ");
  }
};

export function wordCount(post: Post): number {
  const text = [...post.intro, ...post.body.map(blockText), ...post.faqs.flatMap((f) => [f.q, f.a])].join(" ");
  return plainText(text).split(/\s+/).filter(Boolean).length;
}

/** Minutes to read at about 200 words a minute. */
export const readingTime = (post: Post) => Math.max(1, Math.round(wordCount(post) / 200));

export type TocItem = { id: string; text: string; children: { id: string; text: string }[] };

/** Table of contents from the article's H2 and H3 blocks, plus the FAQ section. */
export function tableOfContents(post: Post): TocItem[] {
  const toc: TocItem[] = [];
  for (const b of post.body) {
    if (b.type === "h2") toc.push({ id: b.id, text: plainText(b.text), children: [] });
    else if (b.type === "h3" && toc.length) toc[toc.length - 1].children.push({ id: b.id, text: plainText(b.text) });
  }
  if (post.faqs.length) toc.push({ id: "faq", text: "Frequently asked questions", children: [] });
  return toc;
}

/** "7 December 2026" in Indian English. */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
