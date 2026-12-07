import {
  Clapperboard,
  PenTool,
  Megaphone,
  CodeXml,
  Rocket,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type ServiceId = "video" | "design" | "marketing" | "web" | "seo" | "app";

export type Service = {
  id: ServiceId;
  /** URL of the service's own page: /services/<slug> */
  slug: string;
  number: string;
  title: string;
  /** Short label for the hero tiles */
  short: string;
  summary: string;
  items: string[];
  icon: LucideIcon;
  /** Accent per service (600-level tones that read on white) */
  accent: string;
  /** 3D illustration shown in the service detail panel (public/images/services) */
  image: string;
};

export const services: Service[] = [
  {
    id: "video",
    slug: "video-editing",
    number: "01",
    title: "Video Editing",
    short: "Video Editing",
    summary: "Short-form and brand videos cut for attention, pacing and platform.",
    items: ["Reels & short-form content", "Promotional videos", "Brand videos", "Social media content", "Motion graphics"],
    icon: Clapperboard,
    accent: "#4F46E5",
    image: "/images/services/video-editing.webp",
  },
  {
    id: "design",
    slug: "graphic-design",
    number: "02",
    title: "Graphic Designing",
    short: "Graphic Designing",
    summary: "Identities and creatives that make your brand recognisable everywhere it appears.",
    items: ["Brand identity", "Logo design", "Social media creatives", "Marketing materials", "Creative advertisements"],
    icon: PenTool,
    accent: "#D97706",
    image: "/images/services/graphic-design.webp",
  },
  {
    id: "marketing",
    slug: "digital-marketing",
    number: "03",
    title: "Digital Marketing",
    short: "Marketing",
    summary: "Campaigns planned around your audience, budget and the numbers that matter.",
    items: ["Social media marketing", "Campaign strategy", "Paid advertising", "Audience growth", "Content strategy"],
    icon: Megaphone,
    accent: "#16A34A",
    image: "/images/services/digital-marketing.webp",
  },
  {
    id: "web",
    slug: "website-design",
    number: "04",
    title: "Website Design & Development",
    short: "Website Design",
    summary: "Fast, responsive websites that explain what you do and turn visits into enquiries.",
    items: ["Business websites", "Landing pages", "E-commerce websites", "Responsive web design", "Next.js development"],
    icon: CodeXml,
    accent: "#0284C7",
    image: "/images/services/web-development.webp",
  },
  {
    id: "seo",
    slug: "seo-services",
    number: "05",
    title: "SEO Optimization",
    short: "SEO Optimization",
    summary: "Technical and on-page work that helps the right people find you on search.",
    items: ["On-page SEO", "Technical SEO", "Keyword research", "Website performance", "Search visibility"],
    icon: Rocket,
    accent: "#DB2777",
    image: "/images/services/seo.webp",
  },
  {
    id: "app",
    slug: "app-development",
    number: "06",
    title: "App Development",
    short: "App Development",
    summary: "Mobile apps designed and built for both platforms from a single codebase.",
    items: ["Android & iOS applications", "React Native development", "UI/UX design", "Custom app solutions"],
    icon: Smartphone,
    accent: "#0D9488",
    image: "/images/services/app-development.webp",
  },
];
