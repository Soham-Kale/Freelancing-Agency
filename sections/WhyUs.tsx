import Image from "next/image";
import { Lightbulb, Gem, Clock, MessagesSquare, Wallet, Headset } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const reasons = [
  {
    icon: Lightbulb,
    title: "Creative & strategic thinking",
    text: "Ideas grounded in your goals and audience, not just in what looks good.",
  },
  {
    icon: Gem,
    title: "Quality-focused execution",
    text: "Every deliverable is checked for detail before it reaches you.",
  },
  {
    icon: Clock,
    title: "On-time delivery",
    text: "Timelines agreed upfront, with milestones you can follow.",
  },
  {
    icon: MessagesSquare,
    title: "Transparent communication",
    text: "Regular updates in plain language, so you always know where things stand.",
  },
  {
    icon: Wallet,
    title: "Affordable and flexible solutions",
    text: "Start with one service or bring us in for everything. Scope fits your stage.",
  },
  {
    icon: Headset,
    title: "Dedicated client support",
    text: "One point of contact who knows your project, before and after launch.",
  },
];

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="section-y relative">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-[420px] max-w-4xl rounded-full bg-violet/10 blur-[120px]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="why-title"
            title={["More Than a Service Provider.", <span key="h" className="text-gradient">Your Growth Partner.</span>]}
            intro="Six disciplines, one team, and one point of contact. You get the joined-up thinking of an agency without chasing five different freelancers."
          />
          <Reveal delay={0.15}>
            <div className="relative mt-10 aspect-[6/5] w-full max-w-md overflow-hidden rounded-3xl border border-line bg-night">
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
          <div className="grid overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 [&>*]:bg-ink" style={{ gap: "1px" }}>
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title} className="group relative p-7 transition-colors duration-500 hover:bg-night sm:p-8">
                <span className="grid size-11 place-items-center rounded-xl border border-line-strong text-violet-soft transition-all duration-500 group-hover:border-violet/50 group-hover:bg-violet/10 group-hover:text-lavender">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-[1.22rem] font-semibold tracking-[-0.02em] text-fg">{title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
