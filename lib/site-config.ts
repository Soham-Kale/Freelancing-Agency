/**
 * Single source of truth for business details.
 * Replace the placeholder values (marked TODO) once the real details are ready.
 */
export const siteConfig = {
  name: "Freelancing Agency",
  shortName: "FA",
  url: "https://freelancingagency.in",
  domain: "freelancingagency.in",
  email: "freelancingagency2026@gmail.com",
  tagline: "Creative Minds. Smart Strategy. Powerful Execution.",
  /** Brand line and pillars from the brand banner */
  slogan: "Your Vision, Our Expertise",
  pillars: ["Idea", "Design", "Develop", "Grow"],
  headline: "Your One-Stop Digital Growth Partner",
  description:
    "Freelancing Agency provides video editing, graphic design, digital marketing, website development, SEO optimization, and app development services to help businesses grow.",
  seoTitle: "Freelancing Agency | Creative, Digital Marketing & Technology Solutions",

  // TODO: replace with the agency WhatsApp number (country code + number, digits only)
  whatsappNumber: "910000000000",
  whatsappMessage: "Hi Freelancing Agency, I'd like to discuss a project.",

  // TODO: replace with real profile URLs. Empty strings are hidden automatically.
  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    linkedin: "https://linkedin.com/",
    x: "https://x.com/",
  },

  /** Placeholder testimonials always show while developing (npm run dev).
   *  On the live site they stay hidden until this is true and real reviews are in lib/data/testimonials.ts. */
  showTestimonials: false,

  /** Budget options shown in the contact form */
  budgets: [
    "Under ₹25,000",
    "₹25,000 – ₹75,000",
    "₹75,000 – ₹2,00,000",
    "₹2,00,000+",
    "Not sure yet",
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.whatsappMessage,
)}`;
