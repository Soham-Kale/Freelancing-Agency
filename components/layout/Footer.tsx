import Link from "next/link";
import type { ReactNode } from "react";
import { Mail, Globe } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Logo } from "@/components/brand/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { companyLinks, legalLinks, siteConfig, whatsappHref } from "@/lib/site-config";
import { services } from "@/lib/data/services";

/** Copy source: docs/content/COPY-DECK.md, section 4.3 */
export function Footer() {
  return (
    <footer className="relative border-t border-border bg-night">
      <div className="container-x py-12 lg:py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_1.3fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label={`${siteConfig.name} home`}>
              <Logo />
            </Link>
            <p className="mt-5 text-[14px] leading-[22px] text-text-muted">
              A team of designers, editors, developers and marketers working as one digital agency. Video, design, websites,
              marketing, SEO and apps, planned together and delivered through one point of contact.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <FooterCol title="Company">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-secondary transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Services">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services/${s.slug}`} className="text-secondary transition-colors hover:text-primary">
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Get in Touch">
            <li className="text-text-muted">Have a project in mind? Start with a short message.</li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2.5 text-secondary hover:text-primary max-sm:break-all">
                <Mail className="size-4 shrink-0" /> {siteConfig.email}
              </a>
            </li>
            <li>
              <a href={siteConfig.url} className="inline-flex items-center gap-2.5 text-secondary hover:text-primary">
                <Globe className="size-4 shrink-0" /> {siteConfig.domain}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-secondary hover:text-primary"
              >
                <FaWhatsapp className="size-4 shrink-0" /> Chat on WhatsApp
              </a>
            </li>
          </FooterCol>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-tertiary pt-8 text-sm text-secondary lg:flex-row lg:items-center lg:justify-between">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-[16px] font-semibold leading-6 text-on-surface">{title}</h2>
      <ul className="mt-5 space-y-3 text-[14px] leading-[22px]">{children}</ul>
    </div>
  );
}
