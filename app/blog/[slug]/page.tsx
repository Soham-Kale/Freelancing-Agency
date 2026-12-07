import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, RefreshCw } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqList } from "@/components/ui/FaqList";
import { Contact } from "@/sections/Contact";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { ArticleCta } from "@/components/blog/ArticleCta";
import { AuthorBox } from "@/components/blog/AuthorBox";
import { Breadcrumbs } from "@/components/blog/Breadcrumbs";
import { CategoryPill, PostCard } from "@/components/blog/PostCard";
import { PostCover } from "@/components/blog/PostCover";
import { RichText } from "@/components/blog/RichText";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { getAuthor } from "@/lib/blog/authors";
import { getCategory } from "@/lib/blog/categories";
import { formatDate, getAllSlugs, getPost, getRelatedPosts, isPreview, readingTime, tableOfContents, wordCount } from "@/lib/blog/posts";
import { toSummary } from "@/lib/blog/summary";
import { services } from "@/lib/data/services";
import { blogPostingNode, blogUrl, breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

type Params = { slug: string };

export const dynamicParams = false;
/** Re-check once a day, so a post scheduled for a future date goes live without a redeploy. */
export const revalidate = 86400;

export function generateStaticParams(): Params[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  const modified = post.updatedAt ?? post.publishedAt;
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: [post.seo.primaryKeyword, ...post.seo.secondaryKeywords],
    alternates: { canonical: path },
    authors: [{ name: getAuthor(post.author).name }],
    robots: isPreview(post) ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      url: path,
      siteName: siteConfig.name,
      title: post.metaTitle,
      description: post.metaDescription,
      locale: siteConfig.locale,
      publishedTime: post.publishedAt,
      modifiedTime: modified,
      section: getCategory(post.category).name,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const url = absoluteUrl(`/blog/${post.slug}`);
  const category = getCategory(post.category);
  const service = services.find((s) => s.id === post.service)!;
  const author = getAuthor(post.author);
  const toc = tableOfContents(post);
  const related = getRelatedPosts(post).map(toSummary);
  const minutes = readingTime(post);
  const modified = post.updatedAt ?? post.publishedAt;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: category.name, href: `/blog/category/${category.id}` },
    { name: post.title },
  ];

  const jsonLd = graph(
    webPageNode({
      url,
      name: post.metaTitle,
      description: post.metaDescription,
      extra: {
        primaryImageOfPage: absoluteUrl(post.cover.image),
        breadcrumb: { "@id": `${url}#breadcrumb` },
        datePublished: post.publishedAt,
        dateModified: modified,
      },
    }),
    blogPostingNode({
      url,
      headline: post.title,
      description: post.metaDescription,
      images: [absoluteUrl(`/blog/${post.slug}/opengraph-image`), absoluteUrl(post.cover.image)],
      datePublished: post.publishedAt,
      dateModified: modified,
      author,
      section: category.name,
      keywords: [post.seo.primaryKeyword, ...post.seo.secondaryKeywords],
      wordCount: wordCount(post),
      serviceSlug: service.slug,
    }),
    breadcrumbNode(
      [
        { name: "Home", url: absoluteUrl("/") },
        { name: "Blog", url: blogUrl },
        { name: category.name, url: absoluteUrl(`/blog/category/${category.id}`) },
        { name: post.title, url },
      ],
      url,
    ),
    ...(post.faqs.length ? [faqNode(post.faqs, url)] : []),
  );

  return (
    <>
      <Navbar />
      <main id="main">
        <article>
          {/* Header */}
          <header className="relative overflow-hidden pb-10 pt-28 sm:pt-32 xl:pt-36">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="bg-grid absolute inset-0" />
              <div className="absolute right-[-10%] top-[-20%] h-[480px] w-[640px] rounded-full bg-magenta/[0.12] blur-[140px]" />
            </div>
            <div className="container-x relative">
              <div className="max-w-4xl">
                <Breadcrumbs items={crumbs} />
                <div className="mt-7 flex flex-wrap items-center gap-2">
                  <Link href={`/blog/category/${category.id}`} className="transition-opacity hover:opacity-80">
                    <CategoryPill name={category.name} accent={category.accent} />
                  </Link>
                  {isPreview(post) ? (
                    <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-amber-800">
                      {post.status === "draft" ? "Draft" : `Scheduled for ${formatDate(post.publishedAt)}`} · visible in dev only
                    </span>
                  ) : null}
                </div>
                <h1 className="mt-5 font-display text-[34px] font-bold leading-[42px] tracking-[-0.8px] text-on-surface sm:text-[44px] sm:leading-[52px] lg:text-[50px] lg:leading-[58px]">
                  {post.title}
                </h1>
                <p className="mt-5 max-w-2xl text-[18px] leading-[29px] text-text-muted">{post.excerpt}</p>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] font-medium leading-5 text-secondary">
                  <span className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-full bg-lavender font-display text-[13px] font-bold text-primary" aria-hidden>
                      FA
                    </span>
                    {author.name}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays aria-hidden className="size-4 text-dim" />
                    <span className="sr-only">Published</span>
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  </span>
                  {post.updatedAt && post.updatedAt !== post.publishedAt ? (
                    <span className="inline-flex items-center gap-1.5">
                      <RefreshCw aria-hidden className="size-4 text-dim" />
                      Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-1.5">
                    <Clock aria-hidden className="size-4 text-dim" />
                    {minutes} min read
                  </span>
                </div>
              </div>

              <PostCover
                image={post.cover.image}
                alt={post.cover.alt}
                accent={category.accent}
                sizes="(min-width: 1248px) 1184px, 100vw"
                priority
                className="mt-10 aspect-[16/9] w-full rounded-3xl border border-border sm:aspect-[21/9]"
              />
            </div>
          </header>

          {/* Body with sticky contents */}
          <div className="container-x grid gap-12 pb-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_19rem]">
            <div className="min-w-0 max-w-[46rem]">
              <div className="lg:hidden">
                <TableOfContents items={toc} variant="inline" />
              </div>

              <div className="mt-8 lg:mt-0">
                {post.intro.map((p) => (
                  <p key={p.slice(0, 32)} className="mt-5 text-[18px] leading-[31px] text-text-muted first:mt-0">
                    <RichText text={p} />
                  </p>
                ))}
              </div>

              <ArticleBody blocks={post.body} />

              {post.faqs.length ? (
                <section aria-labelledby="faq" className="mt-14">
                  <h2 id="faq" className="mb-4 scroll-mt-28 font-display text-[26px] font-bold leading-[34px] tracking-[-0.4px] text-on-surface sm:text-[30px] sm:leading-[38px]">
                    Frequently asked questions
                  </h2>
                  <FaqList faqs={post.faqs} />
                </section>
              ) : null}

              <ArticleCta
                title={post.cta.title}
                text={post.cta.text}
                label={post.cta.label}
                serviceHref={`/services/${service.slug}`}
                serviceName={service.inSentence}
              />

              {post.sources?.length ? (
                <section aria-labelledby="sources" className="mt-12">
                  <h2 id="sources" className="font-display text-[18px] font-semibold leading-6 text-on-surface">
                    Sources and further reading
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {post.sources.map((s) => (
                      <li key={s.url} className="text-[15px] leading-6 text-text-muted">
                        <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline-offset-4 hover:underline">
                          {s.title}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>{" "}
                        <span className="text-dim">· {s.publisher}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <div className="mt-12 flex flex-col gap-4 border-y border-tertiary py-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-display text-[16px] font-semibold text-on-surface">Found this useful? Share it.</p>
                <ShareButtons url={url} title={post.title} />
              </div>

              <AuthorBox author={author} />
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-8">
                <TableOfContents items={toc} variant="sidebar" />
                <div className="card p-6">
                  <p className="font-display text-[17px] font-semibold leading-6 text-on-surface">Need help with {service.inSentence}?</p>
                  <p className="mt-2 text-[14px] leading-[22px] text-text-muted">{service.summary}</p>
                  <Link href={`/services/${service.slug}`} className="mt-4 inline-flex text-[14px] font-semibold text-primary underline-offset-4 hover:underline">
                    See our {service.title} service
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </article>

        {related.length ? (
          <section aria-labelledby="related-title" className="section-y">
            <div className="container-x">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <h2 id="related-title" className="font-display text-[29px] font-bold leading-[36px] text-on-surface sm:text-[32px] sm:leading-[40px]">
                  Keep <span className="text-gradient">reading</span>
                </h2>
                <Link href="/blog" className="text-[15px] font-semibold text-primary underline-offset-4 hover:underline">
                  All articles
                </Link>
              </div>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <li key={p.slug}>
                    <PostCard post={p} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <JsonLd data={jsonLd} />
    </>
  );
}
