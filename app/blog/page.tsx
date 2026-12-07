import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { Breadcrumbs } from "@/components/blog/Breadcrumbs";
import { PostCard } from "@/components/blog/PostCard";
import { categories } from "@/lib/blog/categories";
import { getFeaturedPost, getPosts, getPostsByCategory } from "@/lib/blog/posts";
import { toSummary } from "@/lib/blog/summary";
import { blogNode, blogUrl, breadcrumbNode, graph, webPageNode } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const revalidate = 86400;

const title = "Blog: Website, SEO, Video & Design Guides";
const description =
  "Practical guides from Freelancing Agency on website costs, SEO, video editing, branding, digital marketing and app development for Indian businesses.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: siteConfig.name,
    title: `${title} | ${siteConfig.name}`,
    description,
    locale: siteConfig.locale,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${siteConfig.name} blog` }],
  },
  twitter: { card: "summary_large_image", title: `${title} | ${siteConfig.name}`, description, images: ["/twitter-image"] },
};

export default function BlogIndexPage() {
  const posts = getPosts();
  const featured = getFeaturedPost();
  const rest = posts.filter((p) => p.slug !== featured?.slug).map(toSummary);
  const activeCategories = categories.filter((c) => getPostsByCategory(c.id).length > 0);

  const jsonLd = graph(
    webPageNode({
      url: blogUrl,
      name: `${title} | ${siteConfig.name}`,
      description,
      extra: { "@type": "CollectionPage", mainEntity: { "@id": `${blogUrl}#blog` }, breadcrumb: { "@id": `${blogUrl}#breadcrumb` } },
    }),
    blogNode(posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), headline: p.title }))),
    breadcrumbNode(
      [
        { name: "Home", url: absoluteUrl("/") },
        { name: "Blog", url: blogUrl },
      ],
      blogUrl,
    ),
  );

  return (
    <>
      <Navbar />
      <main id="main">
        <section aria-labelledby="blog-title" className="relative overflow-hidden pb-10 pt-28 sm:pt-32 xl:pt-36">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="bg-grid absolute inset-0" />
            <div className="absolute left-1/2 top-[-30%] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-magenta/[0.12] blur-[140px]" />
          </div>
          <div className="container-x relative">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog" }]} />
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-primary">The Freelancing Agency Blog</p>
                <h1
                  id="blog-title"
                  className="mt-3 font-display text-[36px] font-bold leading-[42px] tracking-[-0.8px] text-on-surface sm:text-[46px] sm:leading-[54px] lg:text-[54px] lg:leading-[62px]"
                >
                  Clear answers for businesses <span className="text-gradient">growing online.</span>
                </h1>
              </div>
              <p className="max-w-md text-[18px] leading-[28px] text-text-muted">
                Practical guides on websites, SEO, video, design, marketing and apps: what they cost, how they work and how to choose the right
                team. Written by the people who do the work.
              </p>
            </div>
          </div>
        </section>

        {featured ? (
          <section aria-label="Featured article" className="pb-6">
            <div className="container-x">
              <PostCard post={toSummary(featured)} featured headingLevel="h2" />
            </div>
          </section>
        ) : null}

        {rest.length ? (
          <section aria-labelledby="latest-title" className="section-y">
            <div className="container-x">
              <h2 id="latest-title" className="mb-8 font-display text-[29px] font-bold leading-[36px] text-on-surface sm:text-[32px] sm:leading-[40px]">
                Latest <span className="text-gradient">articles</span>
              </h2>
              <BlogExplorer posts={rest} categories={activeCategories.map((c) => ({ id: c.id, name: c.name }))} />
            </div>
          </section>
        ) : null}

        <section aria-labelledby="topics-title" className="section-y border-t border-border bg-night">
          <div className="container-x">
            <h2 id="topics-title" className="font-display text-[29px] font-bold leading-[36px] text-on-surface sm:text-[32px] sm:leading-[40px]">
              Browse by <span className="text-gradient">topic</span>
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c) => {
                const count = getPostsByCategory(c.id).length;
                return (
                  <li key={c.id}>
                    <Link
                      href={`/blog/category/${c.id}`}
                      className="card group flex h-full flex-col gap-2 p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover"
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-2.5 font-display text-[18px] font-semibold leading-6 text-on-surface">
                          <span aria-hidden className="size-2.5 rounded-full" style={{ background: c.accent }} />
                          {c.name}
                        </span>
                        <span className="text-[13px] font-medium text-dim">{count ? `${count} ${count === 1 ? "article" : "articles"}` : "Coming soon"}</span>
                      </span>
                      <span className="text-[14px] leading-[22px] text-text-muted">{c.description}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section aria-labelledby="blog-cta-title" className="section-y">
          <div className="container-x">
            <div className="card flex flex-col gap-6 rounded-3xl p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 id="blog-cta-title" className="font-display text-[28px] font-bold leading-[36px] text-on-surface sm:text-[32px] sm:leading-[40px]">
                  Have a project in mind? <span className="text-gradient">Ask us directly.</span>
                </h2>
                <p className="mt-3 text-[17px] leading-[28px] text-text-muted">
                  Tell us what you&rsquo;re planning and we&rsquo;ll reply with a clear scope, timeline and quote. One team for design, development,
                  video and marketing.
                </p>
              </div>
              <ButtonLink href="/contact" className="w-full shrink-0 sm:w-auto">
                Start Your Project
                <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
      <JsonLd data={jsonLd} />
    </>
  );
}
