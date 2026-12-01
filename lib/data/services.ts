import {
  Clapperboard,
  PenTool,
  Megaphone,
  CodeXml,
  SearchCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type ServiceId = "video" | "design" | "marketing" | "web" | "seo" | "app";

export type Service = {
  id: ServiceId;
  number: string;
  title: string;
  summary: string;
  items: string[];
  icon: LucideIcon;
  /** Each service gets its own accent within the violet family */
  accent: string;
  /** 3D illustration shown in the service detail panel (public/images/services) */
  image: string;
};

export const services: Service[] = [
  {
    id: "video",
    number: "01",
    title: "Video Editing",
    summary: "Short-form and brand videos cut for attention, pacing and platform.",
    items: ["Reels & short-form content", "Promotional videos", "Brand videos", "Social media content", "Motion graphics"],
    icon: Clapperboard,
    accent: "#F472B6",
    image: "/images/services/video-editing.webp",
  },
  {
    id: "design",
    number: "02",
    title: "Graphic Designing",
    summary: "Identities and creatives that make your brand recognisable everywhere it appears.",
    items: ["Brand identity", "Logo design", "Social media creatives", "Marketing materials", "Creative advertisements"],
    icon: PenTool,
    accent: "#C084FC",
    image: "/images/services/graphic-design.webp",
  },
  {
    id: "marketing",
    number: "03",
    title: "Digital Marketing",
    summary: "Campaigns planned around your audience, budget and the numbers that matter.",
    items: ["Social media marketing", "Campaign strategy", "Paid advertising", "Audience growth", "Content strategy"],
    icon: Megaphone,
    accent: "#8B7CFF",
    image: "/images/services/digital-marketing.webp",
  },
  {
    id: "web",
    number: "04",
    title: "Website Design & Development",
    summary: "Fast, responsive websites that explain what you do and turn visits into enquiries.",
    items: ["Business websites", "Landing pages", "E-commerce websites", "Responsive web design", "Next.js development"],
    icon: CodeXml,
    accent: "#7AA2FF",
    image: "/images/services/web-development.webp",
  },
  {
    id: "seo",
    number: "05",
    title: "SEO Optimization",
    summary: "Technical and on-page work that helps the right people find you on search.",
    items: ["On-page SEO", "Technical SEO", "Keyword research", "Website performance", "Search visibility"],
    icon: SearchCheck,
    accent: "#5EC8F2",
    image: "/images/services/seo.webp",
  },
  {
    id: "app",
    number: "06",
    title: "App Development",
    summary: "Mobile apps designed and built for both platforms from a single codebase.",
    items: ["Android & iOS applications", "React Native development", "UI/UX design", "Custom app solutions"],
    icon: Smartphone,
    accent: "#A5B4FC",
    image: "/images/services/app-development.webp",
  },
];
