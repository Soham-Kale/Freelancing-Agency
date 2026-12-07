import type { ServiceId } from "@/lib/data/services";

export type Faq = { q: string; a: string };
export type Point = { title: string; text: string };

/**
 * Copy for each service page (/services/<slug>).
 * Copy source: docs/content/COPY-DECK.md, section 7. Edit both together.
 */
export type ServicePage = {
  /** <title>, kept near 60 characters */
  metaTitle: string;
  /** Meta description, kept near 150 characters */
  metaDescription: string;
  /** Keyword line inside the H1 (shown small above the headline) */
  h1: string;
  /** The display headline inside the H1, as two lines */
  headline: [string, string];
  /** Opening paragraphs under the H1 */
  intro: string[];
  problems: Point[];
  offerings: Point[];
  benefits: Point[];
  process: Point[];
  whyUs: string[];
  faqs: Faq[];
  cta: { title: [string, string]; text: string };
};

export const servicePages: Record<ServiceId, ServicePage> = {
  video: {
    metaTitle: "Video Editing Services for Reels, Ads & YouTube",
    metaDescription:
      "Video editing services for reels, YouTube, promotional and corporate videos, with motion graphics and brand storytelling. Share your footage with us.",
    h1: "Video Editing Services",
    headline: ["Footage In.", "Stories Out."],
    intro: [
      "Good footage is only half a video. The other half is the edit: what to keep, what to cut, and how to hold attention until the last frame. Our editors turn raw clips into reels, YouTube videos, promos and brand films that people actually watch.",
      "You share footage and a brief. We handle the story structure, pacing, colour, sound, captions and motion graphics, and deliver every format your platforms need.",
    ],
    problems: [
      { title: "Footage that never gets posted", text: "Hours of recordings sit on a drive because nobody has time to edit them." },
      { title: "Videos that lose people early", text: "Slow openings and long pauses send viewers scrolling in the first few seconds." },
      { title: "Content that doesn't look like you", text: "Every video has a different style, so your brand is hard to recognise." },
      { title: "An editor who disappears", text: "Missed deadlines make it hard to post consistently." },
    ],
    offerings: [
      { title: "Social media reels and shorts", text: "Vertical edits for Instagram, YouTube Shorts and other platforms, with hooks, captions and trending formats used where they fit." },
      { title: "YouTube video editing", text: "Long-form edits with clean cuts, b-roll, graphics and chapters that keep viewers watching." },
      { title: "Promotional videos", text: "Product launches, offers and ads edited to explain quickly and end with a clear call to action." },
      { title: "Corporate videos", text: "Company profiles, interviews, training and event videos with a polished, professional finish." },
      { title: "Motion graphics", text: "Animated titles, lower thirds, logo reveals and simple explainer animations." },
      { title: "Brand storytelling", text: "Short films that show what your business stands for, built around your people, customers and process." },
    ],
    benefits: [
      { title: "Post consistently", text: "A dependable editing team means your content calendar actually happens." },
      { title: "Hold attention", text: "Pacing, hooks and sound design keep viewers watching longer." },
      { title: "Look recognisably you", text: "Fonts, colours and caption styles stay consistent across every video." },
      { title: "Ready for every platform", text: "Each video is exported in the sizes and formats where it will run." },
    ],
    process: [
      { title: "Brief", text: "Tell us the goal, audience, platform and references you like." },
      { title: "Rough cut", text: "We build the story first, so structure is agreed before polish." },
      { title: "Polish", text: "Colour, sound, captions, graphics and music are added." },
      { title: "Deliver", text: "Final files arrive in every size you need, with revisions as agreed." },
    ],
    whyUs: [
      "Editors who work alongside designers, so thumbnails, titles and graphics match your brand",
      "Marketing input on hooks and calls to action, not just cuts",
      "One contact for one-off videos or a monthly content plan",
      "Clear revision rounds agreed before work starts",
    ],
    faqs: [
      {
        q: "What kind of videos do you edit?",
        a: "Reels and shorts, YouTube videos, promotional and ad videos, corporate and company profile videos, event highlights, podcasts and explainers with motion graphics.",
      },
      {
        q: "How long does video editing take?",
        a: "It depends on the length and complexity of the video. Short-form edits usually take a few working days, and longer videos take more. We confirm the timeline before we start.",
      },
      {
        q: "How do I send my footage?",
        a: "Through a shared drive link such as Google Drive or Dropbox. We'll share a simple checklist of what to include.",
      },
      {
        q: "Can I hire you for monthly video editing?",
        a: "Yes. Many clients prefer a monthly plan for a set number of reels or videos so they can post consistently without hiring an in-house editor.",
      },
      {
        q: "Do you add music and captions?",
        a: "Yes. We add captions and use music and sound effects from properly licensed sources. If you have your own brand music, we'll use that.",
      },
    ],
    cta: {
      title: ["Got Footage?", "Let's Make It Work Harder."],
      text: "Send us a short brief and a sample clip. We'll suggest a style, a timeline and an estimate.",
    },
  },

  design: {
    metaTitle: "Graphic Design & Logo Design Services",
    metaDescription:
      "Graphic design services for logos, brand identity, social media creatives, brochures, banners and marketing materials that keep your brand consistent.",
    h1: "Graphic Design Services",
    headline: ["Design That Makes", "You Recognisable."],
    intro: [
      "People decide whether a business looks trustworthy in seconds, often before reading a word. Consistent, well-made design earns that trust. It makes your brand easy to recognise and your message easy to understand.",
      "We design logos and brand identities, then carry them through everything your customers see: social posts, brochures, banners, ads and presentations.",
    ],
    problems: [
      { title: "A logo that doesn't fit anymore", text: "Your business has grown but your identity still looks like day one." },
      { title: "Every post looks different", text: "Without a system, social media feels random and forgettable." },
      { title: "Last-minute marketing materials", text: "Brochures and banners get rushed and don't match the rest of the brand." },
      { title: "No brand guidelines", text: "Staff and vendors guess at colours and fonts, and it shows." },
    ],
    offerings: [
      { title: "Brand identity", text: "Colour palette, typography, visual style and a short brand guide your team can follow." },
      { title: "Logo design", text: "Original logo concepts with variations for web, social, print and small sizes." },
      { title: "Social media creatives", text: "Post and story templates plus ready-to-publish designs for your content calendar." },
      { title: "Marketing materials", text: "Presentations, flyers, menus, catalogues and stationery." },
      { title: "Brochures and banners", text: "Print-ready brochures, standees, hoardings and web banners." },
      { title: "Creative visual design", text: "Campaign key visuals, ad creatives and illustrations for special projects." },
    ],
    benefits: [
      { title: "Instant recognition", text: "A consistent look makes your brand familiar faster." },
      { title: "More credibility", text: "Professional design tells customers you take your business seriously." },
      { title: "Faster marketing", text: "Templates and guidelines make every future post or flyer quicker to produce." },
      { title: "Files you own", text: "Final and editable files are handed over at the end of the project." },
    ],
    process: [
      { title: "Discovery", text: "We learn about your audience, competitors and the impression you want to make." },
      { title: "Concepts", text: "You see initial directions early, with the thinking behind each." },
      { title: "Refinement", text: "We develop the chosen direction through agreed revision rounds." },
      { title: "Handover", text: "You get final files for web, social and print, plus a simple usage guide." },
    ],
    whyUs: [
      "Designers who work with our developers and marketers, so the identity works on screens and in campaigns",
      "Concepts explained in plain language, not design jargon",
      "Brand systems built for everyday use, not just a logo file",
      "One contact for everything from a single logo to a full rebrand",
    ],
    faqs: [
      {
        q: "What is included in a brand identity package?",
        a: "Usually a logo with variations, a colour palette, typography, a few key templates and a short guide that explains how to use them. We tailor it to what your business needs.",
      },
      {
        q: "How many logo concepts will I see?",
        a: "We typically present two to three directions, then refine the one you choose through agreed revision rounds.",
      },
      {
        q: "Do I get the source files?",
        a: "Yes. You receive final files such as SVG, PNG and PDF, plus editable source files once the project is complete.",
      },
      {
        q: "Can you design social media posts every month?",
        a: "Yes. We can set up templates and design a regular set of posts that match your content plan.",
      },
      {
        q: "Can you refresh an existing logo instead of starting over?",
        a: "Yes. If your current logo has recognition worth keeping, we can modernise it rather than replace it.",
      },
    ],
    cta: {
      title: ["Ready for a Brand", "People Remember?"],
      text: "Tell us about your business and what you want people to feel when they see it.",
    },
  },

  marketing: {
    metaTitle: "Digital Marketing Services for Social Media & Ads",
    metaDescription:
      "Digital marketing services covering strategy, social media marketing, campaign planning, audience targeting, lead generation and brand awareness.",
    h1: "Digital Marketing Services",
    headline: ["Marketing With a", "Plan Behind It."],
    intro: [
      "Posting more isn't the same as marketing better. Good digital marketing starts with knowing who your customers are, where they spend their time and what would make them act.",
      "We plan and run social media, paid campaigns and content that support clear business goals, whether that's more enquiries, more sales or a stronger brand. Because our designers and editors are on the same team, the creative is made for the campaign, not added at the end.",
    ],
    problems: [
      { title: "Posting without a plan", text: "Content goes out, but nobody can say what it's achieving." },
      { title: "Ad spend that disappears", text: "Campaigns run, money goes out and the results are unclear." },
      { title: "The wrong audience", text: "Your posts reach people who were never going to buy." },
      { title: "No time to keep up", text: "Marketing slips whenever the business gets busy." },
    ],
    offerings: [
      { title: "Digital marketing strategy", text: "A plan built around your goals, audience, budget and the channels that make sense for you." },
      { title: "Social media marketing", text: "Content planning, creatives, publishing and community management for the platforms your customers use." },
      { title: "Campaign planning", text: "Launches, offers and seasonal campaigns planned from message to creative to follow-up." },
      { title: "Audience targeting", text: "Paid campaigns on Meta, Google and LinkedIn aimed at the people most likely to respond." },
      { title: "Lead generation", text: "Campaigns and landing pages designed to bring in enquiries you can follow up." },
      { title: "Brand awareness", text: "Consistent content and reach campaigns that make your business familiar to new people." },
    ],
    benefits: [
      { title: "Clear direction", text: "Every activity is tied to a goal you've agreed on." },
      { title: "Budget well spent", text: "Campaigns are monitored and adjusted based on what's working." },
      { title: "Creative that fits", text: "Ads, posts and videos come from the same team that plans the campaign." },
      { title: "Reports you can read", text: "Plain-language updates on what happened and what we'll change next." },
    ],
    process: [
      { title: "Understand", text: "Your business, audience, competitors and current marketing." },
      { title: "Plan", text: "Goals, channels, content and budget agreed in writing." },
      { title: "Launch", text: "Creatives produced, campaigns set up and content published." },
      { title: "Measure and improve", text: "Regular reviews, reports and adjustments." },
    ],
    whyUs: [
      "Strategy, design, video and landing pages from one team",
      "Honest advice on budget and channels, including when not to spend",
      "Reporting focused on enquiries and sales, not just likes",
      "Flexible engagement: a single campaign or ongoing support",
    ],
    faqs: [
      {
        q: "Which platforms do you run campaigns on?",
        a: "Instagram and Facebook, Google Search and YouTube, and LinkedIn for B2B audiences. We recommend platforms based on where your customers spend time.",
      },
      {
        q: "What budget do I need for digital marketing?",
        a: "You can start with a modest monthly ad budget. We'll suggest a starting amount after looking at your goals, market and the cost of reaching your audience.",
      },
      {
        q: "How do you report results?",
        a: "You get a regular report showing reach, clicks, enquiries, cost per enquiry and what we plan to change next, written in plain language.",
      },
      {
        q: "Can you guarantee a number of leads or sales?",
        a: "No honest marketer can. Results depend on your market, offer and budget. What we can promise is careful planning, close monitoring and clear reporting.",
      },
      {
        q: "Do you create the ads and content too?",
        a: "Yes. Our designers and video editors produce the creatives, so they match the campaign and your brand.",
      },
    ],
    cta: {
      title: ["Let's Plan Marketing", "That Moves the Needle."],
      text: "Tell us your goal and current marketing setup. We'll suggest where to start.",
    },
  },

  web: {
    metaTitle: "Website Design & Development Services",
    metaDescription:
      "Website design and development for business websites, landing pages, e-commerce and custom web apps. Responsive, fast and built to bring enquiries.",
    h1: "Website Design & Development Services",
    headline: ["Websites That Work", "as Hard as You Do."],
    intro: [
      "Your website is often the first place a customer decides whether to trust you. It needs to explain what you do in seconds, work on every screen, and make it easy to take the next step.",
      "We design and develop business websites, landing pages, online stores and custom web applications. Design, development, content structure and search basics are handled by one team, so nothing gets lost between them.",
    ],
    problems: [
      { title: "An outdated website", text: "It looks old, loads slowly and doesn't reflect the business you are today." },
      { title: "Visitors who don't enquire", text: "People land on the site but can't quickly find what they need or how to contact you." },
      { title: "Broken on mobile", text: "Most visitors are on their phones, and the site wasn't built for them." },
      { title: "A site you can't update", text: "Every small change needs a developer and a wait." },
    ],
    offerings: [
      { title: "Business websites", text: "Multi-page websites that explain your services clearly and guide visitors to get in touch." },
      { title: "Landing pages", text: "Focused pages for campaigns, launches and lead generation." },
      { title: "E-commerce websites", text: "Online stores with product pages, cart, payments and order notifications." },
      { title: "Custom web applications", text: "Portals, dashboards, booking systems and tools built around your workflow." },
      { title: "UI/UX design", text: "Page structure, wireframes and interface design that make the site easy to use." },
      { title: "Responsive development", text: "Layouts that work well on phones, tablets and desktops." },
      { title: "Website optimisation", text: "Speed, accessibility and on-page SEO improvements for new and existing sites." },
    ],
    benefits: [
      { title: "A clear first impression", text: "Visitors understand what you do and why it matters within seconds." },
      { title: "More from the same traffic", text: "Clear structure and calls to action make it easy to take the next step." },
      { title: "Fast on every device", text: "Modern builds that load quickly and work on any screen size." },
      { title: "Ready for search and growth", text: "SEO basics, analytics and a structure that can grow with your business." },
    ],
    process: [
      { title: "Plan", text: "We map your goals, pages, content and features." },
      { title: "Design", text: "Wireframes first, then full visual designs for your feedback." },
      { title: "Build", text: "Development, content entry, forms and integrations, tested across devices." },
      { title: "Launch and support", text: "Go-live, analytics setup, handover and help after launch." },
    ],
    whyUs: [
      "Designers and developers on the same team, so the build matches the design",
      "SEO and marketing input from the start, not bolted on later",
      "Clear quotes that list what's included",
      "Training and documentation so you can manage everyday updates",
    ],
    faqs: [
      {
        q: "How long does it take to design and build a website?",
        a: "A landing page usually takes one to two weeks. A multi-page business website typically takes three to six weeks, depending on content, features and feedback time. We confirm the timeline in your estimate.",
      },
      {
        q: "Will my website work on mobile phones?",
        a: "Yes. Every site we build is responsive and tested on phones, tablets and desktops.",
      },
      {
        q: "Is SEO included with website design?",
        a: "Every site includes on-page SEO basics: page titles, meta descriptions, structured data, a sitemap and good performance. Ongoing SEO is available as a separate service.",
      },
      {
        q: "Can I update the website myself?",
        a: "Yes, if you'd like to. We can set up an easy way to edit content and show you how to use it.",
      },
      {
        q: "Do you redesign existing websites?",
        a: "Yes. We can redesign your current site, move your content across and keep your existing search rankings in mind during the switch.",
      },
    ],
    cta: {
      title: ["Let's Build a Website", "That Brings in Business."],
      text: "Share what your website needs to do and we'll send a clear scope, timeline and estimate.",
    },
  },

  seo: {
    metaTitle: "SEO Services to Rank Higher on Google",
    metaDescription:
      "SEO services covering technical SEO, on-page and off-page work, keyword research, content optimisation and local SEO, with clear progress reports.",
    h1: "SEO Services",
    headline: ["Be Found by the People", "Searching for You."],
    intro: [
      "Every day, people search for the products and services you offer. SEO helps your website show up for those searches, so customers can find you when they're ready to act.",
      "We look after the technical health of your site, the content on your pages and the signals that build trust with search engines. You get clear priorities and regular reports, without the jargon.",
    ],
    problems: [
      { title: "Invisible on Google", text: "Competitors show up for your services and you don't." },
      { title: "Traffic that doesn't convert", text: "Visitors arrive for the wrong searches and leave." },
      { title: "Hidden technical problems", text: "Slow pages, broken links or indexing issues hold the site back." },
      { title: "No idea what's working", text: "There's no clear view of rankings, traffic or progress." },
    ],
    offerings: [
      { title: "Technical SEO", text: "Site speed, crawling, indexing, structured data and mobile usability." },
      { title: "On-page SEO", text: "Page titles, headings, content structure and internal links for your key pages." },
      { title: "Off-page SEO", text: "Building genuine mentions and links from relevant, reputable websites." },
      { title: "Keyword research", text: "Finding the searches your customers actually use, and which ones to target first." },
      { title: "Content optimisation", text: "Improving existing pages and planning new content around search intent." },
      { title: "Local SEO", text: "Google Business Profile, local pages and listings so you show up in your city." },
      { title: "SEO performance monitoring", text: "Search Console and analytics setup with regular, readable reports." },
    ],
    benefits: [
      { title: "Steady, earned visibility", text: "Organic traffic keeps working without paying for every click." },
      { title: "Visitors with intent", text: "People arrive looking for exactly what you offer." },
      { title: "A healthier website", text: "Technical fixes improve the experience for every visitor." },
      { title: "Clear progress", text: "You see what changed, what improved and what's next." },
    ],
    process: [
      { title: "Audit", text: "A technical and content review of your website and competitors." },
      { title: "Prioritise", text: "A plan that focuses on the changes most likely to matter." },
      { title: "Implement", text: "Fixes, page improvements, content and local listings." },
      { title: "Monitor and report", text: "Ongoing tracking, monthly updates and adjustments." },
    ],
    whyUs: [
      "SEO specialists who work with our developers, so technical fixes actually get made",
      "Content and design support in the same team",
      "Honest timelines, with no ranking guarantees",
      "Reports written for business owners, not SEO specialists",
    ],
    faqs: [
      {
        q: "How long does SEO take to show results?",
        a: "Technical fixes can help within weeks, but meaningful ranking improvements usually take three to six months, depending on competition and your website's starting point.",
      },
      {
        q: "Can you guarantee a number one ranking on Google?",
        a: "No. Nobody controls Google's rankings, and anyone who guarantees a position should be treated with caution. We focus on the work that improves your chances and report progress openly.",
      },
      {
        q: "Do you offer local SEO?",
        a: "Yes. We optimise your Google Business Profile, local pages and listings so you appear for searches in your area and on Google Maps.",
      },
      {
        q: "What is the difference between on-page and off-page SEO?",
        a: "On-page SEO improves your own website: content, structure and technical health. Off-page SEO builds trust from other websites through genuine mentions and links.",
      },
      {
        q: "Do I need SEO if I already run ads?",
        a: "Ads bring traffic while you pay for them. SEO builds visibility that keeps working over time. Most businesses benefit from a mix of both.",
      },
    ],
    cta: {
      title: ["Let's Get Your", "Website Found."],
      text: "Share your website and the services you want to be found for. We'll start with a review and clear next steps.",
    },
  },

  app: {
    metaTitle: "Mobile App Development for Android & iOS",
    metaDescription:
      "App development for Android and iOS: cross-platform React Native apps, UI/UX design, API integration and ongoing maintenance for your business.",
    h1: "Mobile App Development Services",
    headline: ["Apps Your Users", "Will Want to Open."],
    intro: [
      "A good app feels simple to use, even when there's a lot happening behind it. Getting there takes careful planning, thoughtful design and solid engineering working together.",
      "We design and build Android and iOS apps around your business needs and your users' habits, from the first wireframe to launch on the app stores and the updates that follow.",
    ],
    problems: [
      { title: "An idea without a plan", text: "You know what the app should do but not how to scope, design or build it." },
      { title: "Two platforms, double the cost", text: "Building separate Android and iOS apps feels out of reach." },
      { title: "An app people don't use", text: "Confusing screens and slow performance lead to uninstalls." },
      { title: "No one to maintain it", text: "Updates, bug fixes and new OS versions pile up after launch." },
    ],
    offerings: [
      { title: "Android app development", text: "Apps built for the wide range of Android devices your customers use." },
      { title: "iOS app development", text: "Apps that follow Apple's design and review guidelines." },
      { title: "Cross-platform development", text: "One codebase for Android and iOS, saving time and budget." },
      { title: "React Native applications", text: "Fast, native-feeling apps built with a widely used, well-supported framework." },
      { title: "UI/UX design", text: "User flows, wireframes and interface design tested for clarity." },
      { title: "API integration", text: "Connections to payment gateways, maps, CRMs, booking systems and your own backend." },
      { title: "Application maintenance", text: "Bug fixes, OS updates, performance improvements and new features." },
    ],
    benefits: [
      { title: "A clear plan before code", text: "Features, screens and costs are agreed upfront." },
      { title: "Both platforms, one build", text: "Cross-platform development keeps costs and timelines manageable." },
      { title: "Easy to use", text: "Design decisions are made around how real users will move through the app." },
      { title: "Support after launch", text: "Your app keeps working as devices, operating systems and your business change." },
    ],
    process: [
      { title: "Scope", text: "Define users, features and priorities, and plan a first version." },
      { title: "Design", text: "User flows, wireframes and interface design for your approval." },
      { title: "Develop and test", text: "Build in stages, with test versions you can try on your own phone." },
      { title: "Launch and maintain", text: "Store submission, launch support and ongoing updates." },
    ],
    whyUs: [
      "UX designers and developers working together from the first screen",
      "Branding and launch marketing available from the same team",
      "Honest advice on scope, including what can wait for version two",
      "Maintenance plans so your app doesn't stall after launch",
    ],
    faqs: [
      {
        q: "Do you build apps for both Android and iOS?",
        a: "Yes. We usually use React Native to build one app that runs on both, which saves time and cost. If your project needs fully native development, we'll tell you.",
      },
      {
        q: "How much does app development cost?",
        a: "It depends on features, design and integrations. Share your idea and we'll send a clear estimate with timelines, often starting with a focused first version.",
      },
      {
        q: "Will you publish the app to the stores?",
        a: "Yes. We prepare store listings and handle submission to the Google Play Store and Apple App Store, under your developer accounts.",
      },
      {
        q: "Can you take over an existing app?",
        a: "Often, yes. We'll review the code and documentation first and tell you honestly what's involved.",
      },
      {
        q: "Who owns the app and the code?",
        a: "You do. Code, design files and store accounts are handed over at the end of the project, as set out in the agreement.",
      },
    ],
    cta: {
      title: ["Have an App Idea?", "Let's Map It Out."],
      text: "Describe what you want your app to do. We'll help you shape a first version and send an estimate.",
    },
  },
};

