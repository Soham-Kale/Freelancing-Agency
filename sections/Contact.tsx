import type { ReactNode } from "react";
import Image from "next/image";
import { Mail, Globe } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { homeCopy } from "@/lib/data/copy";
import { siteConfig, whatsappHref } from "@/lib/site-config";

export function Contact({ defaultService }: { defaultService?: string } = {}) {
  const { title, intro } = homeCopy.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[480px] w-[1000px] -translate-x-1/2 translate-y-1/3 rounded-full bg-primary/[0.06] blur-[140px]" />

      <div className="container-x relative">
        <div className="card overflow-hidden rounded-3xl">
          <div className="grid lg:grid-cols-[0.9fr_1.2fr]">
            <div className="relative min-w-0 border-b border-border bg-night p-6 sm:p-12 lg:border-b-0 lg:border-r">
              <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
              <div aria-hidden className="pointer-events-none absolute right-[-6%] top-[0%] hidden aspect-[4/3] w-[40%] xl:block">
                <Image src="/images/contact/send.webp" alt="" fill sizes="240px" className="animate-float object-contain" />
              </div>
              <div className="relative">
                <SectionHeading
                  id="contact-title"
                  title={[title[0], <span key="h" className="text-gradient">{title[1]}</span>]}
                  intro={intro}
                />

                <Reveal delay={0.1}>
                  <ul className="mt-10 space-y-3">
                    <ContactRow href={`mailto:${siteConfig.email}`} icon={<Mail className="size-5" />} label="Email us" value={siteConfig.email} />
                    <ContactRow href={siteConfig.url} icon={<Globe className="size-5" />} label="Website" value={siteConfig.domain} />
                  </ul>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex min-h-[52px] items-center gap-3 rounded-full border border-tertiary bg-white px-7 py-3.5 text-[16px] font-semibold leading-6 text-secondary transition-colors hover:border-emerald-500/50 hover:text-emerald-700"
                  >
                    <FaWhatsapp className="size-5 text-emerald-600" />
                    Chat on WhatsApp
                  </a>
                </Reveal>
              </div>
            </div>

            <div className="min-w-0 p-6 sm:p-12">
              <ContactForm defaultService={defaultService} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactRow({ href, icon, label, value }: { href: string; icon: ReactNode; label: string; value: string }) {
  return (
    <li>
      <a
        href={href}
        className="card group flex items-center gap-4 p-4 transition-[border-color,box-shadow] hover:border-primary/30 hover:shadow-card-hover"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lavender text-primary">{icon}</span>
        <span className="min-w-0">
          <span className="block text-[12px] font-semibold leading-4 text-secondary">{label}</span>
          <span className="block truncate text-[16px] font-medium leading-6 text-on-surface">{value}</span>
        </span>
      </a>
    </li>
  );
}
