import { CircleCheck, Info, Lightbulb, ReceiptIndianRupee } from "lucide-react";
import type { Block } from "@/lib/blog/types";
import { RichText } from "@/components/blog/RichText";
import { cn } from "@/lib/utils";

const calloutStyles = {
  tip: { icon: Lightbulb, box: "border-primary/20 bg-lavender", icon_: "text-primary" },
  note: { icon: Info, box: "border-tertiary bg-night", icon_: "text-secondary" },
  estimate: { icon: ReceiptIndianRupee, box: "border-amber-300/60 bg-amber-50", icon_: "text-amber-700" },
} as const;

/** Renders an article's content blocks with the site's editorial type scale. */
export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className="mt-5 text-[17px] leading-[30px] text-text-muted">
                <RichText text={b.text} />
              </p>
            );
          case "h2":
            return (
              <h2
                key={i}
                id={b.id}
                className="mt-14 scroll-mt-28 font-display text-[26px] font-bold leading-[34px] tracking-[-0.4px] text-on-surface sm:text-[30px] sm:leading-[38px]"
              >
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} id={b.id} className="mt-9 scroll-mt-28 font-display text-[20px] font-semibold leading-7 text-on-surface sm:text-[22px] sm:leading-8">
                {b.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={i} className="mt-5 space-y-3">
                {b.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[17px] leading-[30px] text-text-muted">
                    <span aria-hidden className="mt-[13px] size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      <RichText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="mt-5 space-y-3">
                {b.items.map((item, n) => (
                  <li key={item} className="flex gap-3 text-[17px] leading-[30px] text-text-muted">
                    <span
                      aria-hidden
                      className="mt-[3px] grid size-6 shrink-0 place-items-center rounded-full bg-lavender text-[13px] font-semibold leading-none text-primary"
                    >
                      {n + 1}
                    </span>
                    <span>
                      <RichText text={item} />
                    </span>
                  </li>
                ))}
              </ol>
            );
          case "table":
            return (
              <figure key={i} className="mt-8">
                <div className="overflow-x-auto rounded-2xl border border-tertiary" tabIndex={0} role="region" aria-label={b.caption}>
                  <table className="w-full min-w-[34rem] border-collapse text-left text-[15px] leading-6">
                    <caption className="border-b border-tertiary bg-night px-5 py-3 text-left font-display text-[15px] font-semibold text-on-surface">
                      {b.caption}
                    </caption>
                    <thead>
                      <tr className="border-b border-tertiary bg-white">
                        {b.columns.map((c) => (
                          <th key={c} scope="col" className="px-5 py-3 font-semibold text-on-surface">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((row) => (
                        <tr key={row.join("|")} className="border-b border-border last:border-0 even:bg-night/60">
                          {row.map((cell, ci) =>
                            ci === 0 ? (
                              <th key={ci} scope="row" className="px-5 py-3 align-top font-semibold text-on-surface">
                                <RichText text={cell} />
                              </th>
                            ) : (
                              <td key={ci} className="px-5 py-3 align-top text-text-muted">
                                <RichText text={cell} />
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.note ? (
                  <figcaption className="mt-3 text-[14px] leading-[22px] text-dim">
                    <RichText text={b.note} />
                  </figcaption>
                ) : null}
              </figure>
            );
          case "callout": {
            const s = calloutStyles[b.variant];
            const Icon = s.icon;
            return (
              <aside key={i} className={cn("mt-8 flex gap-4 rounded-2xl border p-5 sm:p-6", s.box)}>
                <Icon aria-hidden className={cn("mt-0.5 size-6 shrink-0", s.icon_)} />
                <div>
                  <p className="font-display text-[17px] font-semibold leading-6 text-on-surface">{b.title}</p>
                  <p className="mt-2 text-[16px] leading-[27px] text-text-muted">
                    <RichText text={b.text} />
                  </p>
                </div>
              </aside>
            );
          }
          case "takeaways":
            return (
              <aside key={i} className="mt-8 rounded-2xl border border-primary/15 bg-lavender/70 p-5 sm:p-7">
                <p className="font-display text-[18px] font-semibold leading-6 text-on-surface">{b.title ?? "Key takeaways"}</p>
                <ul className="mt-4 space-y-3">
                  {b.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[16px] leading-[27px] text-text-muted">
                      <CircleCheck aria-hidden className="mt-1 size-5 shrink-0 text-primary" />
                      <span>
                        <RichText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </aside>
            );
        }
      })}
    </>
  );
}
