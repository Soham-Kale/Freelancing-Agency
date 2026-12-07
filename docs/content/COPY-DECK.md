# Freelancing Agency: Website Copy Deck

Version 1.0 · December 2026
Status: ready for review. Items in `[square brackets]` are placeholders to fill in with real information before launch.

This deck is the single source for every word on the site. The live copy sits in these files, so edit both together:

| Copy | File in the repo |
| --- | --- |
| Brand details, navigation, tagline, homepage meta | `lib/site-config.ts` |
| Homepage, About, Portfolio, Contact, 404 page copy | `lib/data/copy.ts` |
| Service list (titles, summaries, offer lists) | `lib/data/services.ts` |
| Service pages and homepage FAQs | `lib/data/service-pages.ts` |
| Project cards and case studies | `lib/data/projects.ts` |
| Testimonials (real ones only) | `lib/data/testimonials.ts` |
| Privacy policy and terms | `lib/data/legal.ts` |
| Blog categories | `lib/blog/categories.ts` |

---

## Contents

1. Brand foundation
2. Voice and writing rules
3. Messaging library
4. Global elements: navigation, buttons, footer
5. Homepage
6. About Us
7. Services overview and the six service pages
8. Portfolio and case studies
9. Blog
10. Contact Us
11. 404 page
12. Privacy policy and terms (starter copy, needs legal review)
13. SEO reference table
14. Placeholder checklist before launch

---

## 1. Brand foundation

### What we are

Freelancing Agency is a team of freelance creatives and developers who work as one digital agency. Clients get video editing, graphic design, websites, digital marketing, SEO and app development from one team, through one point of contact.

### What we are not

- Not a marketplace. Clients don't browse profiles or manage individual freelancers.
- Not a solo freelancer. Every project has a lead and the right specialists behind it.
- Not the cheapest option. We compete on clarity, quality and convenience, not on price.

### The difference, in one paragraph

When a business hires individual freelancers, it also takes on the job of managing them: separate briefs, separate timelines, separate invoices, and the work of making a logo, a website and a set of ads look like they belong together. Freelancing Agency takes that job off the client's desk. Our specialists share one brief, one plan and one project lead, so the work fits together and the client has one conversation instead of five.

### Positioning statement

For startups, small businesses and growing brands that need more than one digital skill, Freelancing Agency is a collaborative team of creative and technical specialists that plans, builds and grows digital projects through a single point of contact. Unlike marketplaces or solo freelancers, we take responsibility for the whole result, not just one task.

### Who we help

- Founders and small business owners building their first proper digital presence
- Growing brands that need regular content, campaigns and updates
- Startups that need a website, an app and a launch plan to work together
- Creators and personal brands that need consistent video and design
- Agencies and teams that need dependable extra hands

### Differentiators (use these as proof points, not slogans)

1. Six digital services through one team
2. One point of contact from brief to delivery
3. Creative and technical people working on the same plan
4. Flexible scope: one service or several, one-off or ongoing
5. Decisions made around usability and business goals, not just looks
6. Clear communication at every stage

---

## 2. Voice and writing rules

**Voice:** a senior colleague who knows the craft and explains it plainly. Confident without boasting, friendly without being casual.

| We are | We are not |
| --- | --- |
| Clear | Vague or clever for its own sake |
| Confident | Boastful or absolute ("the best", "guaranteed") |
| Warm | Overfamiliar or full of exclamation marks |
| Specific | Full of buzzwords |
| Honest | Promising results we can't control |

**Rules**

- Lead with what the reader gets, then how we do it.
- Headlines: short, two lines at most on desktop. Sentence case in body, title case in section headings (matches the current design).
- One idea per paragraph. Two to three sentences per paragraph on the web.
- Say "we" for the team and "you" for the reader.
- No invented numbers, clients, awards, reviews or years of experience. If we don't have proof, we describe the process instead of the result.
- Don't promise rankings, follower counts, sales or "viral" content.
- Avoid: seamless, cutting-edge, leverage, unlock, elevate, synergy, world-class, one-stop shop, game-changer, in today's digital landscape, take your business to the next level.
- Use Indian English spelling (optimise, colour, organisation) in body copy; keep common search spellings in SEO fields where they help.
- Prices in ₹ with Indian digit grouping (₹2,00,000).

---

## 3. Messaging library

**Core idea:** many skills, one team, one conversation.

**Primary line (hero):** Your Ideas Deserve a Whole Team.

**Supporting lines** (use one per page, never stack them):

- Many skills. One team. One point of contact.
- Creative minds and technical hands, working from the same plan.
- From the first sketch to the final launch, with one team.
- The whole team, without the hand-offs.
- Designed together. Built together. Grown together.
- One brief is all it takes.
- Where creative work and technical work stop being separate projects.

**Footer and sign-off tagline:** Many skills. One team. One point of contact.

**Elevator pitch (30 words):** Freelancing Agency is a collaborative team of designers, editors, developers and marketers. We handle video, design, websites, marketing, SEO and apps for you, through one point of contact.

**Short bio (social profiles, 150 characters):** One team for video, design, websites, marketing, SEO and apps. Creative and technical specialists working as one digital agency.

---

## 4. Global elements

### 4.1 Navigation

| Label | Link | Notes |
| --- | --- | --- |
| Home | `/` | |
| Services | `/#services` | Opens the services section on the homepage |
| Portfolio | `/portfolio` | |
| About | `/about` | |
| Blog | `/blog` | |
| Contact | `/contact` | |
| Button: **Start a Project** | `/contact` | Primary navigation CTA |

Mobile menu: same labels, then the **Start a Project** button, the email address and social icons.

### 4.2 Button and link labels

| Context | Label |
| --- | --- |
| Main conversion | Start Your Project |
| Secondary, browsing | Explore Our Services |
| Service page, primary | Get a Project Estimate |
| Service page, secondary | See Our Work |
| Service card link | Explore [Service] |
| Service enquiry (preselects the form) | Discuss a [Service] Project |
| Portfolio card | View Project |
| Portfolio modal | Start a Similar Project |
| About section | Get to Know Us |
| Process / final CTA | Let's Discuss Your Project |
| Blog section | Read the Blog |
| Blog card | Read Article |
| Article end | Talk to Our Team |
| Form submit | Send Project Details |
| Form sending state | Sending… |
| WhatsApp | Chat on WhatsApp |
| 404 | Back to Homepage |
| Generic fallback | Let's Build Something Great |

### 4.3 Footer

**Brand blurb:** A team of designers, editors, developers and marketers working as one digital agency. Video, design, websites, marketing, SEO and apps, planned together and delivered through one point of contact.

**Columns**

- **Company:** About, Portfolio, Blog, Contact
- **Services:** Video Editing, Graphic Design, Website Design & Development, Digital Marketing, SEO, App Development
- **Get in touch:** email address, website, Chat on WhatsApp
- **Small CTA line above the contact list:** Have a project in mind? Start with a short message.

**Bottom bar:** © [Year] Freelancing Agency. All rights reserved. · Privacy Policy · Terms of Service · Many skills. One team. One point of contact.

**Visual direction:** keep the current light slate footer with the logo, four columns and a thin rule above the bottom bar.

---

## 5. Homepage

