import { getCategory } from "@/lib/blog/categories";
import { getPosts, isLive } from "@/lib/blog/posts";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const revalidate = 86400;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS feed of live articles, for feed readers and email newsletter tools that import RSS. */
export function GET() {
  const posts = getPosts().filter((p) => isLive(p));
  const items = posts
    .map((p) => {
      const url = absoluteUrl(`/blog/${p.slug}`);
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(p.excerpt)}</description>
      <category>${esc(getCategory(p.category).name)}</category>
      <pubDate>${new Date(`${p.publishedAt}T09:00:00+05:30`).toUTCString()}</pubDate>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(siteConfig.name)} Blog</title>
    <link>${absoluteUrl("/blog")}</link>
    <description>Guides on websites, SEO, video, design, marketing and apps for Indian businesses.</description>
    <language>en-in</language>
    <atom:link href="${absoluteUrl("/blog/rss.xml")}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
