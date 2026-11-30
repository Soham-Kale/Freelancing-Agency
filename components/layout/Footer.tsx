import Link from "next/link";
import type { ReactNode } from "react";
import { Mail, Globe } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Logo } from "@/components/brand/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navLinks, siteConfig, whatsappHref } from "@/lib/site-config";
import { services } from "@/lib/data/services";

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-night/40">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_1.3fr]">
          <div className="max-w-sm">
            <Link href="#home" aria-label={`${siteConfig.name} home`}>
              <Logo />
            </Link>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
              A creative, digital marketing and technology agency helping businesses build their brand, grow online
              and turn ideas into reality.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <FooterCol title="Navigate">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted transition-colors hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Services">
            {services.map((s) => (
              <li key={s.id}>
                <Link href="#services" className="text-muted transition-colors hover:text-fg">
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Contact">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2.5 text-muted hover:text-fg max-sm:break-all">
                <Mail className="size-4 shrink-0" /> {siteConfig.email}
              </a>
            </li>
            <li>
              <a href={siteConfig.url} className="inline-flex items-center gap-2.5 text-muted hover:text-fg">
                <Globe className="size-4 shrink-0" /> {siteConfig.domain}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-muted hover:text-fg"
              >
                <FaWhatsapp className="size-4 shrink-0" /> Chat on WhatsApp
              </a>
            </li>
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-8 text-sm text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Freelancing Agency. All rights reserved.</p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-base font-semibold tracking-[-0.01em] text-fg">{title}</h2>
      <ul className="mt-5 space-y-3 text-[0.94rem]">{children}</ul>
    </div>
  );
}
