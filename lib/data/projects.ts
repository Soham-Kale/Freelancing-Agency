/**
 * SAMPLE PROJECTS — clearly marked placeholders.
 * Replace each entry with a real project (and set placeholder: false) as work is completed.
 * Do not add results or metrics that are not real.
 */
export type ProjectCategory = "Websites" | "Branding" | "Marketing" | "Video";

export type Project = {
  id: string;
  name: string;
  industry: string;
  category: ProjectCategory;
  description: string;
  scope: string[];
  /** Visual style for the generated mockup thumbnail */
  thumb: "site" | "brand" | "campaign" | "reel" | "shop" | "identity";
  hue: string;
  /** Optional live URL. Leave empty until there is a real project link. */
  url?: string;
  placeholder: boolean;
};

export const projectCategories = ["All", "Websites", "Branding", "Marketing", "Video"] as const;

export const projects: Project[] = [
  {
    id: "cafe-website",
    name: "Café Website Concept",
    industry: "Food & Beverage",
    category: "Websites",
    description: "A menu-first website for a neighbourhood café, with online ordering and table booking.",
    scope: ["UX structure", "Website design", "Next.js build"],
    thumb: "site",
    hue: "#8B7CFF",
    placeholder: true,
  },
  {
    id: "fitness-identity",
    name: "Fitness Studio Identity",
    industry: "Health & Fitness",
    category: "Branding",
    description: "Logo, colour system and social templates for a boutique training studio.",
    scope: ["Logo design", "Brand guidelines", "Social templates"],
    thumb: "identity",
    hue: "#C084FC",
    placeholder: true,
  },
  {
    id: "real-estate-campaign",
    name: "Property Launch Campaign",
    industry: "Real Estate",
    category: "Marketing",
    description: "A lead-generation campaign plan across Instagram and Meta ads for a new residential project.",
    scope: ["Campaign strategy", "Ad creatives", "Landing page"],
    thumb: "campaign",
    hue: "#7AA2FF",
    placeholder: true,
  },
  {
    id: "fashion-reels",
    name: "Fashion Label Reels",
    industry: "Fashion & Apparel",
    category: "Video",
    description: "A monthly set of short-form reels introducing new collections and styling ideas.",
    scope: ["Reel editing", "Motion titles", "Content calendar"],
    thumb: "reel",
    hue: "#F472B6",
    placeholder: true,
  },
  {
    id: "jewellery-store",
    name: "Jewellery Online Store",
    industry: "Retail & E-commerce",
    category: "Websites",
    description: "An e-commerce storefront with collection pages, product zoom and WhatsApp enquiries.",
    scope: ["E-commerce design", "Development", "On-page SEO"],
    thumb: "shop",
    hue: "#A5B4FC",
    placeholder: true,
  },
  {
    id: "clinic-brand",
    name: "Dental Clinic Rebrand",
    industry: "Healthcare",
    category: "Branding",
    description: "A calmer, more modern identity for a family dental clinic, applied across signage and print.",
    scope: ["Brand identity", "Print materials", "Signage"],
    thumb: "brand",
    hue: "#5EC8F2",
    placeholder: true,
  },
];
