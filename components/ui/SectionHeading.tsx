import type { ReactNode } from "react";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  title,
  intro,
  align = "left",
  className,
}: {
  id?: string;
  title: ReactNode[];
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <TextReveal
        id={id}
        lines={title}
        className="font-display text-[29px] font-bold leading-[36px] text-on-surface sm:text-[32px] sm:leading-[40px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.8px]"
      />
      {intro ? (
        <Reveal delay={0.15}>
          <p className={cn("mt-4 max-w-xl text-[18px] leading-[28px] text-text-muted", align === "center" && "mx-auto")}>
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
