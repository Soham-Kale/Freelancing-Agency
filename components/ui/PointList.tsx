import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Point = { title: string; text: string };

/** A quiet list of titled points, separated by hairlines. Numbered by default, or with an icon per row. */
export function PointList({
  items,
  columns = 2,
  icon: Icon,
  numbered = true,
  className,
}: {
  items: Point[];
  columns?: 1 | 2 | 3;
  icon?: LucideIcon;
  numbered?: boolean;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid gap-x-10",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {items.map((p, i) => (
        <li key={p.title} className="flex gap-4 border-t border-tertiary py-6 sm:py-7">
          {Icon ? (
            <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-lavender text-primary">
              <Icon className="size-5" />
            </span>
          ) : numbered ? (
            <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border border-tertiary bg-white text-sm font-semibold tabular-nums text-primary">
              {String(i + 1).padStart(2, "0")}
            </span>
          ) : null}
          <div>
            <h3 className="font-display text-[18px] font-semibold leading-6 text-on-surface sm:text-[20px]">{p.title}</h3>
            <p className="mt-2 text-[15px] leading-[24px] text-text-muted">{p.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
