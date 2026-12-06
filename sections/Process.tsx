"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessTerraces } from "@/components/visuals/ProcessTerraces";
import { processSteps } from "@/lib/data/process";
import { cn } from "@/lib/utils";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [reached, setReached] = useState(-1);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = processSteps.length;
    setReached(Math.min(n - 1, Math.floor(v * n + 0.15) - (v <= 0 ? 1 : 0)));
  });

  return (
    <section aria-labelledby="process-title" className="section-y relative overflow-hidden">
      <div className="container-x">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_26rem] lg:gap-16">
          <SectionHeading
            id="process-title"
            title={["A Clear Process,", <span key="h">From First Call to <span className="text-gradient">Growth.</span></span>]}
            intro="Five steps that keep every project focused, on schedule and easy to follow."
          />
          <ProcessTerraces />
        </div>

        <ol ref={ref} className="relative mt-10 grid gap-10 lg:mt-14 lg:grid-cols-5 lg:gap-6">
          {/* Track: vertical on mobile, horizontal on desktop */}
          <span aria-hidden className="absolute bottom-4 left-[1.375rem] top-4 w-px bg-tertiary lg:hidden" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute bottom-4 left-[1.375rem] top-4 w-px origin-top bg-primary lg:hidden"
          />
          <span aria-hidden className="absolute left-[1.375rem] right-0 top-[1.375rem] hidden h-px bg-tertiary lg:block" />
          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className="absolute left-[1.375rem] right-0 top-[1.375rem] hidden h-[2px] origin-left bg-primary lg:block"
          />

          {processSteps.map((step, i) => {
            const on = i <= reached;
            return (
              <li key={step.number} className="relative flex gap-6 lg:block">
                <span
                  className={cn(
                    "relative z-10 grid size-11 shrink-0 place-items-center rounded-full border text-sm font-semibold tabular-nums transition-all duration-500",
                    on
                      ? "border-primary bg-primary text-white shadow-cta"
                      : "border-tertiary bg-white text-secondary",
                  )}
                >
                  {step.number}
                </span>
                <div className="pt-1.5 lg:pt-8">
                  <h3
                    className={cn(
                      "font-display text-[20px] font-semibold leading-6 transition-colors duration-500",
                      on ? "text-on-surface" : "text-secondary",
                    )}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-xs text-[14px] leading-[22px] text-text-muted">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
