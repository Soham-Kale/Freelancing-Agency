import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/ui/FaqList";
import { Reveal } from "@/components/motion/Reveal";
import { homeFaqs } from "@/lib/data/service-pages";
import { homeCopy } from "@/lib/data/copy";

export function FAQ() {
  const { title, intro } = homeCopy.faq;
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y relative">
      <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="faq-title" title={[title[0], <span key="h" className="text-gradient">{title[1]}</span>]} intro={intro} />
        </div>
        <Reveal>
          <FaqList faqs={homeFaqs} />
        </Reveal>
      </div>
    </section>
  );
}
