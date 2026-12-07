import type { ServiceId } from "@/lib/data/services";

export type Faq = { q: string; a: string };

/** Search-focused copy for each service page (/services/<slug>). */
export type ServicePage = {
  /** <title>, kept near 60 characters */
  metaTitle: string;
  /** Meta description, kept near 150 characters */
  metaDescription: string;
  /** The page's single H1 */
  h1: string;
  /** Opening paragraphs under the H1 */
  intro: string[];
  /** Who the service is for */
  idealFor: string[];
  faqs: Faq[];
};

export const servicePages: Record<ServiceId, ServicePage> = {
  video: {
    metaTitle: "Video Editing Services for Reels, Ads & YouTube",
    metaDescription:
      "Freelance video editing services from Freelancing Agency: Instagram reels, YouTube videos, promotional ads, brand films and motion graphics, delivered on time.",
    h1: "Video Editing Services",
    intro: [
      "Freelancing Agency edits short-form and long-form video for brands, creators and businesses. We cut reels, YouTube videos, product promos and brand films for pacing, clarity and the platform they will run on, so viewers keep watching and take the next step.",
      "You send raw footage, a brief or a reference, and our freelance video editors handle the rest: story structure, cuts, colour correction, captions, sound design, motion graphics and exports in the sizes each platform needs.",
    ],
    idealFor: [
      "Brands that post reels and shorts every week",
      "YouTubers and creators who need a reliable editor",
      "Businesses launching a product or running video ads",
      "Agencies that need white-label video editing support",
    ],
    faqs: [
      {
        q: "What kind of videos do you edit?",
        a: "We edit Instagram reels, YouTube Shorts, YouTube videos, promotional and ad videos, brand films, event highlights, podcasts and explainer videos with motion graphics.",
      },
      {
        q: "How long does video editing take?",
        a: "Most short-form edits are delivered within 24 to 72 hours. Longer YouTube or brand videos usually take three to seven working days, depending on footage length and revisions.",
      },
      {
        q: "Can I hire you for monthly video editing?",
        a: "Yes. Many clients book a monthly package of reels or videos so they post consistently without hiring a full-time editor.",
      },
    ],
  },
  design: {
    metaTitle: "Graphic Design & Logo Design Services",
    metaDescription:
      "Graphic design services from Freelancing Agency: logo design, brand identity, social media creatives, ads and marketing materials that make your brand stand out.",
    h1: "Graphic Design Services",
    intro: [
      "Good design makes a business look trustworthy before anyone reads a word. Freelancing Agency designs logos, brand identities, social media creatives, ads and print materials that look consistent everywhere your customers meet you.",
      "Our freelance graphic designers start from your audience and goals, share concepts early, and deliver ready-to-use files for web, social and print, along with simple brand guidelines so your team can stay on-brand.",
    ],
    idealFor: [
      "New businesses that need a logo and brand identity",
      "Brands refreshing an outdated look",
      "Teams that need a steady flow of social media creatives",
      "Marketing campaigns that need ads, banners and brochures",
    ],
    faqs: [
      {
        q: "What is included in a brand identity package?",
        a: "A typical package includes a logo with variations, a colour palette, typography, social media templates and a short brand guide that explains how to use them.",
      },
      {
        q: "How many logo concepts will I see?",
        a: "We usually present two to three logo directions, then refine the one you choose through agreed revision rounds.",
      },
      {
        q: "Do I get the source files?",
        a: "Yes. You receive final files in the formats you need, such as SVG, PNG and PDF, plus the editable source files once the project is complete.",
      },
    ],
  },
  marketing: {
    metaTitle: "Digital Marketing Agency for Social Media & Ads",
    metaDescription:
      "Digital marketing services from Freelancing Agency: social media marketing, paid ads on Meta and Google, content strategy and campaigns that bring real enquiries.",
    h1: "Digital Marketing Services",
    intro: [
      "Freelancing Agency plans and runs digital marketing that is measured by enquiries and sales, not just likes. We handle social media marketing, paid advertising on Meta and Google, content strategy and campaign reporting for growing businesses.",
      "Every campaign starts with your audience, budget and goal. We build the content and ads, track what works, and send clear reports in plain language so you always know where your marketing budget goes.",
    ],
    idealFor: [
      "Local businesses that want more leads and walk-ins",
      "Online stores that want to grow sales with ads",
      "Brands that need a consistent social media presence",
      "Startups launching a new product or service",
    ],
    faqs: [
      {
        q: "Which platforms do you run ads on?",
        a: "We run campaigns on Instagram and Facebook (Meta Ads), Google Search and YouTube, and LinkedIn for B2B audiences, based on where your customers spend time.",
      },
      {
        q: "What budget do I need for digital marketing?",
        a: "You can start with a modest monthly ad budget. We recommend a starting amount after looking at your goals, market and the cost of reaching your audience.",
      },
      {
        q: "How do you report results?",
        a: "You get a regular report that shows reach, clicks, leads, cost per lead and what we will change next, written in plain language.",
      },
    ],
  },
  web: {
    metaTitle: "Website Design & Development Services",
    metaDescription:
      "Website design and development from Freelancing Agency: fast, mobile-friendly business websites, landing pages and e-commerce stores built to turn visits into leads.",
    h1: "Website Design & Development Services",
    intro: [
      "Your website is often the first place a customer decides whether to trust you. Freelancing Agency designs and develops fast, mobile-friendly websites that explain what you do clearly and turn visitors into enquiries.",
      "We design business websites, landing pages and e-commerce stores, build them with modern tools such as Next.js, and set up the basics that matter after launch: speed, on-page SEO, analytics and contact forms that reach your inbox.",
    ],
    idealFor: [
      "Businesses that need their first professional website",
      "Companies replacing a slow or outdated website",
      "Campaigns that need a high-converting landing page",
      "Brands that want to sell products online",
    ],
    faqs: [
      {
        q: "How long does it take to design and build a website?",
        a: "A landing page usually takes one to two weeks, and a multi-page business website takes three to six weeks, depending on content and revisions.",
      },
      {
        q: "Will my website work on mobile phones?",
        a: "Yes. Every website we build is responsive, tested on phones, tablets and desktops, and optimised for fast loading and Core Web Vitals.",
      },
      {
        q: "Is SEO included with website design?",
        a: "Every site ships with on-page SEO basics: page titles, meta descriptions, structured data, a sitemap and fast performance. Ongoing SEO is available as a separate service.",
      },
    ],
  },
  seo: {
    metaTitle: "SEO Services to Rank Higher on Google",
    metaDescription:
      "SEO services from Freelancing Agency: technical SEO, on-page optimisation, keyword research and website performance work that helps the right customers find you.",
    h1: "SEO Services",
    intro: [
      "Search engine optimisation helps customers find you at the moment they are looking for what you offer. Freelancing Agency improves the technical health, content and performance of your website so it can rank for the searches that matter to your business.",
      "We start with an audit and keyword research, fix technical issues, optimise your pages and structured data, improve speed, and set up Google Search Console and Google Business Profile so you can see your progress.",
    ],
    idealFor: [
      "Businesses that get little traffic from Google",
      "Local businesses that want to appear in Google Maps results",
      "Websites that lost rankings after a redesign",
      "Online stores that want more organic sales",
    ],
    faqs: [
      {
        q: "How long does SEO take to show results?",
        a: "Technical fixes can help within weeks, but steady ranking improvements usually take three to six months, depending on competition and how much content and authority the site has.",
      },
      {
        q: "Can you guarantee a number one ranking on Google?",
        a: "No honest SEO provider can guarantee a specific ranking, because Google decides rankings. We focus on the work that improves your chances and report progress openly.",
      },
      {
        q: "Do you offer local SEO?",
        a: "Yes. We optimise your Google Business Profile, local pages and citations so you appear for searches in your city and on Google Maps.",
      },
    ],
  },
  app: {
    metaTitle: "Mobile App Development for Android & iOS",
    metaDescription:
      "App development services from Freelancing Agency: Android and iOS apps built with React Native, UI/UX design and custom app solutions for startups and businesses.",
    h1: "Mobile App Development Services",
    intro: [
      "Freelancing Agency designs and builds mobile apps for Android and iOS from a single codebase with React Native, which keeps development faster and more affordable than building two separate apps.",
      "We cover the whole journey: UX research and UI design, development, testing, publishing on the Play Store and App Store, and support after launch as your users grow.",
    ],
    idealFor: [
      "Startups building a first version (MVP) of their app",
      "Businesses that want a customer or booking app",
      "Companies turning an existing website into an app",
      "Teams that need UI/UX design for an existing app",
    ],
    faqs: [
      {
        q: "Do you build apps for both Android and iOS?",
        a: "Yes. We use React Native to build one app that runs on both Android and iOS, which saves time and cost.",
      },
      {
        q: "How much does app development cost?",
        a: "Cost depends on features, design and integrations. Share your idea through the contact form and we will send a clear estimate with timelines.",
      },
      {
        q: "Will you publish the app to the stores?",
        a: "Yes. We prepare the store listings and handle submission to the Google Play Store and Apple App Store.",
      },
    ],
  },
};

