import type { MetadataRoute } from "next";
import { services } from "@/lib/data/services";
import { categories } from "@/lib/blog/categories";
import { getPosts, getPostsByCategory, isLive } from "@/lib/blog/posts";
import { absoluteUrl } from "@/lib/site-config";

/** Update this date when page content changes, so search engines know when to re-crawl. */
const lastModified = new Date("2026-12-07");

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts().filter((p) => isLive(p));
  const latestPost = posts.reduce((d, p) => ((p.updatedAt ?? p.publishedAt) > d ? (p.updatedAt ?? p.publishedAt) : d), "2026-12-07");

  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteUrl("/images/hero/desk.webp"), absoluteUrl("/images/about/studio.webp")],
    },
    ...[
      { path: "/about", priority: 0.7, images: [absoluteUrl("/images/about/studio.webp")] },
      { path: "/portfolio", priority: 0.7, images: [] as string[] },
      { path: "/contact", priority: 0.7, images: [absoluteUrl("/images/contact/send.webp")] },
    ].map((p) => ({
      url: absoluteUrl(p.path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p.priority,
      ...(p.images.length ? { images: p.images } : {}),
    })),
    // Privacy policy and terms are left out until they have been reviewed (they are noindex until then)
    ...services.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [absoluteUrl(s.image)],
    })),
    {
      url: absoluteUrl("/blog"),
      lastModified: new Date(latestPost),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    // Topic pages, only once they have live articles
    ...categories
      .filter((c) => getPostsByCategory(c.id).some((p) => isLive(p)))
      .map((c) => ({
        url: absoluteUrl(`/blog/category/${c.id}`),
        lastModified: new Date(latestPost),
        changeFrequency: "weekly" as const,
        priority: 0.5,
      })),
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: new Date(p.updatedAt ?? p.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: [absoluteUrl(p.cover.image)],
    })),
  ];
}
