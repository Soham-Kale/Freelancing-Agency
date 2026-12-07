import type { Metadata } from "next";
import { Compass, Eye, Users } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PointList } from "@/components/ui/PointList";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/motion/Reveal";
import { StudioCanvas } from "@/components/visuals/StudioCanvas";
import { aboutCopy as copy } from "@/lib/data/copy";
import { breadcrumbNode, graph, webPageNode } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const path = "/about";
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
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `About ${siteConfig.name}` }],
  },
  twitter: { card: "summary_large_image", title: `${copy.seo.title} | ${siteConfig.name}`, description: copy.seo.description, images: ["/twitter-image"] },
};

const jsonLd = graph(
  webPageNode({
    url,
    name: `${copy.seo.title} | ${siteConfig.name}`,
    description: copy.seo.description,
    extra: { "@type": "AboutPage", breadcrumb: { "@id": `${url}#breadcrumb` } },
  }),
  breadcrumbNode(
    [
      { name: "Home", url: absoluteUrl("/") },
      { name: "About", url },
    ],
    url,
  ),
);

export default function AboutPage() {
  const pillars = [
    { icon: Users, ...copy.whoWeAre },
    { icon: Compass, ...copy.mission },
    { icon: Eye, ...copy.vision },
  ];

  return (
    <>
      <Navbar />
      <main id="main">
        <PageHero
          id="about-title"
          crumbs={[{ name: "Home", href: "/" }, { name: "About" }]}
          keywordLine={copy.hero.eyebrow}
          headline={copy.hero.headline}
          intro={<p>{copy.hero.intro}</p>}
          primary={{ label: "Start Your Project", href: "/contact" }}
          secondary={{ label: "See Our Work", href: "/portfolio" }}
        />

        {/* Brand story */}
        <section aria-labelledby="story-title" className="section-y relative">
          <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <SectionHeading id="story-title" title={[copy.story.title[0], <span key="h" className="text-gradient">{copy.story.title[1]}</span>]} />
              <Reveal delay={0.1}>
                <div className="mt-6 max-w-xl space-y-5 text-[17px] leading-[28px] text-text-muted">
                  {copy.story.body.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal>
              <StudioCanvas />
            </Reveal>
          </div>
        </section>

        {/* Who we are, mission, vision */}
        <section aria-label="Who we are, our mission and our vision" className="section-y relative">
          <div className="container-x">
            <ul className="grid gap-6 lg:grid-cols-3">
              {pillars.map(({ icon: Icon, title, text }) => (
                <li key={title} className="card flex h-full flex-col gap-4 p-7 sm:p-8">
                  <span aria-hidden className="grid size-12 place-items-center rounded-xl bg-lavender text-primary">
                    <Icon className="size-6" />
                  </span>
                  <h2 className="font-display text-[22px] font-semibold leading-7 text-on-surface">{title}</h2>
                  <p className="text-[16px] leading-[26px] text-text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Values */}
        <section aria-labelledby="values-title" className="section-y relative">
          <div className="pointer-events-none absolute inset-x-0 top-1/4 mx-auto h-[360px] max-w-4xl rounded-full bg-primary/[0.05] blur-[120px]" />
          <div className="container-x relative">
            <SectionHeading id="values-title" title={[copy.values.title[0], <span key="h" className="text-gradient">{copy.values.title[1]}</span>]} />
            <PointList items={copy.values.items} columns={3} className="mt-8" />
          </div>
        </section>

        {/* How our team works */}
        <section aria-labelledby="team-title" className="section-y relative">
          <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionHeading
                id="team-title"
                title={[copy.teamWorks.title[0], <span key="h" className="text-gradient">{copy.teamWorks.title[1]}</span>]}
                intro={copy.teamWorks.intro}
              />
            </div>
            <PointList items={copy.teamWorks.items} />
          </div>
        </section>

        {/* Approach */}
        <section aria-labelledby="approach-title" className="section-y relative">
          <div className="container-x">
            <SectionHeading id="approach-title" title={[copy.approach.title[0], <span key="h" className="text-gradient">{copy.approach.title[1]}</span>]} />
            <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {copy.approach.items.map((step, i) => (
                <li key={step.title} className="border-t-2 border-primary pt-6">
                  <span className="text-[14px] font-semibold tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-display text-[20px] font-semibold leading-6 text-on-surface">{step.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-[24px] text-text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CtaBand
          id="about-cta-title"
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