**URL:** `/`
**SEO title:** Freelancing Agency | Video Editing, Website Design & Marketing *(kept from the SEO pass)*
**Meta description:** Freelancing Agency is one team for video editing, graphic design, website design, digital marketing, SEO and app development. Tell us about your project. *(152 characters)*
**H1:** Freelancing Agency for Video Editing, Website Design & Marketing / Your Ideas Deserve a Whole Team.
*(The keyword line sits inside the H1 as a small eyebrow, as in the current design.)*
**Primary keyword:** freelancing agency
**Secondary keywords:** digital agency in India, video editing and website design agency, freelance digital agency, website design and digital marketing services
**Internal links:** each service page, /portfolio, /about, /blog, /contact
**OG image:** existing brand banner

### 5.1 Hero

- **Eyebrow (process pills):** Idea · Design · Develop · Grow
- **H1 keyword line:** Freelancing Agency for Video Editing, Website Design & Marketing
- **Headline:** Your Ideas Deserve a Whole Team.
- **Supporting description:** Video, design, websites, marketing, SEO and apps, planned together and delivered by one collaborative team. You get one point of contact and work that fits together from the first idea to the final launch.
- **Primary CTA:** Start Your Project → `/contact`
- **Secondary CTA:** Explore Our Services → `#services`
- **Service tiles:** Video Editing · Graphic Design · Websites · Marketing · SEO · Apps
- **Promise strip:**
  - One team / for six services
  - One contact / from start to finish
  - Clear updates / at every stage
  - Quality checked / before delivery
- **Floating card on the illustration:** Six services / One team
- **Slogan card:** Your Vision, / Our Expertise *(existing brand line)*

**Visual direction:** keep the 3D workspace illustration bleeding off the right edge with the soft indigo and magenta wash. Promise strip stays as a row of four icon pairs.
**Image alt:** 3D illustration of a creative workspace with a laptop editing video, a camera, a drawing tablet and a growth chart

### 5.2 Agency introduction

- **Section name:** Who we are
- **Heading:** Not a Marketplace. / A Team That Works Together.
- **Body:**
  Freelancing Agency brings designers, video editors, developers and marketers together as one agency. Each person is a specialist in their own field. What makes the difference is that they work from the same brief, the same plan and the same project lead.
  For you, that means fewer hand-offs and fewer surprises. Your logo, website, videos and campaigns are planned to work together from day one, and you always know who to talk to.
- **CTA:** Get to Know Us → `/about`

**Visual direction:** existing studio canvas illustration on the left, copy on the right.

### 5.3 Services overview

- **Heading:** Six Services. / One Connected Team.
- **Intro:** Most digital projects need more than one skill. A launch needs video and ads, a website needs design and SEO, an app needs UX and a marketing plan. Bring them all to one team.
- **Per service (summary shown in the selector):**

| Service | Summary | Highlights |
| --- | --- | --- |
| Video Editing | Raw footage shaped into clear, engaging stories for social media, YouTube and your brand. | Reels and shorts · YouTube editing · Promotional videos · Corporate videos · Motion graphics · Brand storytelling |
| Graphic Design | Visual identities and everyday creatives that make your brand recognisable wherever it appears. | Brand identity · Logo design · Social media creatives · Marketing materials · Brochures and banners · Creative visual design |
| Website Design & Development | Modern, responsive websites that look good, load fast and make it easy for visitors to get in touch. | Business websites · Landing pages · E-commerce websites · Custom web applications · UI/UX design · Website optimisation |
| Digital Marketing | Campaigns planned around who your customers are, where they spend time and what you want them to do. | Marketing strategy · Social media marketing · Campaign planning · Audience targeting · Lead generation · Brand awareness |
| SEO | Technical, on-page and content work that helps the right people find you through search. | Technical SEO · On-page SEO · Off-page SEO · Keyword research · Content optimisation · Local SEO · Performance monitoring |
| App Development | Android and iOS apps designed around your users and built to fit how your business works. | Android apps · iOS apps · Cross-platform development · React Native · UI/UX design · API integration · Maintenance |

- **Per-service buttons:** Discuss a [Service] Project · Explore [Service]

### 5.4 Why choose us

- **Heading:** Why Businesses Choose / One Team Over Many.
- **Intro:** Hiring separate freelancers means separate briefs, separate timelines and a lot of follow-up. We take that work off your plate.
- **Reasons:**
  1. **One point of contact.** A single project lead keeps track of every task, so you never have to coordinate between people yourself.
  2. **Creative and technical, side by side.** Designers and developers plan together, so ideas are built the way they were imagined.
  3. **Built around your goals.** We ask what the work needs to achieve before we decide how it should look.
  4. **Scope that fits.** Start with one service or bring us in for several. One-off projects and ongoing support both work.
  5. **Quality checked at every step.** Work is reviewed inside the team before it reaches you.
  6. **Clear communication.** Regular updates in plain language, so you always know what's done and what's next.

**Visual direction:** sticky heading on the left with the 3D growth illustration, two-column list of reasons on the right.

### 5.5 Our working process

- **Heading:** How Your Project / Moves Forward.
- **Intro:** Five clear stages, so you always know where your project stands and what comes next.
- **Steps:**
  1. **Discover.** We learn about your business, audience and goals, and agree on what a good result looks like.
  2. **Plan.** You get a clear scope, timeline and estimate, with the right specialists assigned from the start.
  3. **Create.** Design, video, development and marketing move forward together, with progress shared for your feedback.
  4. **Launch.** We test, refine and deliver everything ready to go live, with files and access handed over to you.
  5. **Grow.** After launch, we help you improve, maintain and build on what's working.

### 5.6 Featured projects

- **Heading:** Selected Work / and Concepts.
- **Intro:** Sample concepts show the kind of projects we take on. Each one is labelled, and full case studies replace them as client work goes live.
- **Filters:** All · Websites · Branding · Marketing · Video
- **Card label for samples:** Sample concept
- **Link under the grid:** View Full Portfolio → `/portfolio`

### 5.7 Client testimonials

**Rule:** this section stays hidden until there is at least one real testimonial with the client's permission. It is controlled in `lib/data/testimonials.ts` (set `placeholder: false` on real entries).

When live:

- **Heading:** In Our Clients' Words.
- **Intro:** Feedback from businesses we've worked with, shared with their permission.
- **Card format:** quote (two or three sentences), name, role, company, service delivered.

**How to collect real testimonials:** ask clients one question after delivery: "What was it like working with us, and what changed after the project?" Use their words, lightly edited for length, and get written approval.

### 5.8 Blog highlights

- **Heading:** Guides and Ideas / From Our Team.
- **Intro:** Practical articles on websites, SEO, video, design and marketing, written for business owners who want straight answers.
- **Cards:** the three latest articles
- **CTA:** Read the Blog → `/blog`

### 5.9 FAQ

- **Heading:** Questions We / Hear Often.
- **Intro:** Straight answers about how we work, what we offer and what to expect.

1. **What is Freelancing Agency?**
   Freelancing Agency is a team of freelance creatives and developers working as one digital agency. We offer video editing, graphic design, website design and development, digital marketing, SEO and app development, all through a single point of contact.
2. **How is this different from hiring individual freelancers?**
   You get the specialist skills of freelancers without managing them yourself. One project lead handles the brief, timeline and quality checks, and the whole team works from the same plan, so the pieces fit together.
3. **Can I hire you for just one service?**
   Yes. Many projects start with a single service, such as a website or a set of reels. You can add more whenever it makes sense.
