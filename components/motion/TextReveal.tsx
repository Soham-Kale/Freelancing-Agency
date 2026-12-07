"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3 };

/** Reveals a heading line by line from behind a mask. The heading itself is the viewport trigger. */
export function TextReveal({
  lines,
  id,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  animateOnMount = false,
}: {
  lines: ReactNode[];
  id?: string;
  as?: keyof typeof tags;
  className?: string;
  lineClassName?: string;
  delay?: number;
  animateOnMount?: boolean;
}) {
  const Tag = tags[as];
  const line: Variants = {
    hidden: { y: "105%" },
    show: (i: number) => ({
      y: "0%",
      transition: { duration: 0.9, delay: delay + i * 0.09, ease: [0.16, 1, 0.3, 1] },
    }),
  };
  const trigger = animateOnMount
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "0px 0px -60px 0px" } };

  return (
    <Tag id={id} className={className} initial="hidden" {...trigger}>
      {lines.map((text, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className={cn("block", lineClassName)} variants={line} custom={i}>
            {text}
          </motion.span>
          {/* Collapsed space so search engines and screen readers read the lines as separate words */}
          {i < lines.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
