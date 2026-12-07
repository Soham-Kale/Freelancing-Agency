"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCheck, Layers, MessagesSquare, UserRound, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { TextReveal } from "@/components/motion/TextReveal";
import { services } from "@/lib/data/services";
import { homeCopy } from "@/lib/data/copy";
import { showService } from "@/lib/events";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

const copy = homeCopy.hero;

/** What working with one team means, in four short promises (copy in lib/data/copy.ts) */
const promiseIcons = [Layers, UserRound, MessagesSquare, CheckCheck];

export function Hero() {
  const [sloganFirst, sloganSecond] = siteConfig.slogan.split(", ");

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-12 pt-28 sm:pt-32 xl:min-h-[100svh] xl:pb-16 xl:pt-36"
    >
      <HeroBackdrop />

      <div className="container-x relative z-10">
        <div className="xl:max-w-[680px]">
          {/* How a project moves: a connected sequence, not a set of filters */}
          <motion.ol {...fade(0.05)} aria-label="How we work" className="flex flex-wrap items-center gap-x-1.5 gap-y-2 sm:gap-x-2.5">
            {siteConfig.pillars.map((p, i) => (
              <li key={p} className="flex items-center gap-1.5 text-[13px] sm:gap-2.5 sm:text-[14px] font-semibold leading-5 text-secondary">
                {i > 0 && <span aria-hidden className="h-px w-3 bg-line-strong sm:w-7" />}
                <span className="flex items-center gap-2">
                  <span aria-hidden className={cn("size-2 rounded-full", i === 0 ? "bg-primary" : "border-[1.5px] border-primary bg-white")} />
                  <span className={i === 0 ? "text-primary" : undefined}>{p}</span>
                </span>
              </li>
            ))}
          </motion.ol>

          <TextReveal
            as="h1"
            id="hero-title"
            animateOnMount
            delay={0.1}
            lines={[
              // Small brand line inside the H1 so the page's main heading carries the target keywords
              <span key="k" className="mb-3 block font-sans text-[15px] font-semibold leading-6 tracking-normal text-primary sm:text-[16px]">
                {copy.keywordLine}
              </span>,
              copy.headline[0],
              <span key="h" className="text-gradient">
                {copy.headline[1]}
              </span>,
            ]}
            className="mt-5 font-display text-[36px] font-bold leading-[40px] tracking-[-0.8px] text-on-surface sm:text-[44px] sm:leading-[50px] lg:text-[52px] lg:leading-[58px]"
          />

          <motion.p {...fade(0.35)} className="mt-6 max-w-[36rem] text-[18px] leading-[28px] text-text-muted">
            {copy.description}
          </motion.p>

          <motion.div {...fade(0.45)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink href={copy.primaryCta.href} className="w-full sm:w-auto">
              {copy.primaryCta.label}
              <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink href={copy.secondaryCta.href} variant="outline" className="w-full sm:w-auto">
              {copy.secondaryCta.label}
            </ButtonLink>
          </motion.div>

          {/* Service tiles: each opens that service below */}
          <motion.ul {...fade(0.55)} aria-label="Our services" className="mt-10 grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.id}>
                  <Link
                    href="#services"
                    onClick={() => showService(s.id)}
                    className="card group relative flex h-full min-h-[6.4rem] flex-col items-center justify-center gap-2.5 px-1.5 py-3.5 text-center transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover"
                  >
                    <span
                      aria-hidden
                      className="grid size-10 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                      style={{ color: s.accent, background: `${s.accent}14` }}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="text-[12px] font-semibold leading-4 text-on-surface">{s.short}</span>
                  </Link>
                </li>
              );
            })}
          </motion.ul>

          {/* Promises */}
          <motion.ul
            {...fade(0.65)}
            aria-label="What you can expect"
            className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-tertiary pt-7 sm:grid-cols-4 sm:gap-x-0"
          >
            {copy.promises.map(({ top, bottom }, i) => {
              const Icon = promiseIcons[i] ?? Users;
              return (
                <li
                  key={top}
                  className={cn("flex items-center gap-2.5 sm:px-3.5", i === 0 ? "sm:pl-0" : "sm:border-l sm:border-tertiary")}
                >
                  <Icon aria-hidden className="size-7 shrink-0 text-primary sm:size-6 xl:size-7" strokeWidth={1.6} />
                  <span className="text-[14px] leading-[18px] text-secondary sm:text-[13px] xl:text-[14px]">
                    <span className="block font-semibold text-on-surface">{top}</span>
                    {bottom}
                  </span>
                </li>
              );
            })}
          </motion.ul>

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
          alt="3D illustration of a creative workspace with a laptop editing video, a camera, a drawing tablet and a growth chart"
          fill
          priority
          sizes="(min-width: 1280px) 52vw, (min-width: 1024px) 672px, (min-width: 640px) 576px, 100vw"
          className="hero-mask object-cover object-[58%_50%]"
        />

        <motion.div
          {...fade(1)}
          className="card absolute right-[6%] top-[12%] hidden items-center gap-3 px-4 py-3 shadow-card-hover sm:flex xl:top-[18%]"
        >
          <span className="font-display text-[16px] font-semibold leading-5 text-on-surface">
            {copy.floatingCard[0]}
            <br />
            {copy.floatingCard[1]}
          </span>
          <span className="grid size-10 place-items-center rounded-full bg-primary text-white">
            <Users aria-hidden className="size-5" />
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.1, ease }}
          className="card absolute bottom-[3%] right-[5%] px-5 py-4 text-right font-display text-[20px] font-semibold leading-6 text-on-surface shadow-card-hover sm:text-[24px] sm:leading-7 xl:bottom-[8%]"
        >
          <span className="block">{sloganFirst},</span>
          <span className="block text-primary">{sloganSecond}</span>
        </motion.p>
      </motion.div>
    </section>
  );
}

/** Soft indigo wash and a faint grid on the white canvas */
function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -left-40 top-[10%] h-[420px] w-[520px] rounded-full bg-primary/[0.07] blur-[120px]" />
      <div className="absolute right-[-10%] top-[-10%] h-[520px] w-[640px] rounded-full bg-magenta/[0.12] blur-[140px]" />
    </div>
  );
}
