import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import { Contact } from "@/sections/Contact";
import { services } from "@/lib/data/services";
import { servicePages } from "@/lib/data/service-pages";
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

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
        {/* Intro */}
        <section aria-labelledby="service-title" className="relative overflow-hidden pb-12 pt-28 sm:pt-32 lg:pb-16 xl:pt-36">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="bg-grid absolute inset-0" />
            <div className="absolute right-[-10%] top-[-10%] h-[520px] w-[640px] rounded-full bg-magenta/[0.12] blur-[140px]" />
          </div>

          <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div>
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1.5 text-[14px] font-semibold leading-5 text-secondary">
                  <li>
                    <Link href="/" className="transition-colors hover:text-primary">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden>
                    <ChevronRight className="size-4 text-dim" />
                  </li>
                  <li>
                    <Link href="/#services" className="transition-colors hover:text-primary">
                      Services
                    </Link>
                  </li>
                  <li aria-hidden>
                    <ChevronRight className="size-4 text-dim" />
                  </li>
                  <li aria-current="page" className="text-primary">
                    {service.title}
                  </li>
                </ol>
              </nav>

              <h1
                id="service-title"
                className="mt-6 font-display text-[36px] font-bold leading-[40px] tracking-[-0.8px] text-on-surface sm:text-[44px] sm:leading-[50px] lg:text-[52px] lg:leading-[58px]"
              >
                <span className="text-gradient">{page.h1}</span>{" "}
                <span className="mt-2 block text-[20px] font-semibold leading-7 tracking-normal text-secondary sm:text-[24px] sm:leading-8">
                  by {siteConfig.name}
                </span>
              </h1>

              <div className="mt-6 max-w-xl space-y-5 text-[18px] leading-[28px] text-text-muted">
                {page.intro.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <ButtonLink href="#contact" className="w-full sm:w-auto">
                  Get a Quote
                  <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                </ButtonLink>
                <ButtonLink href="/#work" variant="outline" className="w-full sm:w-auto">
                  See our work
                </ButtonLink>
              </div>
            </div>

            <ServiceVisual service={service} priority />
          </div>
        </section>

        {/* What's included and who it's for */}
        <section aria-labelledby="included-title" className="section-y relative">
          <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading id="included-title" title={[`What Our ${service.title}`, <span key="h" className="text-gradient">Service Includes</span>]} />
              <ul className="mt-8 border-t border-tertiary">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-4 border-b border-tertiary py-4">
                    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl" style={{ color: service.accent, background: `${service.accent}14` }}>
                      <Icon className="size-5" />
                    </span>
                    <span className="text-[16px] font-medium leading-6 text-on-surface">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading id="ideal-title" title={["Who It’s", <span key="h" className="text-gradient">Built For</span>]} />
              <ul className="mt-8 space-y-4">
                {page.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[16px] leading-[26px] text-text-muted">
                    <Check aria-hidden className="mt-1 size-5 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[16px] leading-[26px] text-text-muted">
                Working with a freelancing agency means one team and one point of contact for your whole project, with
                clear timelines and{" "}
                <Link href="/#faq" className="font-semibold text-primary underline-offset-4 hover:underline">
                  straightforward answers
                </Link>{" "}
                to your questions.
              </p>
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

        {/* Internal links to the other services */}
        <section aria-labelledby="more-services-title" className="section-y relative">
          <div className="container-x">
            <SectionHeading
              id="more-services-title"
              title={["More Services From", <span key="h" className="text-gradient">Freelancing Agency.</span>]}
              intro="Most projects combine more than one skill. Add any of these to your plan."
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

        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <JsonLd data={jsonLd} />
    </>
  );
}
