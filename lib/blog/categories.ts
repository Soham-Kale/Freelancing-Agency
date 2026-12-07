import type { ServiceId } from "@/lib/data/services";
import type { CategoryId } from "@/lib/blog/types";

export type Category = {
  id: CategoryId;
  name: string;
  /** Used on /blog/category/<id> */
  title: string;
  description: string;
  /** Service page the category's hub links to (none for agency-wide topics) */
  service?: ServiceId;
  accent: string;
};

export const categories: Category[] = [
  {
    id: "website-development",
    name: "Websites",
    title: "Website Design & Development Articles",
    description: "Costs, platforms and features to plan a business website that brings in enquiries.",
    service: "web",
    accent: "#0284C7",
  },
  {
    id: "seo",
    name: "SEO",
    title: "SEO Guides for Indian Businesses",
    description: "Practical search engine optimisation for startups and local businesses, without ranking promises.",
    service: "seo",
    accent: "#DB2777",
  },
  {
    id: "video-editing",
    name: "Video",
    title: "Video Editing & Video Marketing Articles",
    description: "Formats, styles and workflows for business video on Instagram, YouTube and ads.",
    service: "video",
    accent: "#4F46E5",
  },
  {
    id: "graphic-design",
    name: "Design",
    title: "Graphic Design & Branding Articles",
    description: "Logos, brand identity and creatives that make a young business look established.",
    service: "design",
    accent: "#D97706",
  },
  {
    id: "digital-marketing",
    name: "Marketing",
    title: "Digital Marketing Articles",
    description: "Lead generation, social media and paid ads planned around a small-business budget.",
    service: "marketing",
    accent: "#16A34A",
  },
  {
    id: "app-development",
    name: "Apps",
    title: "Mobile App Development Articles",
    description: "Costs, frameworks and planning for turning a business idea into an Android and iOS app.",
    service: "app",
    accent: "#0D9488",
  },
  {
    id: "agency-insights",
    name: "Agency Insights",
    title: "Hiring a Digital Agency: Guides & Comparisons",
    description: "How to choose, brief and work with freelancers and agencies for your digital projects.",
    accent: "#4F46E5",
  },
];

export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
