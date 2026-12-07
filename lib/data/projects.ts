/**
 * SAMPLE PROJECTS: clearly marked placeholders.
 * Replace each entry with a real project (and set placeholder: false) as work is completed.
 * Never add clients, results or metrics that are not real. Leave `outcome` empty until a result is verified.
 * Copy source: docs/content/COPY-DECK.md, section 8.
 */
import type { ServiceId } from "@/lib/data/services";

export type ProjectCategory = "Websites" | "Branding" | "Marketing" | "Video";

export type Project = {
  id: string;
  name: string;
  industry: string;
  category: ProjectCategory;
  description: string;
  /** The Challenge: the business problem (for samples, the concept brief) */
  challenge: string;
  /** Our Solution: what the team did and why */
  solution: string;
  /** Services delivered */
  scope: string[];
  /** Service pages to link from the case study */
  services: ServiceId[];
  /** The Outcome: real, verified results only. Leave undefined for samples and unconfirmed projects. */
  outcome?: string;
  /** 3D preview image (public/images/work). Swap for real screenshots when the project is live. */
  image: string;
  /** Optional live URL. Leave empty until there is a real project link. */
  url?: string;
  placeholder: boolean;
};

export const projectCategories = ["All", "Websites", "Branding", "Marketing", "Video"] as const;

/** Category descriptions shown on /portfolio */
export const categoryDescriptions: Record<ProjectCategory, string> = {
  Websites: "Business websites, landing pages, online stores and web apps designed to be clear, fast and easy to act on.",
  Branding: "Logos, identities and brand systems that make a business recognisable and consistent.",
  Marketing: "Campaigns, creatives and landing pages planned around a clear goal and audience.",
  Video: "Reels, YouTube videos, promos and brand films edited for attention and platform.",
};

/** Shown in place of an outcome on sample concepts */
export const sampleOutcomeNote =
  "Sample concept. Client results will be shared here once a live project is published.";

export const projects: Project[] = [
  {
    id: "cafe-website",
    name: "Café Website Concept",
    industry: "Food & Beverage",
    category: "Websites",
    description: "A menu-first website for a neighbourhood café, with online ordering and table booking.",
    challenge: "A neighbourhood café wants regulars to check the menu, order ahead and book tables from their phones.",
    solution: "A menu-first, mobile-first site with online ordering and table booking one tap away.",
    scope: ["UX structure", "Website design", "Next.js build"],
    services: ["web", "design"],
    image: "/images/work/cafe-website.webp",
    placeholder: true,
  },
  {
    id: "fitness-identity",
    name: "Fitness Studio Identity",
    industry: "Health & Fitness",
    category: "Branding",
    description: "Logo, colour system and social templates for a boutique training studio.",
    challenge: "A boutique training studio needs an identity that feels energetic but premium.",
    solution: "A bold logo, colour system and social templates the studio team can use every week.",
    scope: ["Logo design", "Brand guidelines", "Social templates"],
    services: ["design"],
    image: "/images/work/fitness-identity.webp",
    placeholder: true,
  },
  {
    id: "real-estate-campaign",
    name: "Property Launch Campaign",
    industry: "Real Estate",
    category: "Marketing",
    description: "A lead-generation campaign plan across Instagram and Meta ads for a new residential project.",
    challenge: "A new residential project needs qualified enquiries before launch.",
    solution: "Targeted Meta and Instagram campaigns with matching creatives and a focused landing page.",
    scope: ["Campaign strategy", "Ad creatives", "Landing page"],
    services: ["marketing", "design", "web"],
    image: "/images/work/property-campaign.webp",
    placeholder: true,
  },
  {
    id: "fashion-reels",
    name: "Fashion Label Reels",
    industry: "Fashion & Apparel",
    category: "Video",
    description: "A monthly set of short-form reels introducing new collections and styling ideas.",
    challenge: "A fashion label wants to show new collections in a way that suits short-form feeds.",
    solution: "A monthly set of reels with consistent titles, pacing and styling ideas.",
    scope: ["Reel editing", "Motion titles", "Content calendar"],
    services: ["video", "marketing"],
    image: "/images/work/fashion-reels.webp",
    placeholder: true,
  },
  {
    id: "jewellery-store",
    name: "Jewellery Online Store",
    industry: "Retail & E-commerce",
    category: "Websites",
    description: "An e-commerce storefront with collection pages, product zoom and WhatsApp enquiries.",
    challenge: "A jewellery retailer wants to sell online while keeping a personal touch.",
    solution: "An online store with collection pages, product zoom and WhatsApp enquiries.",
    scope: ["E-commerce design", "Development", "On-page SEO"],
    services: ["web", "seo"],
    image: "/images/work/jewellery-store.webp",
    placeholder: true,
  },
  {
    id: "clinic-brand",
    name: "Dental Clinic Rebrand",
    industry: "Healthcare",
    category: "Branding",
    description: "A calmer, more modern identity for a family dental clinic, applied across signage and print.",
    challenge: "A family dental clinic looks dated and clinical.",
    solution: "A calmer, modern identity applied across signage and print materials.",
    scope: ["Brand identity", "Print materials", "Signage"],
    services: ["design"],
    image: "/images/work/dental-clinic.webp",
    placeholder: true,
  },
];
