/**
 * Page copy for the homepage sections, About, Portfolio, Contact and 404 pages.
 * Copy source: docs/content/COPY-DECK.md. Edit both together.
 * Headings are arrays of lines; the last line is shown in the brand gradient.
 */

export type Line = string;
export type Point = { title: string; text: string };
export type PageSeo = { title: string; description: string };

/* ---------------- Homepage ---------------- */

export const homeCopy = {
  hero: {
    keywordLine: "Freelancing Agency for Video Editing, Website Design & Marketing",
    headline: ["Your Ideas Deserve", "a Whole Team."] as [Line, Line],
    description:
      "Video, design, websites, marketing, SEO and apps, planned together and delivered by one collaborative team. You get one point of contact and work that fits together from the first idea to the final launch.",
    primaryCta: { label: "Start Your Project", short: "Start Your Project", href: "/contact" },
    secondaryCta: { label: "Explore Our Services", href: "#services" },
    promises: [
      { top: "One team", bottom: "for six services" },
      { top: "One contact", bottom: "from start to finish" },
      { top: "Clear updates", bottom: "at every stage" },
      { top: "Quality checked", bottom: "before delivery" },
    ],
    floatingCard: ["Six services", "One team"] as [Line, Line],
  },
  intro: {
    title: ["Not a Marketplace.", "A Team That Works Together."] as [Line, Line],
    body: [
      "Freelancing Agency brings designers, video editors, developers and marketers together as one agency. Each person is a specialist in their own field. What makes the difference is that they work from the same brief, the same plan and the same project lead.",
      "For you, that means fewer hand-offs and fewer surprises. Your logo, website, videos and campaigns are planned to work together from day one, and you always know who to talk to.",
    ],
    cta: { label: "Get to Know Us", href: "/about" },
  },
  services: {
    title: ["Six Services.", "One Connected Team."] as [Line, Line],
    intro:
      "Most digital projects need more than one skill. A launch needs video and ads, a website needs design and SEO, an app needs UX and a marketing plan. Bring them all to one team.",
  },
  whyUs: {
    title: ["Why Businesses Choose", "One Team Over Many."] as [Line, Line],
    intro:
      "Hiring separate freelancers means separate briefs, separate timelines and a lot of follow-up. We take that work off your plate.",
    reasons: [
      { title: "One point of contact", text: "A single project lead keeps track of every task, so you never have to coordinate between people yourself." },
      { title: "Creative and technical, side by side", text: "Designers and developers plan together, so ideas are built the way they were imagined." },
      { title: "Built around your goals", text: "We ask what the work needs to achieve before we decide how it should look." },
      { title: "Scope that fits", text: "Start with one service or bring us in for several. One-off projects and ongoing support both work." },
      { title: "Quality checked at every step", text: "Work is reviewed inside the team before it reaches you." },
      { title: "Clear communication", text: "Regular updates in plain language, so you always know what's done and what's next." },
    ] as Point[],
  },
  process: {
    title: ["How Your Project", "Moves Forward."] as [Line, Line],
    intro: "Five clear stages, so you always know where your project stands and what comes next.",
  },
  work: {
    title: ["Selected Work", "and Concepts."] as [Line, Line],
    intro:
      "Sample concepts show the kind of projects we take on. Each one is labelled, and full case studies replace them as client work goes live.",
    sampleLabel: "Sample concept",
    viewLabel: "View Project",
    allLink: "View Full Portfolio",
  },
  testimonials: {
    title: ["In Our Clients' Words."] as [Line],
    intro: "Feedback from businesses we've worked with, shared with their permission.",
  },
  blog: {
    title: ["Guides and Ideas", "From Our Team."] as [Line, Line],
    intro: "Practical articles on websites, SEO, video, design and marketing, written for business owners who want straight answers.",
    cta: "Read the Blog",
  },
  faq: {
    title: ["Questions We", "Hear Often."] as [Line, Line],
    intro: "Straight answers about how we work, what we offer and what to expect.",
  },
  contact: {
    title: ["Have a Project in Mind?", "Let's Talk It Through."] as [Line, Line],
    intro: "Tell us what you're planning. We'll reply by email with questions, a suggested approach and the next steps.",
  },
};

/* ---------------- About ---------------- */

