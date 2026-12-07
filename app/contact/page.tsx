import type { Metadata } from "next";
import { Globe, Mail, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/ui/FaqList";
import { CtaBand } from "@/components/ui/CtaBand";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactRow } from "@/sections/Contact";
import { contactCopy as copy } from "@/lib/data/copy";
import { breadcrumbNode, faqNode, graph, ids, webPageNode } from "@/lib/schema";
import { absoluteUrl, siteConfig, whatsappHref } from "@/lib/site-config";

const path = "/contact";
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
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `Contact ${siteConfig.name}` }],
  },
  twitter: { card: "summary_large_image", title: `${copy.seo.title} | ${siteConfig.name}`, description: copy.seo.description, images: ["/twitter-image"] },
};

const jsonLd = graph(
  webPageNode({
    url,
    name: `${copy.seo.title} | ${siteConfig.name}`,
    description: copy.seo.description,
    extra: { "@type": "ContactPage", mainEntity: { "@id": ids.organization }, breadcrumb: { "@id": `${url}#breadcrumb` } },
  }),
  breadcrumbNode(
    [
      { name: "Home", url: absoluteUrl("/") },
      { name: "Contact", url },
    ],
    url,
  ),
  faqNode(copy.faqs, url),
);

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHero
          id="contact-page-title"
          crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
          keywordLine={copy.hero.eyebrow}
          headline={copy.hero.headline}
          intro={<p>{copy.hero.intro}</p>}
        />

        {/* Form and contact details */}
        <section id="contact" aria-labelledby="form-title" className="relative pb-14 lg:pb-20">
          <div className="container-x">
            <div className="card overflow-hidden rounded-3xl">
              <div className="grid lg:grid-cols-[1.25fr_0.85fr]">
                <div className="min-w-0 p-6 sm:p-12">
                  <h2 id="form-title" className="font-display text-[26px] font-bold leading-[34px] text-on-surface sm:text-[30px] sm:leading-[38px]">
                    {copy.form.title}
                  </h2>
                  <p className="mb-8 mt-3 max-w-xl text-[16px] leading-[26px] text-text-muted">{copy.form.description}</p>
                  <ContactForm />
                </div>

                <aside className="relative min-w-0 border-t border-border bg-night p-6 sm:p-12 lg:border-l lg:border-t-0">
                  <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
                  <div className="relative">
                    <h2 className="font-display text-[20px] font-semibold leading-7 text-on-surface">{copy.nextSteps.title}</h2>
                    <ol className="mt-6 space-y-6">
                      {copy.nextSteps.items.map((step, i) => (
                        <li key={step.title} className="flex gap-4">
                          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-[13px] font-semibold tabular-nums text-white">
                            {i + 1}
                          </span>
                          <span>
                            <span className="block text-[16px] font-semibold leading-6 text-on-surface">{step.title}</span>
                            <span className="mt-1 block text-[14px] leading-[22px] text-text-muted">{step.text}</span>
                          </span>
                        </li>
                      ))}
                    </ol>

                    <h2 className="mt-12 font-display text-[20px] font-semibold leading-7 text-on-surface">{copy.otherWays.title}</h2>
                    <ul className="mt-5 space-y-3">
                      <ContactRow href={`mailto:${siteConfig.email}`} icon={<Mail className="size-5" />} label="Email us" value={siteConfig.email} />
                      <ContactRow href={siteConfig.url} icon={<Globe className="size-5" />} label="Website" value={siteConfig.domain} />
                    </ul>
                    <p className="mt-3 text-[13px] leading-5 text-secondary">{copy.otherWays.emailHint}</p>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-[52px] items-center gap-3 rounded-full border border-tertiary bg-white px-7 py-3.5 text-[16px] font-semibold leading-6 text-secondary transition-colors hover:border-emerald-500/50 hover:text-emerald-700"
                    >
                      <FaWhatsapp className="size-5 text-emerald-600" />
                      Chat on WhatsApp
                    </a>
                    <p className="mt-3 text-[13px] leading-5 text-secondary">{copy.otherWays.whatsappHint}</p>

                    <p className="mt-8 flex items-center gap-2 text-[14px] leading-5 text-text-muted">
                      <MapPin aria-hidden className="size-4 shrink-0 text-primary" />
                      {copy.otherWays.location}
                    </p>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* Contact FAQs */}
        <section aria-labelledby="contact-faq-title" className="section-y relative">
          <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
            <SectionHeading id="contact-faq-title" title={["Before You", <span key="h" className="text-gradient">Get in Touch.</span>]} />
            <FaqList faqs={copy.faqs} />
          </div>
        </section>

        <CtaBand
          id="contact-cta-title"
          title={copy.bottom.title}
          text={copy.bottom.text}
          primary={{ label: "Explore Our Services", href: "/#services" }}
          secondary={{ label: "See Our Work", href: "/portfolio" }}
        />
      </main>
      <Footer />
      <BackToTop />
      <JsonLd data={jsonLd} />
    </>
  );
}
