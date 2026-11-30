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
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <li
                key={i}
                className="relative flex flex-col rounded-2xl border border-line bg-night/50 p-7 sm:p-8"
              >
                {t.placeholder && (
                  <span className="absolute right-5 top-5 rounded-full border border-dashed border-violet-soft/50 px-2.5 py-0.5 text-xs text-lavender">
                    Placeholder
                  </span>
                )}
                <Quote className="size-7 text-violet-soft" aria-hidden />
                <blockquote className="mt-5 flex-1 text-[1.02rem] leading-relaxed text-fg/90">
                  {t.placeholder ? <span className="text-muted">{t.quote}</span> : <>&ldquo;{t.quote}&rdquo;</>}
                </blockquote>
                <footer className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-violet/20 font-display text-sm font-semibold text-lavender">
                    {t.placeholder ? "?" : t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-fg">{t.name}</span>
                    <span className="block text-sm text-dim">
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
