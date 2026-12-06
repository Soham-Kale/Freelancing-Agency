import { useId } from "react";
import { cn } from "@/lib/utils";

/** tone = the background the logo sits on. The site is light, so "light" is the default. */
type MarkProps = { className?: string; tone?: "dark" | "light"; title?: string };

/** FA ligature: the F's stem and arms share the A's slanted indigo leg. */
export function LogoMark({ className, tone = "light", title }: MarkProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={`leg-${id}`} x1="24" y1="7" x2="40" y2="41" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818CF8" />
          <stop offset="1" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <path d="M8 7h19v6H14v9h15.5v6H14v13H8z" fill={tone === "dark" ? "#FFFFFF" : "#0F172A"} />
      <path d="M24 7h6l10 34h-6z" fill={`url(#leg-${id})`} />
    </svg>
  );
}

export function Logo({ className, tone = "light" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-8" tone={tone} />
      <span
        className={cn(
          "whitespace-nowrap font-display text-[1.06rem] font-bold leading-none",
          tone === "dark" ? "text-white" : "text-on-surface",
        )}
      >
        Freelancing <span className={cn("font-normal", tone === "dark" ? "text-slate-300" : "text-secondary")}>Agency</span>
      </span>
    </span>
  );
}