4. **How much does a project cost?**
   It depends on the scope. After a short conversation about what you need, we send a written estimate with what's included and the timeline, before any work begins.
5. **How do we communicate during a project?**
   Through one project lead, by email, WhatsApp and video calls. You'll get regular updates and clear points where we need your feedback.
6. **Do you work with clients outside India?**
   Yes. We work with businesses across India and internationally. Projects run online, and we plan calls around your time zone.
7. **What do you need from me to get started?**
   A short description of your project, your goals and any deadlines. If you have brand files, references or examples you like, share those too. We'll take it from there.

### 5.10 Final CTA (contact section)

- **Heading:** Have a Project in Mind? / Let's Talk It Through.
- **Intro:** Tell us what you're planning. We'll reply by email with questions, a suggested approach and the next steps.
- **Contact rows:** Email us · Website
- **WhatsApp button:** Chat on WhatsApp
- **Form:** see section 10.3

---

## 6. About Us

**URL:** `/about`
**SEO title:** About Us: A Collaborative Digital Agency Team
**Meta description:** Meet Freelancing Agency: designers, editors, developers and marketers working as one team, with one point of contact for every digital project. *(146 characters)*
**H1:** About Freelancing Agency / Specialists by Craft. One Team by Design.
**Primary keyword:** about Freelancing Agency
**Secondary keywords:** collaborative digital agency, freelance creative team, digital agency India
**Internal links:** /portfolio, each service page, /contact
**Image alt:** 3D illustration of a creative studio desk with design and development tools

### 6.1 Hero

- **Eyebrow:** About us
- **Headline:** Specialists by Craft. / One Team by Design.
- **Intro:** We're a team of designers, video editors, developers and marketers who decided to work together instead of separately. The result is an agency that offers many skills without the overhead of managing many people.
- **CTAs:** Start Your Project · See Our Work

### 6.2 Brand story

- **Heading:** Why We Work / the Way We Do.
- **Body:**
  Ask any business owner who has built an online presence piece by piece and you'll hear a familiar story. One person designed the logo. Someone else built the website. A third person edited the videos. Each did their part, but nobody made sure the parts worked together, so the owner ended up doing that job.
  Freelancing Agency exists to fix that. We bring the specialists together, give them one shared brief and one project lead, and take responsibility for the whole result. You still get people who are experts in their craft. You just don't have to manage them.
  `[Optional: add the founding year, where the team is based and a line about the founders once you're ready to share it.]`

### 6.3 Who we are

- **Heading:** Who We Are
- **Body:** A collaborative team of freelance professionals across six disciplines: video editing, graphic design, website design and development, digital marketing, SEO and app development. Each project brings together the people it needs, led by one person who stays with it from start to finish.
- **Team grid:** `[Placeholder: add team members with photo, name, role and one line about their focus. Leave this out until real profiles are ready.]`

### 6.4 Mission

- **Heading:** Our Mission
- **Body:** To make professional digital work easier to get right, by giving businesses one capable team that plans, creates and builds with them.

### 6.5 Vision

- **Heading:** Our Vision
- **Body:** A future where any business, whatever its size, can work with a full creative and technical team without the cost and complexity that usually comes with it.

### 6.6 Values

- **Heading:** What We Value
1. **Clarity.** Plain language, clear scopes and no surprises on timelines or invoices.
2. **Craft.** We care about the details, because people notice them even when they can't name them.
3. **Collaboration.** The best ideas come from designers, developers and marketers working in the same room.
4. **Ownership.** Once we take on a project, we treat the result as ours too.
5. **Honesty.** We tell you what we think will work, what won't, and what we can't promise.

### 6.7 How our team works

- **Heading:** How Our Team Works
- **Intro:** Behind every project is a simple structure that keeps things moving.
1. **A project lead for every client.** Your main contact owns the plan, the timeline and the updates.
2. **The right specialists, not a fixed squad.** We bring in the skills your project needs and nothing you don't.
3. **One shared brief.** Everyone works from the same goals, audience and brand guidelines.
4. **Internal reviews before yours.** Work is checked by the team before it reaches you, so your feedback goes on the details that matter.

### 6.8 Our approach to client projects

- **Heading:** Our Approach to / Your Project.
1. **Goals before deliverables.** We start with what the work should achieve, then decide what to make.
2. **Usability before decoration.** Good-looking work still has to be easy to use, read and act on.
3. **Small, visible steps.** You see progress early and often, which keeps the project on track.
4. **Built to last after launch.** Files, logins and documentation are handed over, and support is there if you need it.

### 6.9 CTA

- **Heading:** Let's Build / Something Great.
- **Body:** Whether you need one service or the whole team, start with a short message about your project.
- **Buttons:** Start Your Project · Explore Our Services

**Visual direction:** light grid backdrop hero like the service pages, studio illustration beside the brand story, values as a numbered row list, approach as a two-column list, final CTA as an indigo band.

---

## 7. Services

### 7.0 Services overview (homepage section and footer)

See 5.3. There is no separate `/services` page; the Services navigation link opens the homepage section, and each service has its own page.

Each service page follows the same structure:

1. Hero (headline, introduction, CTAs)
2. Problems we solve
3. What we offer
4. Key benefits
5. Our process
6. Why choose us
7. FAQs
8. Related blog articles (automatic)
9. Other services
10. CTA band and contact form

Shared section headings on every service page:

| Section | Heading |
| --- | --- |
| Problems | Sound Familiar? |
| What we offer | What We Offer |
| Benefits | What You Get |
| Process | How We Work on [Service] |
| Why us | Why Choose Freelancing Agency |
| FAQs | [Service] / Questions, Answered. |
| Other services | Bring In the / Rest of the Team. *(intro: Most projects need more than one skill. Add any of these to your plan.)* |

---

### 7.1 Video Editing

**URL:** `/services/video-editing`
**SEO title:** Video Editing Services for Reels, Ads & YouTube
**Meta description:** Video editing services for reels, YouTube, promotional and corporate videos, with motion graphics and brand storytelling. Share your footage with us.
**H1:** Video Editing Services / Footage In. Stories Out.
**Primary keyword:** video editing services
**Secondary keywords:** reels editing service, YouTube video editor, corporate video editing, promotional video editing, motion graphics services, video editing agency India
**Internal links:** Graphic Design (thumbnails, brand assets), Digital Marketing (video ads), blog: video editing styles for business marketing
**Image alt:** 3D illustration of a video editing timeline with a clapperboard and play button

**Hero**
- **Headline:** Footage In. Stories Out.
- **Introduction:**
  Good footage is only half a video. The other half is the edit: what to keep, what to cut, and how to hold attention until the last frame. Our editors turn raw clips into reels, YouTube videos, promos and brand films that people actually watch.
  You share footage and a brief. We handle the story structure, pacing, colour, sound, captions and motion graphics, and deliver every format your platforms need.
- **CTAs:** Get a Project Estimate · See Our Work

**Problems we solve**
1. **Footage that never gets posted.** Hours of recordings sit on a drive because nobody has time to edit them.
2. **Videos that lose people early.** Slow openings and long pauses send viewers scrolling in the first few seconds.
3. **Content that doesn't look like you.** Every video has a different style, so your brand is hard to recognise.
4. **An editor who disappears.** Missed deadlines make it hard to post consistently.

