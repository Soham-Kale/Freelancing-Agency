"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { TextReveal } from "@/components/motion/TextReveal";
import { HeroComposition } from "@/components/visuals/HeroComposition";
import { siteConfig } from "@/lib/site-config";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="noise relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violet/20 blur-[140px]" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
        <div>
          <TextReveal
            as="h1"
            id="hero-title"
            animateOnMount
            lines={["We Build Brands.", "We Create Digital Experiences.", "We Drive Growth."]}
            className="font-display text-[2.6rem] font-semibold leading-[1.02] text-fg sm:text-6xl lg:text-[4.1rem]"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
            className="mt-7 max-w-[34rem] text-[1.06rem] leading-relaxed text-muted sm:text-lg"
          >
            We combine creative design, modern technology, and smart marketing to help businesses stand out, connect
            with customers, and grow in the digital world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="#services">Explore Our Services</ButtonLink>
            <ButtonLink href="#contact" variant="outline">
              Let&rsquo;s Work Together
            </ButtonLink>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-12 flex items-center gap-4 text-sm text-dim"
          >
            <span className="h-px w-10 bg-gradient-to-r from-violet-soft to-transparent" aria-hidden />
            {siteConfig.tagline}
          </motion.p>
        </div>

        <HeroComposition />
      </div>
    </section>
  );
}
