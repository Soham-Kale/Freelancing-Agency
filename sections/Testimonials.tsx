import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { testimonials } from "@/lib/data/testimonials";
import { siteConfig } from "@/lib/site-config";

/**
 * Renders in development so the design can be reviewed.
 * In production it only renders when siteConfig.showTestimonials is true.
 */
export function Testimonials() {
  const enabled = siteConfig.showTestimonials || process.env.NODE_ENV !== "production";
  if (!enabled || testimonials.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading id="testimonials-title" title={["What Our Clients Say."]} />

        <Reveal>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <li
                key={i}
                className="card relative flex flex-col p-7 sm:p-8"
              >
                {t.placeholder && (
                  <span className="absolute right-5 top-5 rounded-full border border-dashed border-primary/40 bg-lavender px-2.5 py-0.5 text-[12px] font-semibold leading-4 text-primary">
                    Placeholder
                  </span>
                )}
                <Quote className="size-7 text-primary" aria-hidden />
                <blockquote className="mt-5 flex-1 text-[16px] leading-[26px] text-text-muted">
                  {t.placeholder ? <span className="text-dim">{t.quote}</span> : <>&ldquo;{t.quote}&rdquo;</>}
                </blockquote>
                <footer className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-lavender font-display text-sm font-semibold text-primary">
                    {t.placeholder ? "?" : t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-[14px] font-semibold leading-5 text-on-surface">{t.name}</span>
                    <span className="block text-[14px] leading-5 text-secondary">
                      {t.role}, {t.company}
                    </span>
                  </span>
                </footer>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
