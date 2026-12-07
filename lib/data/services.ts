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

/** Copy source: docs/content/COPY-DECK.md, sections 5.3 and 7. */
export type Service = {
  id: ServiceId;
  /** URL of the service's own page: /services/<slug> */
  slug: string;
  number: string;
  title: string;
  /** Short label for the hero tiles */
  short: string;
  /** The service name as it reads mid-sentence ("Need help with video editing?") */
  inSentence: string;
  /** Label for buttons that open the contact form with this service selected */
  enquireLabel: string;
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
    inSentence: "video editing",
    enquireLabel: "Discuss a Video Project",
    summary: "Raw footage shaped into clear, engaging stories for social media, YouTube and your brand.",
    items: [
      "Reels and shorts",
      "YouTube video editing",
      "Promotional videos",
      "Corporate videos",
      "Motion graphics",
      "Brand storytelling",
    ],
    icon: Clapperboard,
    accent: "#4F46E5",
    image: "/images/services/video-editing.webp",
  },
  {
    id: "design",
    slug: "graphic-design",
    number: "02",
    title: "Graphic Design",
    short: "Graphic Design",
    inSentence: "graphic design",
    enquireLabel: "Discuss a Design Project",
    summary: "Visual identities and everyday creatives that make your brand recognisable wherever it appears.",
    items: [
      "Brand identity",
      "Logo design",
      "Social media creatives",
      "Marketing materials",
      "Brochures and banners",
      "Creative visual design",
    ],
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
    inSentence: "digital marketing",
    enquireLabel: "Discuss a Marketing Project",
    summary: "Campaigns planned around who your customers are, where they spend time and what you want them to do.",
    items: [
      "Marketing strategy",
      "Social media marketing",
      "Campaign planning",
      "Audience targeting",
      "Lead generation",
      "Brand awareness",
    ],
    icon: Megaphone,
    accent: "#16A34A",
    image: "/images/services/digital-marketing.webp",
  },
  {
    id: "web",
    slug: "website-design",
    number: "04",
    title: "Website Design & Development",
    short: "Websites",
    inSentence: "website design and development",
    enquireLabel: "Discuss a Website Project",
    summary: "Modern, responsive websites that look good, load fast and make it easy for visitors to get in touch.",
    items: [
      "Business websites",
      "Landing pages",
      "E-commerce websites",
      "Custom web applications",
      "UI/UX design",
      "Responsive development",
      "Website optimisation",
    ],
    icon: CodeXml,
    accent: "#0284C7",
    image: "/images/services/web-development.webp",
  },
  {
    id: "seo",
    slug: "seo-services",
    number: "05",
    title: "SEO",
    short: "SEO",
    inSentence: "SEO",
    enquireLabel: "Discuss an SEO Project",
    summary: "Technical, on-page and content work that helps the right people find you through search.",
    items: [
      "Technical SEO",
      "On-page SEO",
      "Off-page SEO",
      "Keyword research",
      "Content optimisation",
      "Local SEO",
      "Performance monitoring",
    ],
    icon: Rocket,
    accent: "#DB2777",
    image: "/images/services/seo.webp",
  },
  {
    id: "app",
    slug: "app-development",
    number: "06",
    title: "App Development",
    short: "Apps",
    inSentence: "app development",
    enquireLabel: "Discuss an App Project",
    summary: "Android and iOS apps designed around your users and built to fit how your business works.",
    items: [
      "Android apps",
      "iOS apps",
      "Cross-platform development",
      "React Native apps",
      "UI/UX design",
      "API integration",
      "App maintenance",
    ],
    icon: Smartphone,
    accent: "#0D9488",
    image: "/images/services/app-development.webp",
  },
];
