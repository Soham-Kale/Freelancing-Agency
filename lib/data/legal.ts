/**
 * STARTER LEGAL COPY: NEEDS REVIEW BY A QUALIFIED LAWYER BEFORE YOU RELY ON IT.
 * This is not legal advice. It was written as a starting point for a small digital agency in India
 * and should be checked against the Digital Personal Data Protection Act, 2023, the Information Technology
 * Act, 2000 and the laws of any country whose residents you serve.
 *
 * While `legalReviewed` is false, both pages show a visible "Draft: under legal review" notice.
 * Text in [square brackets] must be confirmed or filled in.
 * Copy source: docs/content/COPY-DECK.md, section 12.
 */
import { siteConfig } from "@/lib/site-config";

export const legalReviewed = false;
/** Update when the text changes */
export const legalLastUpdated = "7 December 2026";

export type LegalSection = { heading: string; paragraphs: string[]; list?: string[] };
export type LegalDoc = {
  title: string;
  metaDescription: string;
  intro: string;
  sections: LegalSection[];
};

const email = siteConfig.email;

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  metaDescription:
    "How Freelancing Agency collects, uses and protects the personal information you share through this website.",
  intro: `This policy explains what personal information ${siteConfig.name} collects through ${siteConfig.domain}, why we collect it and how we look after it. We collect as little as we need, and we never sell your information.`,
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        `${siteConfig.name} is a team of freelance creatives and developers working as one digital agency, based in India. For this policy, "we", "us" and "our" mean ${siteConfig.name}. [Add the legal name of the business or its owner, and a postal address, once confirmed.]`,
      ],
    },
    {
      heading: "Information we collect",
      paragraphs: ["We only collect information you choose to share with us, plus limited technical data needed to run the website."],
      list: [
        "Details you enter in the project enquiry form: your name, email address, company or brand, the service you need, your budget range, your timeline and your project description.",
        "Messages and files you send us by email or WhatsApp.",
        "Basic technical information sent by your browser, such as your IP address, browser type and the pages you visit, which our hosting provider may record in server logs. [Confirm whether analytics tools are used and list them here.]",
      ],
    },
    {
      heading: "How we use your information",
      paragraphs: ["We use your information to:"],
      list: [
        "Reply to your enquiry and prepare an estimate.",
        "Plan, deliver and support a project if you become a client.",
        "Send invoices and keep the records the law requires.",
        "Keep the website secure and working properly.",
      ],
    },
    {
      heading: "How we share your information",
      paragraphs: [
        "We don't sell or rent your personal information. We share it only with service providers who help us run the website and our business, such as our hosting provider and email delivery service, and only as far as they need it to provide that service. Team members working on your project see the details they need to do their work.",
        "We may also disclose information if the law requires it.",
      ],
    },
    {
      heading: "Cookies and analytics",
      paragraphs: [
        "[Confirm before publishing.] The website does not currently use advertising cookies. If we add analytics or other tracking tools, we will list them here and ask for your consent where the law requires it.",
      ],
    },
    {
      heading: "How long we keep your information",
      paragraphs: [
        "We keep enquiry details for as long as we need them to respond and follow up, and project records for as long as required for accounting and legal purposes. [Confirm retention periods, for example 24 months for enquiries that don't become projects.]",
      ],
    },
    {
      heading: "How we protect your information",
      paragraphs: [
        "We use reasonable technical and organisational measures to protect your information, including secure connections (HTTPS) and limited access within the team. No method of transmission or storage is completely secure, but we take care to protect what you share.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        `You can ask us to tell you what personal information we hold about you, to correct it, or to delete it. You can also withdraw any consent you've given. Email ${email} and we'll respond within a reasonable time. [Confirm the rights and response times that apply under the laws you follow, and name a grievance contact if required.]`,
      ],
    },
    {
      heading: "Children's privacy",
      paragraphs: ["This website is meant for businesses and adults. We don't knowingly collect personal information from children."],
    },
    {
      heading: "Links to other websites",
      paragraphs: [
        "Our website links to other sites, such as social media profiles and WhatsApp. Their privacy practices are their own, so please read their policies.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: ["We may update this policy from time to time. The date at the top shows when it last changed."],
    },
    {
      heading: "Contact us",
      paragraphs: [`Questions about this policy or your information? Email us at ${email}.`],
    },
  ],
};