**What we offer**
- **Social media reels and shorts.** Vertical edits for Instagram, YouTube Shorts and other platforms, with hooks, captions and trending formats used where they fit.
- **YouTube video editing.** Long-form edits with clean cuts, b-roll, graphics and chapters that keep viewers watching.
- **Promotional videos.** Product launches, offers and ads edited to explain quickly and end with a clear call to action.
- **Corporate videos.** Company profiles, interviews, training and event videos with a polished, professional finish.
- **Motion graphics.** Animated titles, lower thirds, logo reveals and simple explainer animations.
- **Brand storytelling.** Short films that show what your business stands for, built around your people, customers and process.

**Key benefits**
1. **Post consistently.** A dependable editing team means your content calendar actually happens.
2. **Hold attention.** Pacing, hooks and sound design keep viewers watching longer.
3. **Look recognisably you.** Fonts, colours and caption styles stay consistent across every video.
4. **Ready for every platform.** Each video is exported in the sizes and formats where it will run.

**Our process**
1. **Brief.** Tell us the goal, audience, platform and references you like.
2. **Rough cut.** We build the story first, so structure is agreed before polish.
3. **Polish.** Colour, sound, captions, graphics and music are added.
4. **Deliver.** Final files arrive in every size you need, with revisions as agreed.

**Why choose us**
- Editors who work alongside designers, so thumbnails, titles and graphics match your brand
- Marketing input on hooks and calls to action, not just cuts
- One contact for one-off videos or a monthly content plan
- Clear revision rounds agreed before work starts

**FAQs**
1. **What kind of videos do you edit?** Reels and shorts, YouTube videos, promotional and ad videos, corporate and company profile videos, event highlights, podcasts and explainers with motion graphics.
2. **How long does editing take?** It depends on the length and complexity of the video. Short-form edits usually take a few working days, and longer videos take more. We confirm the timeline before we start.
3. **How do I send my footage?** Through a shared drive link such as Google Drive or Dropbox. We'll share a simple checklist of what to include.
4. **Can you edit videos every month?** Yes. Many clients prefer a monthly plan for a set number of reels or videos so they can post consistently without hiring an in-house editor.
5. **Do you add music and captions?** Yes. We add captions and use music and sound effects from properly licensed sources. If you have your own brand music, we'll use that.

**CTA**
- **Heading:** Got Footage? / Let's Make It Work Harder.
- **Body:** Send us a short brief and a sample clip. We'll suggest a style, a timeline and an estimate.
- **Button:** Discuss a Video Project

**Visual direction:** existing 3D video illustration in the hero; problems as a two-column list with small warning-tone icons; offers as cards with the service accent colour.

---

### 7.2 Graphic Design

**URL:** `/services/graphic-design`
**SEO title:** Graphic Design & Logo Design Services
**Meta description:** Graphic design services for logos, brand identity, social media creatives, brochures, banners and marketing materials that keep your brand consistent.
**H1:** Graphic Design Services / Design That Makes You Recognisable.
**Primary keyword:** graphic design services
**Secondary keywords:** logo design services, brand identity design, social media creatives, brochure design, banner design, graphic design agency India
**Internal links:** Website Design (applying the identity online), Digital Marketing (ad creatives), Video Editing (motion versions)
**Image alt:** 3D illustration of a design workspace with a pen tool, colour swatches and layout grid

**Hero**
- **Headline:** Design That Makes / You Recognisable.
- **Introduction:**
  People decide whether a business looks trustworthy in seconds, often before reading a word. Consistent, well-made design earns that trust. It makes your brand easy to recognise and your message easy to understand.
  We design logos and brand identities, then carry them through everything your customers see: social posts, brochures, banners, ads and presentations.
- **CTAs:** Get a Project Estimate · See Our Work

**Problems we solve**
1. **A logo that doesn't fit anymore.** Your business has grown but your identity still looks like day one.
2. **Every post looks different.** Without a system, social media feels random and forgettable.
3. **Last-minute marketing materials.** Brochures and banners get rushed and don't match the rest of the brand.
4. **No brand guidelines.** Staff and vendors guess at colours and fonts, and it shows.

**What we offer**
- **Brand identity.** Colour palette, typography, visual style and a short brand guide your team can follow.
- **Logo design.** Original logo concepts with variations for web, social, print and small sizes.
- **Social media creatives.** Post and story templates plus ready-to-publish designs for your content calendar.
- **Marketing materials.** Presentations, flyers, menus, catalogues and stationery.
- **Brochures and banners.** Print-ready brochures, standees, hoardings and web banners.
- **Creative visual design.** Campaign key visuals, ad creatives and illustrations for special projects.

**Key benefits**
1. **Instant recognition.** A consistent look makes your brand familiar faster.
2. **More credibility.** Professional design tells customers you take your business seriously.
3. **Faster marketing.** Templates and guidelines make every future post or flyer quicker to produce.
4. **Files you own.** Final and editable files are handed over at the end of the project.

**Our process**
1. **Discovery.** We learn about your audience, competitors and the impression you want to make.
2. **Concepts.** You see initial directions early, with the thinking behind each.
3. **Refinement.** We develop the chosen direction through agreed revision rounds.
4. **Handover.** You get final files for web, social and print, plus a simple usage guide.

**Why choose us**
- Designers who work with our developers and marketers, so the identity works on screens and in campaigns
- Concepts explained in plain language, not design jargon
- Brand systems built for everyday use, not just a logo file
- One contact for everything from a single logo to a full rebrand

**FAQs**
1. **What's included in a brand identity package?** Usually a logo with variations, a colour palette, typography, a few key templates and a short guide that explains how to use them. We'll tailor it to what your business needs.
2. **How many logo concepts will I see?** We typically present two to three directions, then refine the one you choose through agreed revision rounds.
3. **Do I get the source files?** Yes. You receive final files such as SVG, PNG and PDF, plus editable source files once the project is complete.
4. **Can you design social media posts every month?** Yes. We can set up templates and design a regular set of posts that match your content plan.
5. **Can you refresh an existing logo instead of starting over?** Yes. If your current logo has recognition worth keeping, we can modernise it rather than replace it.

**CTA**
- **Heading:** Ready for a Brand / People Remember?
- **Body:** Tell us about your business and what you want people to feel when they see it.
- **Button:** Discuss a Design Project

---

### 7.3 Website Design & Development

**URL:** `/services/website-design`
**SEO title:** Website Design & Development Services
**Meta description:** Website design and development for business websites, landing pages, e-commerce and custom web apps. Responsive, fast and built to bring enquiries.
**H1:** Website Design & Development Services / Websites That Work as Hard as You Do.
**Primary keyword:** website design and development services
**Secondary keywords:** business website design, landing page design, e-commerce website development, custom web application development, responsive web design, website design company India
**Internal links:** SEO, Graphic Design, Digital Marketing (landing pages for campaigns), blog: website development cost in India
**Image alt:** 3D illustration of a responsive website shown on a laptop and phone

**Hero**
- **Headline:** Websites That Work / as Hard as You Do.
- **Introduction:**
  Your website is often the first place a customer decides whether to trust you. It needs to explain what you do in seconds, work on every screen, and make it easy to take the next step.
  We design and develop business websites, landing pages, online stores and custom web applications. Design, development, content structure and search basics are handled by one team, so nothing gets lost between them.
- **CTAs:** Get a Project Estimate · See Our Work

