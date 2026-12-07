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
  /** Meta description (~150 characters): leads with the brand keyword, then the priority services. */
  description:
    "Freelancing Agency is a freelance digital agency for video editing, website design, digital marketing, SEO and app development. Get a quote today.",
  /** Homepage <title> (~60 characters): "freelancing" + "agency" first, then the priority services. */
  seoTitle: "Freelancing Agency | Video Editing, Website Design & Marketing",
  /** Longer description used in structured data and llms.txt */
  longDescription:
    "Freelancing Agency is a team of freelance creatives and developers working as one agency. We offer video editing, graphic design, website design and development, digital marketing, SEO and mobile app development for startups and growing businesses in India and worldwide.",
  locale: "en_IN",
  language: "en-IN",
  country: "India",

  /** Optional business address. Fill these in once there is a real address: they are added to the
   *  structured data automatically and help Google show the business in local results.
   *  Leave empty strings if the agency is online only. */
  address: {
    streetAddress: "",
    addressLocality: "", // city, e.g. "Pune"
    addressRegion: "", // state, e.g. "Maharashtra"
    postalCode: "",
    addressCountry: "IN",
  },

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

/** Section links. Rendered as "/#section" so they also work from the service pages. */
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

/** Social profiles that point at a real page (not just a platform's homepage). Used for schema "sameAs". */
export const socialProfiles = Object.values(siteConfig.socials as Record<string, string>).filter((u) => {
  try {
    return u !== "" && new URL(u).pathname.replace(/\/+$/, "") !== "";
  } catch {
    return false;
  }
});

/** True once the WhatsApp number has been replaced with a real one. */
export const hasRealPhone = !/^\d{2}0+$/.test(siteConfig.whatsappNumber);

/** Builds an absolute URL on the site from a path such as "/services/video-editing". */
export const absoluteUrl = (path = "/") => new URL(path, siteConfig.url).toString();
