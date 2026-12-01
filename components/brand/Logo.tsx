import { useId } from "react";
import { cn } from "@/lib/utils";

type MarkProps = { className?: string; tone?: "dark" | "light"; title?: string };

/** FA ligature: the F's stem and arms share the A's slanted violet leg. */
export function LogoMark({ className, tone = "dark", title }: MarkProps) {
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
          <stop stopColor="#C9A2FF" />
          <stop offset="1" stopColor="#8B3DFF" />
        </linearGradient>
      </defs>
      <path d="M8 7h19v6H14v9h15.5v6H14v13H8z" fill={tone === "dark" ? "#FFFFFF" : "#0F0A21"} />
      <path d="M24 7h6l10 34h-6z" fill={`url(#leg-${id})`} />
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-8" tone={tone} />
      <span
        className={cn(
          "whitespace-nowrap font-display text-[1.06rem] font-semibold leading-none tracking-[-0.02em]",
          tone === "dark" ? "text-fg" : "text-night",
        )}
      >
        Freelancing <span className={cn("font-normal", tone === "dark" ? "text-muted" : "text-dim")}>Agency</span>
      </span>
    </span>
  );
}