**Problems we solve**
1. **An outdated website.** It looks old, loads slowly and doesn't reflect the business you are today.
2. **Visitors who don't enquire.** People land on the site but can't quickly find what they need or how to contact you.
3. **Broken on mobile.** Most visitors are on their phones, and the site wasn't built for them.
4. **A site you can't update.** Every small change needs a developer and a wait.

**What we offer**
- **Business websites.** Multi-page websites that explain your services clearly and guide visitors to get in touch.
- **Landing pages.** Focused pages for campaigns, launches and lead generation.
- **E-commerce websites.** Online stores with product pages, cart, payments and order notifications.
- **Custom web applications.** Portals, dashboards, booking systems and tools built around your workflow.
- **UI/UX design.** Page structure, wireframes and interface design that make the site easy to use.
- **Responsive development.** Layouts that work well on phones, tablets and desktops.
- **Website optimisation.** Speed, accessibility and on-page SEO improvements for new and existing sites.

**Key benefits**
1. **A clear first impression.** Visitors understand what you do and why it matters within seconds.
2. **More enquiries from the same traffic.** Clear structure and calls to action make it easy to take the next step.
3. **Fast on every device.** Modern builds that load quickly and work on any screen size.
4. **Ready for search and growth.** SEO basics, analytics and a structure that can grow with your business.

**Our process**
1. **Plan.** We map your goals, pages, content and features.
2. **Design.** Wireframes first, then full visual designs for your feedback.
3. **Build.** Development, content entry, forms and integrations, tested across devices.
4. **Launch and support.** Go-live, analytics setup, handover and help after launch.

**Why choose us**
- Designers and developers on the same team, so the build matches the design
- SEO and marketing input from the start, not bolted on later
- Clear quotes that list what's included
- Training and documentation so you can manage everyday updates

**FAQs**
1. **How long does a website take?** A landing page usually takes one to two weeks. A multi-page business website typically takes three to six weeks, depending on content, features and feedback time. We confirm the timeline in your estimate.
2. **Will my website work on mobile phones?** Yes. Every site we build is responsive and tested on phones, tablets and desktops.
3. **Is SEO included?** Every site includes on-page SEO basics: page titles, meta descriptions, structured data, a sitemap and good performance. Ongoing SEO is available as a separate service.
4. **Can I update the website myself?** Yes, if you'd like to. We can set up an easy way to edit content and show you how to use it.
5. **Do you redesign existing websites?** Yes. We can redesign your current site, move your content across and keep your existing search rankings in mind during the switch.

**CTA**
- **Heading:** Let's Build a Website / That Brings in Business.
- **Body:** Share what your website needs to do and we'll send a clear scope, timeline and estimate.
- **Button:** Discuss a Website Project

---

### 7.4 Digital Marketing

**URL:** `/services/digital-marketing`
**SEO title:** Digital Marketing Services for Social Media & Ads
**Meta description:** Digital marketing services covering strategy, social media marketing, campaign planning, audience targeting, lead generation and brand awareness.
**H1:** Digital Marketing Services / Marketing With a Plan Behind It.
**Primary keyword:** digital marketing services
**Secondary keywords:** social media marketing services, lead generation services, paid ads management, digital marketing agency India, campaign planning
**Internal links:** Video Editing (ad videos), Graphic Design (creatives), SEO, Website Design (landing pages)
**Image alt:** 3D illustration of a megaphone with social media icons and campaign charts

**Hero**
- **Headline:** Marketing With a / Plan Behind It.
- **Introduction:**
  Posting more isn't the same as marketing better. Good digital marketing starts with knowing who your customers are, where they spend their time and what would make them act.
  We plan and run social media, paid campaigns and content that support clear business goals, whether that's more enquiries, more sales or a stronger brand. Because our designers and editors are on the same team, the creative is made for the campaign, not added at the end.
- **CTAs:** Get a Project Estimate · See Our Work

**Problems we solve**
1. **Posting without a plan.** Content goes out, but nobody can say what it's achieving.
2. **Ad spend that disappears.** Campaigns run, money goes out and the results are unclear.
3. **The wrong audience.** Your posts reach people who were never going to buy.
4. **No time to keep up.** Marketing slips whenever the business gets busy.

**What we offer**
- **Digital marketing strategy.** A plan built around your goals, audience, budget and the channels that make sense for you.
- **Social media marketing.** Content planning, creatives, publishing and community management for the platforms your customers use.
- **Campaign planning.** Launches, offers and seasonal campaigns planned from message to creative to follow-up.
- **Audience targeting.** Paid campaigns on Meta, Google and LinkedIn aimed at the people most likely to respond.
- **Lead generation.** Campaigns and landing pages designed to bring in enquiries you can follow up.
- **Brand awareness.** Consistent content and reach campaigns that make your business familiar to new people.

**Key benefits**
1. **Clear direction.** Every activity is tied to a goal you've agreed on.
2. **Budget well spent.** Campaigns are monitored and adjusted based on what's working.
3. **Creative that fits.** Ads, posts and videos come from the same team that plans the campaign.
4. **Reports you can read.** Plain-language updates on what happened and what we'll change next.

**Our process**
1. **Understand.** Your business, audience, competitors and current marketing.
2. **Plan.** Goals, channels, content and budget agreed in writing.
3. **Launch.** Creatives produced, campaigns set up and content published.
4. **Measure and improve.** Regular reviews, reports and adjustments.

**Why choose us**
- Strategy, design, video and landing pages from one team
- Honest advice on budget and channels, including when not to spend
- Reporting focused on enquiries and sales, not just likes
- Flexible engagement: a single campaign or ongoing support

**FAQs**
1. **Which platforms do you work with?** Instagram and Facebook, Google Search and YouTube, and LinkedIn for B2B audiences. We recommend platforms based on where your customers spend time.
2. **What budget do I need?** You can start with a modest monthly ad budget. We'll suggest a starting amount after looking at your goals, market and the cost of reaching your audience.
3. **How do you report results?** You get a regular report showing reach, clicks, enquiries, cost per enquiry and what we plan to change next, written in plain language.
4. **Can you guarantee a number of leads or sales?** No honest marketer can. Results depend on your market, offer and budget. What we can promise is careful planning, close monitoring and clear reporting.
5. **Do you create the ads and content too?** Yes. Our designers and video editors produce the creatives, so they match the campaign and your brand.

**CTA**
- **Heading:** Let's Plan Marketing / That Moves the Needle.
- **Body:** Tell us your goal and current marketing setup. We'll suggest where to start.
- **Button:** Discuss a Marketing Project

---

### 7.5 SEO

**URL:** `/services/seo-services`
**SEO title:** SEO Services to Rank Higher on Google
**Meta description:** SEO services covering technical SEO, on-page and off-page work, keyword research, content optimisation and local SEO, with clear progress reports.
**H1:** SEO Services / Be Found by the People Searching for You.
**Primary keyword:** SEO services
**Secondary keywords:** technical SEO, local SEO services, on-page SEO, keyword research services, SEO agency India, SEO for small business
**Internal links:** Website Design, Digital Marketing, blog: local SEO for Indian businesses
**Image alt:** 3D illustration of a search bar, magnifying glass and rising ranking chart

**Hero**
- **Headline:** Be Found by the People / Searching for You.
- **Introduction:**
  Every day, people search for the products and services you offer. SEO helps your website show up for those searches, so customers can find you when they're ready to act.
  We look after the technical health of your site, the content on your pages and the signals that build trust with search engines. You get clear priorities and regular reports, without the jargon.