export const aboutCopy = {
  seo: {
    title: "About Us: A Collaborative Digital Agency Team",
    description:
      "Meet Freelancing Agency: designers, editors, developers and marketers working as one team, with one point of contact for every digital project.",
  } as PageSeo,
  hero: {
    eyebrow: "About Freelancing Agency",
    headline: ["Specialists by Craft.", "One Team by Design."] as [Line, Line],
    intro:
      "We're a team of designers, video editors, developers and marketers who decided to work together instead of separately. The result is an agency that offers many skills without the overhead of managing many people.",
  },
  story: {
    title: ["Why We Work", "the Way We Do."] as [Line, Line],
    body: [
      "Ask any business owner who has built an online presence piece by piece and you'll hear a familiar story. One person designed the logo. Someone else built the website. A third person edited the videos. Each did their part, but nobody made sure the parts worked together, so the owner ended up doing that job.",
      "Freelancing Agency exists to fix that. We bring the specialists together, give them one shared brief and one project lead, and take responsibility for the whole result. You still get people who are experts in their craft. You just don't have to manage them.",
    ],
  },
  whoWeAre: {
    title: "Who We Are",
    text: "A collaborative team of freelance professionals across six disciplines: video editing, graphic design, website design and development, digital marketing, SEO and app development. Each project brings together the people it needs, led by one person who stays with it from start to finish.",
  },
  mission: {
    title: "Our Mission",
    text: "To make professional digital work easier to get right, by giving businesses one capable team that plans, creates and builds with them.",
  },
  vision: {
    title: "Our Vision",
    text: "A future where any business, whatever its size, can work with a full creative and technical team without the cost and complexity that usually comes with it.",
  },
  values: {
    title: ["What We", "Value."] as [Line, Line],
    items: [
      { title: "Clarity", text: "Plain language, clear scopes and no surprises on timelines or invoices." },
      { title: "Craft", text: "We care about the details, because people notice them even when they can't name them." },
      { title: "Collaboration", text: "The best ideas come from designers, developers and marketers working in the same room." },
      { title: "Ownership", text: "Once we take on a project, we treat the result as ours too." },
      { title: "Honesty", text: "We tell you what we think will work, what won't, and what we can't promise." },
    ] as Point[],
  },
  teamWorks: {
    title: ["How Our", "Team Works."] as [Line, Line],
    intro: "Behind every project is a simple structure that keeps things moving.",
    items: [
      { title: "A project lead for every client", text: "Your main contact owns the plan, the timeline and the updates." },
      { title: "The right specialists, not a fixed squad", text: "We bring in the skills your project needs and nothing you don't." },
      { title: "One shared brief", text: "Everyone works from the same goals, audience and brand guidelines." },
      { title: "Internal reviews before yours", text: "Work is checked by the team before it reaches you, so your feedback goes on the details that matter." },
    ] as Point[],
  },
  approach: {
    title: ["Our Approach to", "Your Project."] as [Line, Line],
    items: [
      { title: "Goals before deliverables", text: "We start with what the work should achieve, then decide what to make." },
      { title: "Usability before decoration", text: "Good-looking work still has to be easy to use, read and act on." },
      { title: "Small, visible steps", text: "You see progress early and often, which keeps the project on track." },
      { title: "Built to last after launch", text: "Files, logins and documentation are handed over, and support is there if you need it." },
    ] as Point[],
  },
  cta: {
    title: ["Let's Build", "Something Great."] as [Line, Line],
    text: "Whether you need one service or the whole team, start with a short message about your project.",
  },
};

/* ---------------- Portfolio ---------------- */

