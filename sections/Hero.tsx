"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Handshake, Headset, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { TextReveal } from "@/components/motion/TextReveal";
import { services } from "@/lib/data/services";
import { showService } from "@/lib/events";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

/** The four promises from the brand banner */
const promises = [
  { icon: Handshake, top: "Reliable", bottom: "& Professional", color: "#F8F6FF" },
  { icon: Zap, top: "On-Time", bottom: "Delivery", color: "#FF9F1C" },
  { icon: ShieldCheck, top: "Creative", bottom: "& Result-Driven", color: "#F8F6FF" },
  { icon: Headset, top: "Dedicated", bottom: "Support", color: "#F8F6FF" },
];

export function Hero() {
  const [sloganFirst, sloganSecond] = siteConfig.slogan.split(", ");

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="noise relative overflow-hidden pb-16 pt-28 sm:pt-32 xl:min-h-[100svh] xl:pb-24 xl:pt-36"
    >
      <HeroBackdrop />

      <div className="container-x relative z-10">
        <div className="xl:max-w-[680px]">
          <motion.p
            {...fade(0.05)}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.7rem] font-medium uppercase tracking-[0.36em] text-fg/85 sm:text-xs"
          >
            {siteConfig.pillars.map((p, i) => (
              <span key={p} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="size-1.5 rounded-full bg-violet shadow-[0_0_10px_2px_rgb(139_61_255/0.7)]" />
                )}
                {p}
              </span>
            ))}
          </motion.p>

          <TextReveal
            as="h1"
            id="hero-title"
            animateOnMount
            delay={0.1}
            lines={[
              "Your One-Stop",
              <span key="h">
                <span className="text-gradient">Digital Growth</span> Partner
              </span>,
            ]}
            className="mt-6 font-display text-[2.55rem] font-bold leading-[1.03] text-fg sm:text-[3.3rem] lg:text-[3.9rem] xl:text-[3.6rem]"
          />

          <motion.p {...fade(0.35)} className="mt-6 max-w-[36rem] text-[1.05rem] leading-relaxed text-fg/85 sm:text-lg">
            From creative visuals to high-performing websites, we help you{" "}
            <strong className="font-semibold text-violet-soft">build, grow</strong> and{" "}
            <strong className="font-semibold text-violet-soft">stand out</strong> in the digital world.
          </motion.p>
          <motion.span {...fade(0.42)} aria-hidden className="mt-6 block h-1 w-16 rounded-full bg-cta" />

          {/* Service tiles */}
          <motion.ul {...fade(0.5)} aria-label="Our services" className="mt-8 grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.id}>
                  <Link
                    href="#services"
                    onClick={() => showService(s.id)}
                    className="group relative flex h-full min-h-[6.4rem] flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-1.5 py-3.5 text-center backdrop-blur-md transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.08]"
                    style={{ boxShadow: `inset 0 -18px 30px -22px ${s.accent}` }}
                  >
                    <Icon
                      aria-hidden
                      className="size-7 transition-transform duration-300 group-hover:scale-110 sm:size-8"
                      style={{ color: s.accent, filter: `drop-shadow(0 0 10px ${s.accent}aa)` }}
                    />
                    <span className="text-[0.74rem] font-medium leading-tight text-fg sm:text-[0.76rem]">{s.short}</span>
                    <span
                      aria-hidden
                      className="absolute inset-x-3 bottom-0 h-[2px] rounded-full"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${s.accent}, transparent)`,
                        boxShadow: `0 0 12px 1px ${s.accent}`,
                      }}
                    />
                  </Link>
                </li>
              );
            })}
          </motion.ul>

          {/* Promises */}
          <motion.ul
            {...fade(0.62)}
            className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4 sm:gap-x-0"
          >
            {promises.map(({ icon: Icon, top, bottom, color }, i) => (
              <li
                key={top}
                className={cn("flex items-center gap-2.5 sm:px-3.5", i === 0 ? "sm:pl-0" : "sm:border-l sm:border-white/15")}
              >
                <Icon aria-hidden className="size-7 shrink-0 sm:size-6 xl:size-7" style={{ color }} strokeWidth={1.6} />
                <span className="text-[0.84rem] leading-tight text-fg/90 sm:text-[0.8rem] xl:text-[0.84rem]">
                  <span className="block font-semibold">{top}</span>
                  {bottom}
                </span>
              </li>
            ))}
          </motion.ul>

          <motion.div {...fade(0.74)} className="mt-10">
            <ButtonLink href="#contact" className="w-full px-8 py-4 text-[1rem] sm:w-auto sm:text-[1.05rem]">
              Let&rsquo;s Create Something Amazing Together
              <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </ButtonLink>
          </motion.div>
        </div>
      </div>

      {/* Workspace visual: in flow on small screens, bleeding off the right edge on large screens */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.15, ease }}
        className="relative mx-auto mt-12 aspect-square w-full max-w-xl lg:max-w-2xl xl:absolute xl:bottom-0 xl:right-0 xl:top-0 xl:mt-0 xl:aspect-auto xl:w-[52%] xl:max-w-none"
      >
        <Image
          src="/images/hero/desk.webp"
          alt="3D illustration of a creative workspace: a laptop editing a video, a camera, a drawing tablet, a plant and a rising growth chart"
          fill
          priority
          sizes="(min-width: 1280px) 52vw, (min-width: 1024px) 672px, (min-width: 640px) 576px, 100vw"
          className="hero-mask object-cover object-[58%_50%]"
        />

        <motion.div
          {...fade(1)}
          className="absolute right-[6%] top-[12%] hidden items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] px-4 py-3 shadow-[0_20px_50px_-20px_rgb(139_61_255/0.8)] backdrop-blur-md sm:flex xl:top-[18%]"
        >
          <span className="font-display text-[0.98rem] font-semibold leading-tight text-fg">
            More Traffic
            <br />
            More Sales
          </span>
          <TrendingUp aria-hidden className="size-7 text-neon-cyan drop-shadow-[0_0_8px_rgb(56_189_248/0.8)]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.1, ease }}
          className="absolute bottom-[3%] right-[5%] -rotate-6 text-right font-script text-[1.9rem] leading-[1.05] text-white drop-shadow-[0_4px_18px_rgb(0_0_0/0.6)] sm:text-[2.4rem] xl:bottom-[8%] xl:text-[2.8rem]"
        >
          <span className="block">{sloganFirst},</span>
          <span className="block pl-10">{sloganSecond}</span>
          <svg aria-hidden viewBox="0 0 220 16" className="ml-auto mt-1 block h-3 w-[70%]">
            <defs>
              <linearGradient id="slogan-line" x1="0" x2="1">
                <stop offset="0" stopColor="#8b3dff" />
                <stop offset="1" stopColor="#c07bff" />
              </linearGradient>
            </defs>
            <path d="M2 12 C 60 2, 140 2, 218 8" fill="none" stroke="url(#slogan-line)" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </motion.p>
      </motion.div>
    </section>
  );
}

/** Purple glows and flowing waves, as on the brand banner */
function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -left-48 top-[18%] h-[520px] w-[560px] rounded-full bg-violet/20 blur-[140px]" />
      <div className="absolute right-[-12%] top-[-14%] h-[620px] w-[760px] rounded-full bg-magenta/25 blur-[170px]" />
      <svg className="absolute inset-x-0 bottom-0 h-[46%] w-full" viewBox="0 0 1440 460" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hero-wave-a" x1="0" x2="1">
            <stop offset="0" stopColor="#8b3dff" stopOpacity="0.55" />
            <stop offset="0.55" stopColor="#4c1d95" stopOpacity="0.18" />
            <stop offset="1" stopColor="#c13cff" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="hero-wave-b" x1="0" x2="1">
            <stop offset="0" stopColor="#5b21b6" stopOpacity="0.5" />
            <stop offset="1" stopColor="#8b3dff" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path d="M0 330 C 260 250 430 420 760 370 S 1230 210 1440 290 L1440 460 L0 460 Z" fill="url(#hero-wave-a)" />
        <path d="M0 400 C 320 340 540 460 880 410 S 1280 330 1440 370 L1440 460 L0 460 Z" fill="url(#hero-wave-b)" />
        <path
          d="M0 300 C 280 220 450 390 780 340 S 1240 180 1440 260"
          fill="none"
          stroke="#a970ff"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