- **CTAs:** Get a Project Estimate · See Our Work

**Problems we solve**
1. **Invisible on Google.** Competitors show up for your services and you don't.
2. **Traffic that doesn't convert.** Visitors arrive for the wrong searches and leave.
3. **Hidden technical problems.** Slow pages, broken links or indexing issues hold the site back.
4. **No idea what's working.** There's no clear view of rankings, traffic or progress.

**What we offer**
- **Technical SEO.** Site speed, crawling, indexing, structured data and mobile usability.
- **On-page SEO.** Page titles, headings, content structure and internal links for your key pages.
- **Off-page SEO.** Building genuine mentions and links from relevant, reputable websites.
- **Keyword research.** Finding the searches your customers actually use, and which ones to target first.
- **Content optimisation.** Improving existing pages and planning new content around search intent.
- **Local SEO.** Google Business Profile, local pages and listings so you show up in your city.
- **SEO performance monitoring.** Search Console and analytics setup with regular, readable reports.

**Key benefits**
1. **Steady, earned visibility.** Organic traffic keeps working without paying for every click.
2. **Visitors with intent.** People arrive looking for exactly what you offer.
3. **A healthier website.** Technical fixes improve the experience for every visitor.
4. **Clear progress.** You see what changed, what improved and what's next.

**Our process**
1. **Audit.** A technical and content review of your website and competitors.
2. **Prioritise.** A plan that focuses on the changes most likely to matter.
3. **Implement.** Fixes, page improvements, content and local listings.
4. **Monitor and report.** Ongoing tracking, monthly updates and adjustments.

**Why choose us**
- SEO specialists who work with our developers, so technical fixes actually get made
- Content and design support in the same team
- Honest timelines, with no ranking guarantees
- Reports written for business owners, not SEO specialists

**FAQs**
1. **How long does SEO take to show results?** Technical fixes can help within weeks, but meaningful ranking improvements usually take three to six months, depending on competition and your website's starting point.
2. **Can you guarantee a number one ranking?** No. Nobody controls Google's rankings, and anyone who guarantees a position should be treated with caution. We focus on the work that improves your chances and report progress openly.
3. **Do you offer local SEO?** Yes. We optimise your Google Business Profile, local pages and listings so you appear for searches in your area and on Google Maps.
4. **What's the difference between on-page and off-page SEO?** On-page SEO improves your own website: content, structure and technical health. Off-page SEO builds trust from other websites through genuine mentions and links.
5. **Do I need SEO if I already run ads?** Ads bring traffic while you pay for them. SEO builds visibility that keeps working over time. Most businesses benefit from a mix of both.

**CTA**
- **Heading:** Let's Get Your Website / Found.
- **Body:** Share your website and the services you want to be found for. We'll start with a review and clear next steps.
- **Button:** Discuss an SEO Project

---

### 7.6 App Development

**URL:** `/services/app-development`
**SEO title:** Mobile App Development for Android & iOS
**Meta description:** App development for Android and iOS: cross-platform React Native apps, UI/UX design, API integration and ongoing maintenance for your business.
**H1:** Mobile App Development Services / Apps Your Users Will Want to Open.
**Primary keyword:** app development services
**Secondary keywords:** mobile app development company India, Android app development, iOS app development, React Native app development, cross-platform app development
**Internal links:** Website Design (web apps), Graphic Design (app branding), Digital Marketing (launch campaign)
**Image alt:** 3D illustration of a smartphone with app screens and interface components

**Hero**
- **Headline:** Apps Your Users / Will Want to Open.
- **Introduction:**
  A good app feels simple to use, even when there's a lot happening behind it. Getting there takes careful planning, thoughtful design and solid engineering working together.
  We design and build Android and iOS apps around your business needs and your users' habits, from the first wireframe to launch on the app stores and the updates that follow.
- **CTAs:** Get a Project Estimate · See Our Work

**Problems we solve**
1. **An idea without a plan.** You know what the app should do but not how to scope, design or build it.
2. **Two platforms, double the cost.** Building separate Android and iOS apps feels out of reach.
3. **An app people don't use.** Confusing screens and slow performance lead to uninstalls.
4. **No one to maintain it.** Updates, bug fixes and new OS versions pile up after launch.

**What we offer**
- **Android app development.** Apps built for the wide range of Android devices your customers use.
- **iOS app development.** Apps that follow Apple's design and review guidelines.
- **Cross-platform development.** One codebase for Android and iOS, saving time and budget.
- **React Native applications.** Fast, native-feeling apps built with a widely used, well-supported framework.
- **UI/UX design.** User flows, wireframes and interface design tested for clarity.
- **API integration.** Connections to payment gateways, maps, CRMs, booking systems and your own backend.
- **Application maintenance.** Bug fixes, OS updates, performance improvements and new features.

**Key benefits**
1. **A clear plan before code.** Features, screens and costs are agreed upfront.
2. **Both platforms, one build.** Cross-platform development keeps costs and timelines manageable.
3. **Easy to use.** Design decisions are made around how real users will move through the app.
4. **Support after launch.** Your app keeps working as devices, operating systems and your business change.

**Our process**
1. **Scope.** Define users, features and priorities, and plan a first version.
2. **Design.** User flows, wireframes and interface design for your approval.
3. **Develop and test.** Build in stages, with test versions you can try on your own phone.
4. **Launch and maintain.** Store submission, launch support and ongoing updates.

**Why choose us**
- UX designers and developers working together from the first screen
- Branding and launch marketing available from the same team
- Honest advice on scope, including what can wait for version two
- Maintenance plans so your app doesn't stall after launch

**FAQs**
1. **Do you build apps for both Android and iOS?** Yes. We usually use React Native to build one app that runs on both, which saves time and cost. If your project needs fully native development, we'll tell you.
2. **How much does app development cost?** It depends on features, design and integrations. Share your idea and we'll send a clear estimate with timelines, often starting with a focused first version.
3. **Will you publish the app to the stores?** Yes. We prepare store listings and handle submission to the Google Play Store and Apple App Store, under your developer accounts.
4. **Can you take over an existing app?** Often, yes. We'll review the code and documentation first and tell you honestly what's involved.
5. **Who owns the app and the code?** You do. Code, design files and store accounts are handed over at the end of the project, as set out in the agreement.

**CTA**
- **Heading:** Have an App Idea? / Let's Map It Out.
- **Body:** Describe what you want your app to do. We'll help you shape a first version and send an estimate.
- **Button:** Discuss an App Project

---

## 8. Portfolio and case studies

**URL:** `/portfolio`
**SEO title:** Portfolio: Websites, Branding, Video & Marketing Work
**Meta description:** Explore the kind of website, branding, video and marketing projects Freelancing Agency takes on, and how every case study is structured.
**H1:** Our Portfolio / Work That Shows How We Think.
**Primary keyword:** digital agency portfolio
**Secondary keywords:** website design portfolio, branding portfolio, video editing portfolio, case studies
**Internal links:** each service page, /contact
**Image alt pattern:** 3D preview of [project name], a [category] project for a [industry] business

### 8.1 Introduction

- **Eyebrow:** Portfolio
- **Headline:** Work That Shows / How We Think.
- **Intro:** Every project starts with a business problem and ends with something people can use. The projects below are labelled sample concepts that show the kind of work we take on. Each is replaced by a full case study as client work goes live.
- **Honesty note (shown under the grid):** Sample concepts are illustrations of our approach, not client projects. We don't publish client names or results without permission.

