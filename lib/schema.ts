import { services, type Service } from "@/lib/data/services";
import { servicePages, type Faq } from "@/lib/data/service-pages";
import { absoluteUrl, hasRealPhone, siteConfig, socialProfiles } from "@/lib/site-config";

/** Stable @id values so every page's JSON-LD points at the same entities. */
export const ids = {
  organization: absoluteUrl("/#organization"),
  website: absoluteUrl("/#website"),
  logo: absoluteUrl("/#logo"),
};

const serviceUrl = (s: Service) => absoluteUrl(`/services/${s.slug}`);

function postalAddress() {
  const a = siteConfig.address;
  if (!a.addressLocality) return undefined;
  return {
    "@type": "PostalAddress",
    streetAddress: a.streetAddress || undefined,
    addressLocality: a.addressLocality,
    addressRegion: a.addressRegion || undefined,
    postalCode: a.postalCode || undefined,
    addressCountry: a.addressCountry,
  };
}

/** The agency itself: an Organization and a ProfessionalService (a LocalBusiness type). */
export function organizationNode() {
  const address = postalAddress();
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ids.organization,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: absoluteUrl("/"),
    description: siteConfig.longDescription,
    slogan: siteConfig.slogan,
    email: siteConfig.email,
    ...(hasRealPhone && { telephone: `+${siteConfig.whatsappNumber}` }),
    logo: {
      "@type": "ImageObject",
      "@id": ids.logo,
      url: absoluteUrl("/logo/fa-app-icon.svg"),
      caption: siteConfig.name,
    },
    image: absoluteUrl("/images/hero/desk-og.jpg"),
    ...(address && { address }),
    areaServed: [
      { "@type": "Country", name: siteConfig.country },
      { "@type": "Place", name: "Worldwide" },
    ],
    knowsAbout: [
      "Freelancing",
      "Video editing",
      "Website design",
      "Web development",
      "Digital marketing",
      "Social media marketing",
      "Graphic design",
      "Search engine optimization",
      "Mobile app development",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.email,
      ...(hasRealPhone && { telephone: `+${siteConfig.whatsappNumber}` }),
      availableLanguage: ["English"],
      areaServed: "IN",
    },
    ...(socialProfiles.length > 0 && { sameAs: socialProfiles }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Freelancing Agency services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@id": `${serviceUrl(s)}#service` },
      })),
    },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: absoluteUrl("/"),
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": ids.organization },
  };
}

export function serviceNode(s: Service) {
  const page = servicePages[s.id];
  return {
    "@type": "Service",
    "@id": `${serviceUrl(s)}#service`,
    name: s.title,
    serviceType: s.title,
    description: page.metaDescription,
    url: serviceUrl(s),
    image: absoluteUrl(s.image),
    provider: { "@id": ids.organization },
    areaServed: { "@type": "Country", name: siteConfig.country },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: s.title,
      itemListElement: s.items.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item },
      })),
    },
  };
}

export function faqNode(faqs: Faq[], pageUrl: string) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbNode(items: { name: string; url: string }[], pageUrl: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function webPageNode({
  url,
  name,
  description,
  extra,
}: {
  url: string;
  name: string;
  description: string;
  extra?: Record<string, unknown>;
}) {
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: siteConfig.language,
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.organization },
    ...extra,
  };
}

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/* ---------- Blog ---------- */

export const blogUrl = absoluteUrl("/blog");

/** The blog itself, published by the agency. */
export function blogNode(posts: { url: string; headline: string }[]) {
  return {
    "@type": "Blog",
    "@id": `${blogUrl}#blog`,
    url: blogUrl,
    name: `${siteConfig.name} Blog`,
    description:
      "Guides on website development, SEO, video editing, graphic design, digital marketing and app development for startups and small businesses in India.",
    inLanguage: siteConfig.language,
    isPartOf: { "@id": ids.website },
    publisher: { "@id": ids.organization },
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", "@id": `${p.url}#article`, url: p.url, headline: p.headline })),
  };
}

export function blogPostingNode({
  url,
  headline,
  description,
  images,
  datePublished,
  dateModified,
  author,
  section,
  keywords,
  wordCount,
  serviceSlug,
}: {
  url: string;
  headline: string;
  description: string;
  images: string[];
  datePublished: string;
  dateModified: string;
  author: { kind: "Person" | "Organization"; name: string; url?: string };
  section: string;
  keywords: string[];
  wordCount: number;
  serviceSlug: string;
}) {
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@id": `${blogUrl}#blog` },
    headline,
    description,
    image: images,
    datePublished,
    dateModified,
    author:
      author.kind === "Organization"
        ? { "@type": "Organization", "@id": ids.organization, name: author.name, url: absoluteUrl("/") }
        : { "@type": "Person", name: author.name, ...(author.url && { url: author.url }) },
    publisher: { "@id": ids.organization },
    articleSection: section,
    keywords: keywords.join(", "),
    wordCount,
    inLanguage: siteConfig.language,
    about: { "@id": `${absoluteUrl(`/services/${serviceSlug}`)}#service` },
  };
}