/** Homepage FAQs: written around the searches the agency wants to be found for. */
export const homeFaqs: Faq[] = [
  {
    q: "What is Freelancing Agency?",
    a: "Freelancing Agency is a team of freelance creatives and developers working as one digital agency. We offer video editing, graphic design, website design and development, digital marketing, SEO and app development from a single point of contact.",
  },
  {
    q: "Why hire a freelancing agency instead of individual freelancers?",
    a: "With a freelancing agency you get the flexible pricing of freelancers with the reliability of an agency: one project manager, agreed timelines, quality checks and a team that covers design, video, web and marketing together.",
  },
  {
    q: "Do you offer freelance video editing?",
    a: "Yes. Our freelance video editors work on reels, YouTube videos, promotional ads, brand films and motion graphics, as one-off projects or monthly packages.",
  },
  {
    q: "Can you design and build my business website?",
    a: "Yes. We design and develop fast, mobile-friendly business websites, landing pages and e-commerce stores, with on-page SEO basics included.",
  },
  {
    q: "Do you provide digital marketing and SEO?",
    a: "Yes. We run social media marketing, paid ads on Meta and Google, content strategy and SEO to bring more enquiries and sales to your business.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work with clients across India and internationally. Projects run online, with updates by email, WhatsApp and video calls.",
  },
];