/** Homepage FAQs (COPY-DECK.md, section 5.9). Also used for the homepage FAQPage structured data. */
export const homeFaqs: Faq[] = [
  {
    q: "What is Freelancing Agency?",
    a: "Freelancing Agency is a team of freelance creatives and developers working as one digital agency. We offer video editing, graphic design, website design and development, digital marketing, SEO and app development, all through a single point of contact.",
  },
  {
    q: "How is a freelancing agency different from hiring individual freelancers?",
    a: "You get the specialist skills of freelancers without managing them yourself. One project lead handles the brief, timeline and quality checks, and the whole team works from the same plan, so the pieces fit together.",
  },
  {
    q: "Can I hire you for just one service?",
    a: "Yes. Many projects start with a single service, such as a website or a set of reels. You can add more whenever it makes sense.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on the scope. After a short conversation about what you need, we send a written estimate with what's included and the timeline, before any work begins.",
  },
  {
    q: "How do we communicate during a project?",
    a: "Through one project lead, by email, WhatsApp and video calls. You'll get regular updates and clear points where we need your feedback.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work with businesses across India and internationally. Projects run online, and we plan calls around your time zone.",
  },
  {
    q: "What do you need from me to get started?",
    a: "A short description of your project, your goals and any deadlines. If you have brand files, references or examples you like, share those too. We'll take it from there.",
  },
];
