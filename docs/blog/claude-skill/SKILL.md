---
name: monthly-blog-posts
description: Generate this month's 2–4 SEO blog posts for the Freelancing Agency website. Use when asked to "generate this month's blog posts", plan the next blog month, or write a new article for /blog.
---

# Monthly SEO blog posts

Read `docs/blog/WORKFLOW.md` first. It explains the architecture, scheduling and editorial rules.

## Steps

1. **Inventory.** Read every `content/blog/*.ts`. Build a table of slug, primary keyword, search intent, category, service and publishedAt.
2. **Pick topics.** Use the next month in `docs/blog/CONTENT-CALENDAR.md`. If the user named topics, use those. Reject any topic whose primary keyword or intent duplicates a live post; balance across services (no more than two posts per service per month).
3. **Research each topic** with web search: what currently ranks, what questions people ask, and official or reputable sources for any facts. Prices in INR only from citable sources, always labelled as estimates, with GST noted.
4. **Write each article** as `content/blog/<slug>.ts`, typed as `Post`, matching the structure of `content/blog/website-development-cost-india.ts`:
   - H1 `title`, `metaTitle` (50–60 chars, no brand), `metaDescription` (140–160 chars), `excerpt`
   - 2 intro paragraphs, a `takeaways` block, H2/H3 sections (each H2 and H3 needs a unique kebab-case `id`)
   - tables for pricing or comparisons, practical examples (marked illustrative if hypothetical), actionable tips
   - 4–5 FAQs, `sources` for external facts, a specific `cta`
   - `seo` planning fields and a `cover` with alt text and an image `suggestion`
5. **Internal links.** At least one `[descriptive anchor](/services/<slug>)` to the matching service page and 2–3 links to related live or scheduled posts. Never "click here". Add a contextual link to the new post from at least one older article and update `related` lists.
6. **Register** each post in `lib/blog/posts.ts`. Schedule `publishedAt` on the month's Mondays (YYYY-MM-DD).
7. **Verify:** `npm run typecheck` and `npm run build` must pass. Check pages in `npm run dev`.
8. **Update** `docs/blog/CONTENT-CALENDAR.md`: mark the month as Written, and draft the following month.
9. **Report** the titles, dates, keywords and any facts the owner should double-check.

## Rules
- Never invent statistics, clients, testimonials, case studies, results or quotes.
- Never promise rankings or guaranteed outcomes.
- No keyword stuffing or filler. Write for people first.
- Do not add review or rating schema.
- Do not commit or push unless asked.