export const portfolioCopy = {
  seo: {
    title: "Portfolio: Websites, Branding, Video & Marketing Work",
    description:
      "Explore the kind of website, branding, video and marketing projects Freelancing Agency takes on, and how every case study is structured.",
  } as PageSeo,
  hero: {
    eyebrow: "Our Portfolio",
    headline: ["Work That Shows", "How We Think."] as [Line, Line],
    intro:
      "Every project starts with a business problem and ends with something people can use. The projects below are labelled sample concepts that show the kind of work we take on. Each is replaced by a full case study as client work goes live.",
  },
  categoriesTitle: ["What We", "Take On."] as [Line, Line],
  gridTitle: ["Projects and", "Sample Concepts."] as [Line, Line],
  honestyNote:
    "Sample concepts are illustrations of our approach, not client projects. We don't publish client names or results without permission.",
  caseStudy: {
    title: ["How Every Case", "Study Is Structured."] as [Line, Line],
    intro: "Each case study follows the same five parts, so you can compare projects quickly and see how we think.",
    parts: [
      { title: "Project overview", text: "Who the client is, their industry, the timeline and a one-line summary of the work." },
      { title: "The challenge", text: "The business problem in the client's own terms: what wasn't working and why it mattered." },
      { title: "Our solution", text: "What the team did and why, focusing on the key decisions rather than every task." },
      { title: "Services delivered", text: "The services and specialists involved, with links to each service." },
      { title: "The outcome", text: "Real, verified results with a timeframe. If there are no numbers yet, we say what was delivered and what the client can now do." },
    ] as Point[],
  },
  cta: {
    title: ["Your Project Could Be", "the Next Case Study."] as [Line, Line],
    text: "Tell us what you're working on and which services you think you'll need.",
  },
};

/* ---------------- Contact ---------------- */

export const contactCopy = {
  seo: {
    title: "Contact Us: Start Your Project",
    description:
      "Tell Freelancing Agency about your project: video, design, website, marketing, SEO or app. One team, one point of contact and a clear estimate.",
  } as PageSeo,
  hero: {
    eyebrow: "Contact Freelancing Agency",
    headline: ["Let's Talk About", "What You're Building."] as [Line, Line],
    intro:
      "Whether you have a detailed brief or just an idea, start here. Tell us what you need and we'll come back with questions, a suggested approach and a clear estimate.",
  },
  form: {
    title: "Tell us about your project",
    description: "It takes about two minutes. The more you share, the more useful our first reply will be.",
  },
  nextSteps: {
    title: "What happens next",
    items: [
      { title: "We read your message", text: "Your project lead reviews the details and any links you share." },
      { title: "We get in touch", text: "We reply by email with questions or to set up a short call." },
      { title: "You get a clear estimate", text: "A written scope, timeline and price, with no obligation." },
    ] as Point[],
  },
  otherWays: {
    title: "Prefer another way?",
    emailHint: "Best for detailed briefs and files.",
    whatsappHint: "Quick questions and follow-ups.",
    location: "Based in India, working with clients everywhere.",
  },
  faqs: [
    { q: "Do I need a detailed brief before contacting you?", a: "No. A few lines about what you want to achieve is enough to start. We'll help shape the rest." },
    { q: "Is the estimate free?", a: "Yes. Estimates and the first conversation are free, with no obligation." },
    { q: "Can we sign an NDA?", a: "Yes. If your project is confidential, let us know and we'll sign an NDA before you share details." },
  ],
  bottom: {
    title: ["Not Ready to", "Write Yet?"] as [Line, Line],
    text: "Browse our services or see the kind of work we take on.",
  },
};

/** Contact form labels and messages (COPY-DECK.md, section 10.3) */
export const formCopy = {
  name: { label: "Your name", placeholder: "Your full name" },
  email: { label: "Email address", placeholder: "you@company.com", hint: "We'll reply to this address." },
  company: { label: "Company or brand", placeholder: "Your business name" },
  service: { label: "What do you need help with?", placeholder: "Choose a service", other: "Several services / not sure yet" },
  budget: { label: "Estimated budget", placeholder: "Select a range", hint: "A rough range helps us suggest the right scope." },
  timeline: {
    label: "When do you want to start?",
    placeholder: "Select a timeline",
    options: ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring for now"],
  },
  details: {
    label: "Tell us about your project",
    placeholder: "What are you planning? Share goals, deadlines and any links or references.",
  },
  optional: "Optional",
  submit: "Send Project Details",
  sending: "Sending…",
  privacyNote: "We only use your details to reply to your enquiry.",
};

/* ---------------- 404 ---------------- */

export const notFoundCopy = {
  eyebrow: "Error 404",
  title: "This Page Took a Different Route.",
  text: "The page you're looking for has moved, been renamed or never existed. Let's get you back on track.",
  primary: "Back to Homepage",
  links: [
    { label: "Explore Our Services", href: "/#services" },
    { label: "Read the Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
};
