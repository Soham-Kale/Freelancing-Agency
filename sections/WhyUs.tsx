import Image from "next/image";
import { UserRound, Users, Target, SlidersHorizontal, Gem, MessagesSquare } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { homeCopy } from "@/lib/data/copy";

/** One icon per reason, in the same order as homeCopy.whyUs.reasons */
const icons = [UserRound, Users, Target, SlidersHorizontal, Gem, MessagesSquare];

export function WhyUs() {
  const { title, intro, reasons } = homeCopy.whyUs;
  return (
    <section aria-labelledby="why-title" className="section-y relative">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-[420px] max-w-4xl rounded-full bg-primary/[0.05] blur-[120px]" />
      <div className="container-x relative grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="why-title" title={[title[0], <span key="h" className="text-gradient">{title[1]}</span>]} intro={intro} />
          <Reveal delay={0.15} className="hidden lg:block">
            <div className="card relative mt-10 aspect-[6/5] w-full max-w-md overflow-hidden rounded-3xl bg-night">
              <Image
                src="/images/why/growth.webp"
                alt="3D illustration of rising bars with an upward arrow, representing steady business growth"
                fill
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 448px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal>
          {/* A quiet two-column list: the six reasons read as one argument, not six separate products */}
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {reasons.map(({ title: reason, text }, i) => {
              const Icon = icons[i] ?? Gem;
              return (
                <li key={reason} className="flex gap-4 border-t border-tertiary py-7 sm:py-8">
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-lavender text-primary">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[18px] font-semibold leading-6 text-on-surface sm:text-[20px]">{reason}</h3>
                    <p className="mt-2 text-[14px] leading-[22px] text-text-muted">{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
