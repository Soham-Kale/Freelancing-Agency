import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/blog/Breadcrumbs";
import { PostCard } from "@/components/blog/PostCard";
import { categories } from "@/lib/blog/categories";
import type { CategoryId } from "@/lib/blog/types";
import { getPostsByCategory } from "@/lib/blog/posts";
import { toSummary } from "@/lib/blog/summary";
import { services } from "@/lib/data/services";
import { blogUrl, breadcrumbNode, graph, webPageNode } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

type Params = { category: string };

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams(): Params[] {
  return categories.map((c) => ({ category: c.id }));
}

const find = (id: string) => categories.find((c) => c.id === (id as CategoryId));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const category = find((await params).category);
  if (!category) return {};
  const path = `/blog/category/${category.id}`;
  const empty = getPostsByCategory(category.id).length === 0;
  return {
    title: category.title,
    description: category.description,
    alternates: { canonical: path },
    // Keep empty topic pages out of search results until they have articles
    robots: empty ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      url: path,
      siteName: siteConfig.name,
      title: `${category.title} | ${siteConfig.name}`,
      description: category.description,
      locale: siteConfig.locale,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: category.title }],
    },
    twitter: { card: "summary_large_image", title: `${category.title} | ${siteConfig.name}`, description: category.description, images: ["/twitter-image"] },
  };
}

export default async function BlogCategoryPage({ params }: { params: Promise<Params> }) {
  const category = find((await params).category);
  if (!category) notFound();
  const posts = getPostsByCategory(category.id).map(toSummary);
  const service = category.service ? services.find((s) => s.id === category.service) : undefined;
  const url = absoluteUrl(`/blog/category/${category.id}`);

  const jsonLd = graph(
    webPageNode({
      url,
      name: `${category.title} | ${siteConfig.name}`,
      description: category.description,
      extra: {
        "@type": "CollectionPage",
        isPartOf: { "@id": `${blogUrl}#blog` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/blog/${p.slug}`), name: p.title })),
        },
      },
    }),
    breadcrumbNode(
      [
        { name: "Home", url: absoluteUrl("/") },
        { name: "Blog", url: blogUrl },
        { name: category.name, url },
      ],
      url,
    ),
  );

  return (
    <>
      <Navbar />
      <main id="main">
        <section aria-labelledby="category-title" className="relative overflow-hidden pb-10 pt-28 sm:pt-32 xl:pt-36">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="bg-grid absolute inset-0" />
            <div className="absolute right-[-10%] top-[-30%] h-[480px] w-[640px] rounded-full blur-[140px]" style={{ background: `${category.accent}1f` }} />
          </div>
          <div className="container-x relative max-w-[78rem]">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: category.name }]} />
            <h1
              id="category-title"
              className="mt-6 max-w-3xl font-display text-[34px] font-bold leading-[42px] tracking-[-0.8px] text-on-surface sm:text-[44px] sm:leading-[52px]"
            >
              {category.title}
            </h1>
            <p className="mt-4 max-w-2xl text-[18px] leading-[28px] text-text-muted">{category.description}</p>
            {service ? (
              <Link
                href={`/services/${service.slug}`}
                className="group mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-primary underline-offset-4 hover:underline"
              >
                Explore our {service.title} service
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ) : null}
          </div>
        </section>

        <section aria-label={`${category.name} articles`} className="pb-20">
          <div className="container-x">
            {posts.length ? (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((p) => (
                  <li key={p.slug}>
                    <PostCard post={p} headingLevel="h2" />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="card px-6 py-14 text-center">
                <p className="font-display text-[20px] font-semibold leading-7 text-on-surface">New {category.name.toLowerCase()} articles are on the way.</p>
                <p className="mx-auto mt-2 max-w-md text-[15px] leading-6 text-text-muted">
                  Until then, browse the <Link href="/blog" className="font-semibold text-primary hover:underline">latest articles</Link> or{" "}
                  <Link href="/#contact" className="font-semibold text-primary hover:underline">ask us your question</Link>.
                </p>
              </div>
            )}

            <nav aria-label="Other topics" className="mt-14">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-dim">Other topics</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {categories
                  .filter((c) => c.id !== category.id)
                  .map((c) => (
                    <li key={c.id}>
                      <Link href={`/blog/category/${c.id}`} className="chip transition-colors hover:border-primary/40 hover:text-primary">
                        {c.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
      <JsonLd data={jsonLd} />
    </>
  );
}
