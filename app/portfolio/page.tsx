import type { Metadata } from "next";
import { Info } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PointList } from "@/components/ui/PointList";
import { CtaBand } from "@/components/ui/CtaBand";
import { Work } from "@/sections/Work";
import { portfolioCopy as copy } from "@/lib/data/copy";
import { categoryDescriptions, type ProjectCategory } from "@/lib/data/projects";
import { breadcrumbNode, graph, webPageNode } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const path = "/portfolio";
const url = absoluteUrl(path);

export const metadata: Metadata = {
  title: copy.seo.title,
  description: copy.seo.description,
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    url: path,
    siteName: siteConfig.name,
    title: `${copy.seo.title} | ${siteConfig.name}`,
    description: copy.seo.description,
    locale: siteConfig.locale,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${siteConfig.name} portfolio` }],
  },
  twitter: { card: "summary_large_image", title: `${copy.seo.title} | ${siteConfig.name}`, description: copy.seo.description, images: ["/twitter-image"] },
};

const jsonLd = graph(
  webPageNode({
    url,
    name: `${copy.seo.title} | ${siteConfig.name}`,
    description: copy.seo.description,
    extra: { "@type": "CollectionPage", breadcrumb: { "@id": `${url}#breadcrumb` } },
  }),
  breadcrumbNode(
    [
      { name: "Home", url: absoluteUrl("/") },
      { name: "Portfolio", url },
    ],
    url,
  ),
);

export default function PortfolioPage() {
  const categories = Object.entries(categoryDescriptions) as [ProjectCategory, string][];

  return (
    <>
      <Navbar />
      <main id="main">
        <PageHero
          id="portfolio-title"
          crumbs={[{ name: "Home", href: "/" }, { name: "Portfolio" }]}
          keywordLine={copy.hero.eyebrow}
          headline={copy.hero.headline}
          intro={<p>{copy.hero.intro}</p>}
          primary={{ label: "Start Your Project", href: "/contact" }}
          secondary={{ label: "Explore Our Services", href: "/#services" }}
        />

        {/* Project categories */}
        <section aria-labelledby="categories-title" className="section-y relative">
          <div className="container-x">
            <SectionHeading id="categories-title" title={[copy.categoriesTitle[0], <span key="h" className="text-gradient">{copy.categoriesTitle[1]}</span>]} />
            <PointList items={categories.map(([title, text]) => ({ title, text }))} columns={2} numbered={false} className="mt-8 lg:grid-cols-4" />
          </div>
        </section>

        <Work title={copy.gridTitle} intro={undefined} showPortfolioLink={false} />

        <section aria-label="About sample concepts" className="relative">
          <div className="container-x">
            <p className="flex max-w-3xl items-start gap-3 rounded-2xl border border-border bg-night p-5 text-[15px] leading-[24px] text-text-muted">
              <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
              {copy.honestyNote}
            </p>
          </div>
        </section>

        {/* Case study structure */}
        <section aria-labelledby="case-study-title" className="section-y relative">
          <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionHeading
                id="case-study-title"
                title={[copy.caseStudy.title[0], <span key="h" className="text-gradient">{copy.caseStudy.title[1]}</span>]}
                intro={copy.caseStudy.intro}
              />
            </div>
            <PointList items={copy.caseStudy.parts} columns={1} />
          </div>
        </section>

        <CtaBand
          id="portfolio-cta-title"
          title={copy.cta.title}
          text={copy.cta.text}
          primary={{ label: "Start Your Project", href: "/contact" }}
          secondary={{ label: "Explore Our Services", href: "/#services" }}
        />
      </main>
      <Footer />
      <BackToTop />
      <JsonLd data={jsonLd} />
    </>
  );
}
