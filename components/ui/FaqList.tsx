import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/data/service-pages";

/** Questions and answers as native disclosure widgets: every answer is in the HTML for search engines,
 *  and they open with the keyboard without any script. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <ul className="border-t border-tertiary">
      {faqs.map((f) => (
        <li key={f.q} className="border-b border-tertiary">
          <details className="group py-1">
            <summary className="flex cursor-pointer list-none items-center gap-4 rounded-xl px-3 py-5 transition-colors duration-300 hover:bg-night [&::-webkit-details-marker]:hidden">
              <h3 className="flex-1 font-display text-[18px] font-semibold leading-6 text-on-surface sm:text-[20px] sm:leading-7">
                {f.q}
              </h3>
              <ChevronDown aria-hidden className="size-5 shrink-0 text-dim transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <p className="max-w-2xl px-3 pb-6 text-[16px] leading-[26px] text-text-muted">{f.a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
