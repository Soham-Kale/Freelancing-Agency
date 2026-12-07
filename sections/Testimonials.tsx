import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { testimonials } from "@/lib/data/testimonials";
import { homeCopy } from "@/lib/data/copy";

/**
 * Shows real client testimonials only. Entries marked `placeholder: true` are never rendered,
 * so the whole section stays hidden until the first real, approved testimonial is added
 * in lib/data/testimonials.ts.
 */
export function Testimonials() {
  const real = testimonials.filter((t) => !t.placeholder);
  if (real.length === 0) return null;
  const { title, intro } = homeCopy.testimonials;

  return (
    <section aria-labelledby="testimonials-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading id="testimonials-title" title={title} intro={intro} />

        <Reveal>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {real.map((t) => (
              <li key={t.name + t.company} className="card relative flex flex-col p-7 sm:p-8">
                <Quote className="size-7 text-primary" aria-hidden />
                <blockquote className="mt-5 flex-1 text-[16px] leading-[26px] text-text-muted">&ldquo;{t.quote}&rdquo;</blockquote>
                <footer className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-lavender font-display text-sm font-semibold text-primary">
                    {t.name.charAt(0)}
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
