import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Services } from "@/sections/Services";
import { WhyUs } from "@/sections/WhyUs";
import { Process } from "@/sections/Process";
import { Work } from "@/sections/Work";
import { Testimonials } from "@/sections/Testimonials";
import { BlogHighlights } from "@/sections/BlogHighlights";
import { FAQ } from "@/sections/FAQ";
import { Contact } from "@/sections/Contact";
import { services } from "@/lib/data/services";
import { homeFaqs } from "@/lib/data/service-pages";
import { faqNode, graph, serviceNode, webPageNode } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const homeUrl = absoluteUrl("/");

const jsonLd = graph(
  webPageNode({
    url: homeUrl,
    name: siteConfig.seoTitle,
    description: siteConfig.description,
    extra: { primaryImageOfPage: absoluteUrl("/images/hero/desk-og.jpg") },
  }),
  ...services.map(serviceNode),
  faqNode(homeFaqs, homeUrl),
);

/** Section order follows the copy deck (docs/content/COPY-DECK.md, section 5). */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Process />
        <Work />
        <Testimonials />
        <BlogHighlights />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <JsonLd data={jsonLd} />
    </>
  );
}
