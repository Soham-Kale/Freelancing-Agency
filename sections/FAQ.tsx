import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/ui/FaqList";
import { Reveal } from "@/components/motion/Reveal";
import { homeFaqs } from "@/lib/data/service-pages";

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y relative">
      <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="faq-title"
            title={["Questions About Our", <span key="h" className="text-gradient">Freelancing Agency.</span>]}
            intro="What to expect when you hire us for video editing, website design, digital marketing and more."
          />
        </div>
        <Reveal>
          <FaqList faqs={homeFaqs} />
        </Reveal>
      </div>
    </section>
  );
}
