import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { StudioCanvas } from "@/components/visuals/StudioCanvas";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <StudioCanvas />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading id="about-title" title={["We\u2019re Here to Make", <span key="h">Your Brand <span className="text-gradient">Stand Out.</span></span>]} />
          <Reveal delay={0.1}>
            <div className="mt-6 max-w-xl space-y-5 text-[16px] leading-[26px] text-text-muted">
              <p>
                Freelancing Agency is a creative and technology-driven team focused on helping businesses establish a
                stronger digital presence. We believe great design, smart marketing, and reliable technology can
                transform the way businesses connect with their customers.
              </p>
              <p>
                From building websites and designing visual identities to creating marketing campaigns and mobile
                applications, we bring your ideas to life with creativity and purpose.
              </p>
            </div>
            <ButtonLink href="#contact" variant="outline" className="mt-9">
              Let&rsquo;s Work Together
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