### 8.2 Project categories

- **Websites.** Business websites, landing pages, online stores and web apps designed to be clear, fast and easy to act on.
- **Branding.** Logos, identities and brand systems that make a business recognisable and consistent.
- **Marketing.** Campaigns, creatives and landing pages planned around a clear goal and audience.
- **Video.** Reels, YouTube videos, promos and brand films edited for attention and platform.
- *(Add **Apps** and **SEO** categories once there is a project to show in each.)*

### 8.3 Case study structure

Every case study uses the same five parts, so visitors can compare projects quickly:

| Part | Heading on the page | What to write |
| --- | --- | --- |
| Overview | Project Overview | Client, industry, location, timeline and a one-sentence summary. |
| Challenge | The Challenge | The business problem in the client's terms. What wasn't working and why it mattered. |
| Solution | Our Solution | What the team did and why. Mention the key decisions, not every task. |
| Services | Services Delivered | The services and specialists involved. Link to each service page. |
| Outcome | The Outcome | Real, verified results only, with the timeframe. If there are no numbers yet, describe what was delivered and what the client can now do. |

**Template for a real case study**

- Client: `[Client name, or "A [industry] business in [city]" if anonymised]`
- Industry: `[Industry]`
- Timeline: `[e.g. 6 weeks]`
- Challenge: `[Two or three sentences]`
- Solution: `[Three or four sentences]`
- Services delivered: `[List]`
- Outcome: `[Verified result with timeframe, e.g. "Enquiries through the website rose from X to Y per month between March and June." Leave blank until confirmed.]`
- Client quote: `[Optional, with written permission]`

### 8.4 Sample concepts (current cards)

All six are labelled **Sample concept**. The modal shows the brief and our approach, and an outcome line that reads: *Sample concept. Client results will be shared here once a live project is published.*

| Project | Category | Challenge (concept brief) | Our approach |
| --- | --- | --- | --- |
| Café Website Concept | Websites | A neighbourhood café wants regulars to check the menu, order ahead and book tables from their phones. | A menu-first, mobile-first site with online ordering and table booking one tap away. |
| Fitness Studio Identity | Branding | A boutique training studio needs an identity that feels energetic but premium. | A bold logo, colour system and social templates the studio team can use every week. |
| Property Launch Campaign | Marketing | A new residential project needs qualified enquiries before launch. | Targeted Meta and Instagram campaigns with matching creatives and a focused landing page. |
| Fashion Label Reels | Video | A fashion label wants to show new collections in a way that suits short-form feeds. | A monthly set of reels with consistent titles, pacing and styling ideas. |
| Jewellery Online Store | Websites | A jewellery retailer wants to sell online while keeping a personal touch. | An online store with collection pages, product zoom and WhatsApp enquiries. |
| Dental Clinic Rebrand | Branding | A family dental clinic looks dated and clinical. | A calmer, modern identity applied across signage and print materials. |

### 8.5 CTA

- **Heading:** Your Project Could / Be the Next Case Study.
- **Body:** Tell us what you're working on and which services you think you'll need.
- **Buttons:** Start Your Project · Explore Our Services

**Visual direction:** same grid of 3D project thumbnails as the homepage, with category filter chips. Category descriptions as a four-column row above the grid. Case study structure as a numbered row list.

---

## 9. Blog

**URL:** `/blog`
**SEO title:** Blog: Website, SEO, Video & Design Guides *(kept from the blog build)*
**Meta description:** Practical guides from Freelancing Agency on website costs, SEO, video editing, branding, digital marketing and app development for Indian businesses.
**H1:** Clear Answers for Businesses Growing Online.
**Primary keyword:** digital marketing blog India
**Secondary keywords:** website cost India, SEO guide, video marketing tips, branding guide
**Internal links:** every article links to its service page; category hubs link to each other

### 9.1 Landing introduction

- **Eyebrow:** The Freelancing Agency Blog
- **Headline:** Clear answers for businesses / growing online.
- **Intro:** Practical guides on websites, SEO, video, design, marketing and apps: what they cost, how they work and how to choose the right team. Written by the people who do the work.

### 9.2 Category descriptions

| Category | Description |
| --- | --- |
| Websites | Costs, platforms and features to plan a business website that brings in enquiries. |
| SEO | Practical search optimisation for startups and local businesses, without ranking promises. |
| Video | Formats, styles and workflows for business video on Instagram, YouTube and ads. |
| Design | Logos, brand identity and creatives that help a young business look established. |
| Marketing | Lead generation, social media and paid ads planned around a small-business budget. |
| Apps | Costs, frameworks and planning for turning a business idea into an Android and iOS app. |
| Agency Insights | How to choose, brief and work with freelancers and agencies on your digital projects. |

### 9.3 Featured article descriptions

| Article | Card description |
| --- | --- |
| How Much Does Website Development Cost in India? | Estimated price ranges by website type, what drives the cost, yearly running costs and how to compare quotes fairly. |
| Local SEO for Indian Businesses | A practical checklist for showing up in "near me" searches and Google Maps, from your Business Profile to local pages. |
| Video Editing Styles for Business Marketing | The editing styles that suit reels, ads, explainers and brand films, and how to brief an editor for each. |
| Freelancer vs Agency: Which Should You Hire? | An honest comparison of cost, reliability and coordination, and when each option makes more sense. |

### 9.4 Article layout copy

- **Above the title:** category pill · reading time · published date
- **Author box:** Written by the Freelancing Agency team. `[Add named authors and short bios when ready.]`
- **Table of contents title:** In this article
- **Share label:** Share this article
- **End-of-article CTA (default):**
  - Heading: Planning something similar?
  - Body: Tell us about your project and we'll reply with a clear scope, timeline and estimate.
  - Buttons: Talk to Our Team · Explore our [service] service
- **Sidebar service box:** Need help with [service]? / See our [Service] service
- **Related articles title:** Keep reading
- **Blog page closing CTA:** Have a project in mind? Ask us directly. / Tell us what you're planning and we'll reply with a clear scope, timeline and estimate. One team for design, development, video and marketing. / Button: Start Your Project

---

## 10. Contact Us

**URL:** `/contact`
**SEO title:** Contact Us: Start Your Project
**Meta description:** Tell Freelancing Agency about your project: video, design, website, marketing, SEO or app. One team, one point of contact and a clear estimate. *(144 characters)*
**H1:** Contact Freelancing Agency / Let's Talk About What You're Building.
**Primary keyword:** contact Freelancing Agency
**Secondary keywords:** hire a digital agency, get a website quote, project enquiry
**Internal links:** service pages, /portfolio, /about
**Image alt:** 3D illustration of a paper plane leaving an envelope

### 10.1 Hero

- **Eyebrow:** Contact
- **Headline:** Let's Talk About / What You're Building.
- **Intro:** Whether you have a detailed brief or just an idea, start here. Tell us what you need and we'll come back with questions, a suggested approach and a clear estimate.

### 10.2 What happens next

1. **We read your message.** Your project lead reviews the details and any links you share.
2. **We get in touch.** We reply by email with questions or to set up a short call.
3. **You get a clear estimate.** A written scope, timeline and price, with no obligation.

### 10.3 Project inquiry form

