import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { StudioCanvas } from "@/components/visuals/StudioCanvas";
import { homeCopy } from "@/lib/data/copy";

/** Homepage agency introduction. The full story lives on /about. */
export function About() {
  const { title, body, cta } = homeCopy.intro;
  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <StudioCanvas />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading id="about-title" title={[title[0], <span key="h" className="text-gradient">{title[1]}</span>]} />
          <Reveal delay={0.1}>
            <div className="mt-6 max-w-xl space-y-5 text-[16px] leading-[26px] text-text-muted">
              {body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <ButtonLink href={cta.href} variant="outline" className="mt-9">
              {cta.label}
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
