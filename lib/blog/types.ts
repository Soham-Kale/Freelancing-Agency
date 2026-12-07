import type { ServiceId } from "@/lib/data/services";
import type { Faq } from "@/lib/data/service-pages";

/**
 * Blog content model.
 *
 * Articles live as typed files in content/blog/<slug>.ts and are registered in lib/blog/posts.ts.
 * Text fields support two inline marks, so links stay in the copy where they read naturally:
 *   [descriptive anchor text](/services/website-design)   internal or external link
 *   **important phrase**                                    bold
 */

export type CategoryId =
  | "video-editing"
  | "graphic-design"
  | "website-development"
  | "digital-marketing"
  | "seo"
  | "app-development"
  | "agency-insights";

export type SearchIntent = "informational" | "commercial" | "comparison" | "transactional";

export type Block =
  /** Paragraph */
  | { type: "p"; text: string }
  /** Section heading. `id` becomes the anchor used by the table of contents. */
  | { type: "h2"; id: string; text: string }
  /** Sub-heading inside a section (listed under its H2 in the table of contents) */
  | { type: "h3"; id: string; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  /** Comparison or pricing table. Put "Estimate" wording in the caption or note when figures are not quotes. */
  | { type: "table"; caption: string; columns: string[]; rows: string[][]; note?: string }
  /** Highlighted box. "estimate" is for any price or number that is not a firm, sourced figure. */
  | { type: "callout"; variant: "tip" | "note" | "estimate"; title: string; text: string }
  /** Short list of takeaways shown in a tinted panel */
  | { type: "takeaways"; title?: string; items: string[] };

export type Source = {
  title: string;
  publisher: string;
  url: string;
};

export type Post = {
  slug: string;
  /** "published" posts go live on or after publishedAt. Drafts never appear in production. */
  status: "published" | "draft";
  /** ISO date (YYYY-MM-DD) */
  publishedAt: string;
  /** ISO date of the last meaningful content update */
  updatedAt?: string;

  /** The page's single H1 */
  title: string;
  /** <title>, about 50–60 characters, without the brand (the layout adds " | Freelancing Agency") */
  metaTitle: string;
  /** Meta description, about 140–160 characters */
  metaDescription: string;
  /** One or two sentences for cards and the RSS feed */
  excerpt: string;

  category: CategoryId;
  tags: string[];
  /** The service page this article supports. Every article links to at least this one. */
  service: ServiceId;

  /** Planning fields: kept with the article so the next month's plan can check for overlap. */
  seo: {
    primaryKeyword: string;
    secondaryKeywords: string[];
    searchIntent: SearchIntent;
    audience: string;
  };

  author: string;
  cover: {
    /** Image shown on cards and at the top of the article (WebP or AVIF in /public) */
    image: string;
    alt: string;
    /** Brief for a custom featured image, for when one is commissioned */
    suggestion: string;
  };

  /** Opening paragraphs under the H1 */
  intro: string[];
  body: Block[];
  faqs: Faq[];
  sources?: Source[];
  cta: { title: string; text: string; label: string };
  /** Hand-picked related posts (slugs). Filled up automatically from the same category when short. */
  related?: string[];
  /** Pin to the featured slot on /blog */
  featured?: boolean;
};
