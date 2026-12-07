# Blog: how it works and the monthly workflow

## Architecture (no CMS, no extra dependencies)

| Piece | Where |
|---|---|
| Articles (one typed file each) | `content/blog/<slug>.ts` |
| Article registry | `lib/blog/posts.ts` (add new posts to `allPosts`) |
| Types and block format | `lib/blog/types.ts` |
| Topics (categories) | `lib/blog/categories.ts` |
| Authors | `lib/blog/authors.ts` |
| Blog index, search and filters | `app/blog/page.tsx`, `components/blog/BlogExplorer.tsx` |
| Article page | `app/blog/[slug]/page.tsx` |
| Topic pages | `app/blog/category/[category]/page.tsx` |
| Per-article share image | `app/blog/[slug]/opengraph-image.tsx`, `twitter-image.tsx` |
| RSS feed | `/blog/rss.xml` |
| Structured data | `lib/schema.ts` (`blogNode`, `blogPostingNode`) |
| Sitemap | `app/sitemap.ts` (live posts and topics with posts) |

Articles are TypeScript data, so TypeScript catches a missing meta description, a wrong category or a broken service id at build time. Body text supports `[anchor text](/path)` links and `**bold**`.

Why not a CMS? The site is a static Next.js site with no database. Typed files keep everything versioned in git, cost nothing to run, and are easy for an AI assistant to generate. If non-technical writers later need a web editor, the `Post` type maps cleanly onto a headless CMS (Sanity, Payload or Contentful): replace the imports in `lib/blog/posts.ts` with a fetch.

## Publishing and scheduling
- `status: "published"` + a `publishedAt` date in the future = scheduled. The post appears automatically on or after that date (India time): blog pages, sitemap and RSS revalidate once a day on hosts that support ISR (Vercel, `next start`). On a purely static host, redeploy on the publish date.
- `status: "draft"` never appears in production.
- In `npm run dev` every post is visible, with a "Scheduled · dev only" badge, so you can review before the date.
- Links inside articles to posts that aren't live yet are shown as plain text until the target goes live, so there are never broken internal links.
- When you substantially update an article, set `updatedAt`. It shows on the page and in `dateModified`.

## SEO built in
Canonical URL, unique title and description, Open Graph (type article, published/modified time, section, tags), X/Twitter card, a generated 1200×630 share image per article, BlogPosting + BreadcrumbList + FAQPage JSON-LD (no review or rating schema), visible breadcrumbs, one H1, H2/H3 hierarchy with a table of contents, next/image (AVIF/WebP, lazy loading below the fold), sitemap and RSS.

## Monthly workflow ("Generate this month's 4 SEO blog posts")
A Claude Code skill runs this from inside the project. It is saved at `docs/blog/claude-skill/SKILL.md`; move it to `.claude/skills/monthly-blog-posts/SKILL.md` so Claude Code picks it up. Steps:

1. **Review existing articles:** list every file in `content/blog/` with its primary keyword, intent and service.
2. **Check the calendar:** take the next month's planned topics from `docs/blog/CONTENT-CALENDAR.md`; confirm none overlap with live articles' primary keywords or intent.
3. **Research:** for each topic, search current Google results and official sources. Collect any prices only from citable sources and label them as estimates.
4. **Write** each article as `content/blog/<slug>.ts`, following the existing articles' structure: takeaways, H2/H3 sections, at least one table where useful, practical examples (clearly marked as illustrative), tips, 4–5 FAQs, sources, CTA.
5. **Link:** at least one link to the matching service page, plus 2–3 links to related articles, with descriptive anchor text. Add the new posts to older articles' `related` lists and add a contextual link from at least one older article.
6. **Register** posts in `lib/blog/posts.ts`, set `publishedAt` to the Mondays of the month.
7. **Verify:** `npm run typecheck` and `npm run build`, then review in `npm run dev`.
8. **Update** the calendar (mark as Written) and add the next month's plan.

## Editorial rules
- Write for people first. No keyword stuffing, no padding, no repeated paragraphs.
- Never invent statistics, clients, testimonials, case studies or results. Hypothetical examples must say they are illustrative.
- INR prices: cite a source or label clearly as an estimate; note GST.
- Never promise rankings or guaranteed results.
- Meta title ~50–60 characters (the brand is added automatically); meta description ~140–160.

## Featured images
Each article has `cover.suggestion`, a brief for a custom image. Until custom images exist, articles use the matching service illustration. To add one: export a 1600×900 WebP (under ~200 KB) to `public/images/blog/<slug>.webp`, set `cover.image` and write a descriptive `cover.alt`.

## Case studies
The homepage "Our Work" projects are marked as samples in `lib/data/projects.ts`. Add real case studies only with the client's permission and real, verifiable results. Structure each as: overview, challenge, approach, services delivered, implementation, results (only measured ones), visuals, and links to the service pages used. When the first real one is ready, it can be published as a blog article in the "Agency Insights" topic or as its own `/work/<slug>` page.

## Light and dark themes
The current site is designed as light-only (`color-scheme: light` in `app/globals.css`). The blog uses the same tokens, so if a dark theme is added later the blog will follow the shared colour tokens.