| Field | Label | Placeholder | Helper text | Required |
| --- | --- | --- | --- | --- |
| Name | Your name | Your full name | | Yes |
| Email | Email address | you@company.com | We'll reply to this address. | Yes |
| Company | Company or brand | Your business name | | Optional |
| Service | What do you need help with? | Choose a service | Not sure? Pick "Several services / not sure yet". | Yes |
| Budget | Estimated budget | Select a range | A rough range helps us suggest the right scope. | Optional |
| Timeline | When do you want to start? | Select a timeline | | Optional |
| Details | Tell us about your project | What are you planning? Share goals, deadlines and any links or references. | | Yes |

- **Form heading:** Tell us about your project
- **Form description:** It takes about two minutes. The more you share, the more useful our first reply will be.
- **Service options:** the six services, plus "Several services / not sure yet"
- **Budget options:** Under ₹25,000 · ₹25,000 – ₹75,000 · ₹75,000 – ₹2,00,000 · ₹2,00,000+ · Not sure yet
- **Timeline options:** As soon as possible · Within a month · In 1 to 3 months · Just exploring for now
- **Submit button:** Send Project Details
- **Privacy note under the button:** We only use your details to reply to your enquiry. See our Privacy Policy.

**Validation messages**

- Name: Please enter your name.
- Email: Please enter a valid email address, like name@company.com.
- Service: Please choose the service you need.
- Details: Tell us a little about the project (at least 10 characters).
- Summary: A few details need your attention.

**Submission messages**

- **Success:** Thank you, your project details are with us. We'll reply by email with next steps soon.
- **Email app fallback:** Your email app should open with your message ready to send. If it doesn't, email us at [email].
- **Error:** Your message couldn't be sent. Please try again, or email us directly at [email].

### 10.4 Other ways to reach us

- **Heading:** Prefer Another Way?
- **Email us:** [email] · *Best for detailed briefs and files.*
- **Chat on WhatsApp:** *Quick questions and follow-ups.*
- **Location line:** Based in India, working with clients everywhere. `[Add city once confirmed.]`

### 10.5 Contact FAQs

1. **Do I need a detailed brief before contacting you?** No. A few lines about what you want to achieve is enough to start. We'll help shape the rest.
2. **Is the estimate free?** Yes. Estimates and the first conversation are free, with no obligation.
3. **Can we sign an NDA?** Yes. If your project is confidential, let us know and we'll sign an NDA before you share details.

### 10.6 Contact CTA (bottom)

- **Heading:** Not Ready to Write Yet?
- **Body:** Browse our services or see the kind of work we take on.
- **Buttons:** Explore Our Services · See Our Work

---

## 11. 404 page

**SEO title:** Page Not Found *(noindex by default in Next.js)*
- **Eyebrow:** Error 404
- **Headline:** This Page Took a Different Route.
- **Body:** The page you're looking for has moved, been renamed or never existed. Let's get you back on track.
- **Primary button:** Back to Homepage
- **Secondary links:** Explore Our Services · Read the Blog · Contact Us

---

## 12. Privacy policy and terms (starter copy)

> **Legal review required.** The privacy policy and terms below are starter drafts written for a small digital agency. They are not legal advice. Have them reviewed by a qualified lawyer, ideally one familiar with India's Digital Personal Data Protection Act, 2023 and the laws of any country you serve, before relying on them. The live pages show a visible "Draft: under legal review" notice until this is done.

The full text is in `lib/data/legal.ts`. Summary of sections:

### 12.1 Privacy Policy (`/privacy-policy`)

**SEO title:** Privacy Policy · **Meta description:** How Freelancing Agency collects, uses and protects the personal information you share through this website.

1. Who we are
2. Information we collect (form details, emails and messages, basic technical data)
3. How we use your information
4. How we share it (service providers only, never sold)
5. Cookies and analytics `[Confirm which tools are used]`
6. How long we keep it
7. How we protect it
8. Your rights
9. Children's privacy
10. Third-party links
11. Changes to this policy
12. Contact us

### 12.2 Terms of Service (`/terms`)

**SEO title:** Terms of Service · **Meta description:** The terms that apply when you use the Freelancing Agency website and when we take on a project for you.

1. About these terms
2. Using this website
3. Project agreements
4. Estimates and payments
5. Client responsibilities
6. Revisions and changes
7. Intellectual property
8. Portfolio use
9. Confidentiality
10. Limitation of liability
11. Cancellation
12. Governing law `[Confirm jurisdiction]`
13. Changes to these terms
14. Contact

---

## 13. SEO reference table

| Page | URL | SEO title | H1 (keyword line) | Primary keyword |
| --- | --- | --- | --- | --- |
| Home | `/` | Freelancing Agency \| Video Editing, Website Design & Marketing | Freelancing Agency for Video Editing, Website Design & Marketing | freelancing agency |
| About | `/about` | About Us: A Collaborative Digital Agency Team | About Freelancing Agency | about Freelancing Agency |
| Video Editing | `/services/video-editing` | Video Editing Services for Reels, Ads & YouTube | Video Editing Services | video editing services |
| Graphic Design | `/services/graphic-design` | Graphic Design & Logo Design Services | Graphic Design Services | graphic design services |
| Website | `/services/website-design` | Website Design & Development Services | Website Design & Development Services | website design and development services |
| Marketing | `/services/digital-marketing` | Digital Marketing Services for Social Media & Ads | Digital Marketing Services | digital marketing services |
| SEO | `/services/seo-services` | SEO Services to Rank Higher on Google | SEO Services | SEO services |
| Apps | `/services/app-development` | Mobile App Development for Android & iOS | Mobile App Development Services | app development services |
| Portfolio | `/portfolio` | Portfolio: Websites, Branding, Video & Marketing Work | Our Portfolio | digital agency portfolio |
| Blog | `/blog` | Blog: Website, SEO, Video & Design Guides | Clear Answers for Businesses Growing Online | digital marketing blog India |
| Contact | `/contact` | Contact Us: Start Your Project | Contact Freelancing Agency | contact Freelancing Agency |
| Privacy | `/privacy-policy` | Privacy Policy | Privacy Policy | n/a |
| Terms | `/terms` | Terms of Service | Terms of Service | n/a |

Titles get " | Freelancing Agency" appended automatically by the layout template.

**Internal linking map**

- Homepage → all six service pages, /about, /portfolio, /blog, /contact
- Each service page → two to three related services in copy, all others in "Bring In the Rest of the Team", related articles, /portfolio, contact form
- About → /portfolio, service overview, /contact
- Portfolio → service pages from each category, /contact
- Blog articles → their service page and /contact
- Contact → service pages and /portfolio for visitors not ready to write
- Footer → every page, plus Privacy Policy and Terms

---

## 14. Placeholder checklist before launch

- [ ] Real WhatsApp number in `lib/site-config.ts`
- [ ] Real social profile URLs in `lib/site-config.ts`
- [ ] Business address or city, if you want to appear in local results
- [ ] Founding year and founder story for the About page (optional)
- [ ] Team profiles for the About page (optional, hidden until added)
- [ ] First real case studies to replace sample concepts in `lib/data/projects.ts`
- [ ] First real testimonials, with written permission, in `lib/data/testimonials.ts`
- [ ] Named blog authors and bios (optional)
- [ ] Analytics or cookie tools confirmed in the privacy policy
- [ ] Privacy policy and terms reviewed by a lawyer, then remove the draft notice (`legalReviewed: true` in `lib/data/legal.ts`)
