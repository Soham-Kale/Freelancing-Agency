import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, CircleAlert, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { PointList } from "@/components/ui/PointList";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import { Contact } from "@/sections/Contact";
import { services } from "@/lib/data/services";
import { servicePages } from "@/lib/data/service-pages";
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { getPostsForService } from "@/lib/blog/posts";
import { toSummary } from "@/lib/blog/summary";
import { PostCard } from "@/components/blog/PostCard";

type Params = { slug: string };

const findService = (slug: string) => services.find((s) => s.slug === slug);

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) return {};
  const page = servicePages[service.id];
  const path = `/services/${service.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: siteConfig.name,
      title: `${page.metaTitle} | ${siteConfig.name}`,
      description: page.metaDescription,
      locale: siteConfig.locale,
      // Page-level Open Graph replaces the inherited tags, so point at the shared brand banner explicitly
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${page.h1} by ${siteConfig.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.metaTitle} | ${siteConfig.name}`,
      description: page.metaDescription,
      images: ["/twitter-image"],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const page = servicePages[service.id];
  const url = absoluteUrl(`/services/${service.slug}`);
  const others = services.filter((s) => s.id !== service.id);
  const articles = getPostsForService(service.id).slice(0, 3).map(toSummary);
  const Icon = service.icon;

  const jsonLd = graph(
    webPageNode({
      url,
      name: `${page.metaTitle} | ${siteConfig.name}`,
      description: page.metaDescription,
      extra: {
        primaryImageOfPage: absoluteUrl(service.image),
        mainEntity: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
    }),
    serviceNode(service),
    breadcrumbNode(
      [
        { name: "Home", url: absoluteUrl("/") },
        { name: page.h1, url },
      ],
      url,
    ),
    faqNode(page.faqs, url),
  );

  return (
    <>
      <Navbar />
      <main id="main">
        {/* Hero */}
        <PageHero
          id="service-title"
          crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/#services" }, { name: service.title }]}
          keywordLine={page.h1}
          headline={page.headline}
          intro={page.intro.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          primary={{ label: "Get a Project Estimate", href: "#contact" }}
          secondary={{ label: "See Our Work", href: "/portfolio" }}
          visual={<ServiceVisual service={service} priority />}
        />

        {/* Problems we solve */}
        <section aria-labelledby="problems-title" className="section-y relative">
          <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionHeading
                id="problems-title"
                title={["Sound", <span key="h" className="text-gradient">Familiar?</span>]}
                intro="The problems businesses bring to us most often, and the ones we're here to solve."
              />
            </div>
            <PointList items={page.problems} icon={CircleAlert} />
          </div>
        </section>

        {/* What we offer */}
        <section aria-labelledby="offer-title" className="section-y relative">
          <div className="container-x">
            <SectionHeading id="offer-title" title={["What We", <span key="h" className="text-gradient">Offer.</span>]} />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {page.offerings.map((o) => (
                <li key={o.title} className="card flex h-full flex-col gap-3 p-6 sm:p-7">
                  <span aria-hidden className="grid size-11 place-items-center rounded-xl" style={{ color: service.accent, background: `${service.accent}14` }}>
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-display text-[19px] font-semibold leading-6 text-on-surface">{o.title}</h3>
                  <p className="text-[15px] leading-[24px] text-text-muted">{o.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Key benefits */}
        <section aria-labelledby="benefits-title" className="section-y relative">
          <div className="pointer-events-none absolute inset-x-0 top-1/4 mx-auto h-[360px] max-w-4xl rounded-full bg-primary/[0.05] blur-[120px]" />
          <div className="container-x relative">
            <SectionHeading id="benefits-title" title={["What", <span key="h" className="text-gradient">You Get.</span>]} />
            <PointList items={page.benefits} icon={Sparkles} className="mt-8" />
          </div>
        </section>

        {/* Process */}
        <section aria-labelledby="service-process-title" className="section-y relative">
          <div className="container-x">
            <SectionHeading
              id="service-process-title"
              title={["How We Work on", <span key="h" className="text-gradient">{service.title}.</span>]}
              intro="Four clear stages, with your feedback built in at each one."
            />
            <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {page.process.map((step, i) => (
                <li key={step.title} className="border-t-2 border-primary pt-6">
                  <span className="text-[14px] font-semibold tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-display text-[20px] font-semibold leading-6 text-on-surface">{step.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-[24px] text-text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why choose us */}
        <section aria-labelledby="service-why-title" className="section-y relative">
          <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
            <SectionHeading
              id="service-why-title"
              title={["Why Choose", <span key="h" className="text-gradient">Freelancing Agency.</span>]}
              intro="One team behind your project, so every piece fits together."
            />
            <div>
              <ul className="space-y-4">
                {page.whyUs.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[17px] leading-[28px] text-text-muted">
                    <Check aria-hidden className="mt-1 size-5 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-1.5 text-[16px] font-semibold leading-6 text-secondary transition-colors hover:text-primary"
              >
                How our team works
                <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="service-faq-title" className="section-y relative">
          <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionHeading id="service-faq-title" title={[`${service.title}`, <span key="h" className="text-gradient">Questions, Answered.</span>]} />
            </div>
            <FaqList faqs={page.faqs} />
          </div>
        </section>

        {/* Guides from the blog that support this service */}
        {articles.length ? (
          <section aria-labelledby="service-articles-title" className="section-y relative">
            <div className="container-x">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading
                  id="service-articles-title"
                  title={[`${service.title}`, <span key="h" className="text-gradient">Guides & Insights.</span>]}
                />
                <Link href="/blog" className="text-[15px] font-semibold text-primary underline-offset-4 hover:underline">
                  Read the Blog
                </Link>
              </div>
              <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {articles.map((p) => (
                  <li key={p.slug}>
                    <PostCard post={p} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {/* Internal links to the other services */}
        <section aria-labelledby="more-services-title" className="section-y relative">
          <div className="container-x">
            <SectionHeading
              id="more-services-title"
              title={["Bring In the", <span key="h" className="text-gradient">Rest of the Team.</span>]}
              intro="Most projects need more than one skill. Add any of these to your plan."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((s) => {
                const OtherIcon = s.icon;
                return (
                  <li key={s.id}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="card group flex h-full flex-col gap-3 p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover"
                    >
                      <span aria-hidden className="grid size-11 place-items-center rounded-xl" style={{ color: s.accent, background: `${s.accent}14` }}>
                        <OtherIcon className="size-5" />
                      </span>
                      <span className="font-display text-[20px] font-semibold leading-6 text-on-surface">{s.title}</span>
                      <span className="text-[14px] leading-[22px] text-text-muted">{s.summary}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <CtaBand
          id="service-cta-title"
          title={page.cta.title}
          text={page.cta.text}
          primary={{ label: service.enquireLabel, href: "#contact" }}
          secondary={{ label: "See Our Work", href: "/portfolio" }}
        />

        <Contact defaultService={service.title} />
      </main>
      <Footer />
      <BackToTop />
      <JsonLd data={jsonLd} />
    </>
  );
}
