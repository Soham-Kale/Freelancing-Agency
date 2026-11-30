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
  title: string[];
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <TextReveal
        id={id}
        lines={title}
        className="font-display text-[2.15rem] font-semibold leading-[1.04] text-fg sm:text-5xl lg:text-[3.6rem]"
      />
      {intro ? (
        <Reveal delay={0.15}>
          <p className={cn("mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted", align === "center" && "mx-auto")}>
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