export const termsOfService: LegalDoc = {
  title: "Terms of Service",
  metaDescription: "The terms that apply when you use the Freelancing Agency website and when we take on a project for you.",
  intro: `These terms apply when you use ${siteConfig.domain} and when you work with ${siteConfig.name}. By using the website or starting a project with us, you agree to them.`,
  sections: [
    {
      heading: "About these terms",
      paragraphs: [
        "These are general terms. Each project also has its own written proposal or agreement that sets out the scope, timeline, price and deliverables. If the two ever conflict, the project agreement wins.",
      ],
    },
    {
      heading: "Using this website",
      paragraphs: [
        "You can browse and share pages from this website for personal and business research. You may not copy, resell or republish its content, design or code without our permission, or use the website in a way that harms it or other users.",
        "We work to keep information on the website accurate, but it is provided as general information, not professional advice for your specific situation.",
      ],
    },
    {
      heading: "Project agreements",
      paragraphs: [
        "Work begins once you've accepted a written proposal or estimate, and paid any advance it requires. The proposal describes what's included. Anything outside it is treated as additional work.",
      ],
    },
    {
      heading: "Estimates and payments",
      paragraphs: [
        "Estimates are valid for [30] days. Unless the proposal says otherwise, projects are billed [with an advance of 50% before work starts and the balance before final delivery]. Prices are in Indian rupees unless agreed otherwise, and taxes are added where they apply. [Confirm payment terms and GST details.]",
      ],
    },
    {
      heading: "Your responsibilities",
      paragraphs: [
        "To keep the project on schedule, we'll need timely feedback, approvals, content and access to any accounts or materials the work depends on. Delays on either side may change the timeline.",
        "You confirm that any content, images, logos or materials you give us are yours to use, or that you have permission to use them.",
      ],
    },
    {
      heading: "Revisions and changes",
      paragraphs: [
        "Each proposal includes a set number of revision rounds. Changes beyond those rounds, or changes to the agreed scope, are estimated separately before we do them.",
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        "Once the project is paid in full, you own the final deliverables created specifically for you. We keep ownership of our own tools, templates and pre-existing work, and you receive a licence to use any of these that are built into your deliverables. Third-party assets such as fonts, stock media, plugins or music remain under their own licences.",
      ],
    },
    {
      heading: "Portfolio use",
      paragraphs: [
        "We may show completed work in our portfolio and marketing, without confidential information. If you'd prefer we didn't, tell us in writing and we'll respect that.",
      ],
    },
    {
      heading: "Confidentiality",
      paragraphs: [
        "We keep your business information confidential and use it only for your project. We're happy to sign a separate non-disclosure agreement if you need one.",
      ],
    },
    {
      heading: "Results and liability",
      paragraphs: [
        "We do our work with care and skill, but we can't guarantee specific business results such as search rankings, follower numbers, leads or sales, because these depend on factors outside our control.",
        "To the extent the law allows, our total liability for any claim related to a project is limited to the amount you paid for that project. We aren't liable for indirect losses such as lost profits or data. [Confirm with your lawyer.]",
      ],
    },
    {
      heading: "Cancellation",
      paragraphs: [
        "Either side can end a project in writing. You pay for work completed up to that point, and we hand over the work that has been paid for. [Confirm how advances are treated on cancellation.]",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of India. Any disputes will be handled by the courts of [city, state]. [Confirm jurisdiction.]",
      ],
    },
    {
      heading: "Changes to these terms",
      paragraphs: [
        "We may update these terms from time to time. The date at the top shows when they last changed. Changes don't affect projects already agreed in writing.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [`Questions about these terms? Email us at ${email}.`],
    },
  ],
};
