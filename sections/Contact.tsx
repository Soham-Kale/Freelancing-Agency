import type { ReactNode } from "react";
import Image from "next/image";
import { Mail, Globe } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig, whatsappHref } from "@/lib/site-config";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[480px] w-[1000px] -translate-x-1/2 translate-y-1/3 rounded-full bg-violet/20 blur-[140px]" />

      <div className="container-x relative">
        <div className="overflow-hidden rounded-[2rem] border border-line bg-night/70 backdrop-blur-xl">
          <div className="grid lg:grid-cols-[0.9fr_1.2fr]">
            <div className="relative min-w-0 border-b border-line p-6 sm:p-12 lg:border-b-0 lg:border-r">
              <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
              <div aria-hidden className="pointer-events-none absolute right-[-6%] top-[0%] hidden aspect-[4/3] w-[40%] xl:block">
                <Image src="/images/contact/send.webp" alt="" fill sizes="240px" className="animate-float object-contain" />
              </div>
              <div className="relative">
                <SectionHeading
                  id="contact-title"
                  title={["Have an Idea?", <span key="h" className="text-gradient">Let&rsquo;s Make It Happen.</span>]}
                  intro="Whether you're launching a new business, building a brand, or looking to grow online, let's talk about your next project."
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
                    className="mt-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-[0.95rem] font-medium text-emerald-200 transition-colors hover:bg-emerald-400/20"
                  >
                    <FaWhatsapp className="size-5" />
                    Chat on WhatsApp
                  </a>
                </Reveal>
              </div>
            </div>

            <div className="min-w-0 p-6 sm:p-12">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ href, icon, label, value }: { href: string; icon: ReactNode; label: string; value: string }) {
  return (
    <li>
      <a
        href={href}
        className="group flex items-center gap-4 rounded-2xl border border-line bg-white/[0.02] p-4 transition-colors hover:border-line-strong hover:bg-white/[0.04]"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet/15 text-violet-soft">{icon}</span>
        <span className="min-w-0">
          <span className="block text-sm text-dim">{label}</span>
          <span className="block truncate text-fg">{value}</span>
        </span>
      </a>
    </li>
  );
}
