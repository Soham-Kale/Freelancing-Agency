import type { MetadataRoute } from "next";
import { services } from "@/lib/data/services";
import { absoluteUrl } from "@/lib/site-config";

/** Update this date when page content changes, so search engines know when to re-crawl. */
const lastModified = new Date("2026-12-07");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteUrl("/images/hero/desk.webp"), absoluteUrl("/images/about/studio.webp")],
    },
    ...services.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [absoluteUrl(s.image)],
    })),
  ];
}
