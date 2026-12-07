import { TriangleAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/blog/Breadcrumbs";
import { legalLastUpdated, legalReviewed, type LegalDoc } from "@/lib/data/legal";

/** Renders a privacy policy or terms document. Shows a draft notice until lib/data/legal.ts marks it reviewed. */
export function LegalPage({ doc, crumb }: { doc: LegalDoc; crumb: string }) {
  return (
    <article className="relative pb-20 pt-28 sm:pt-32 xl:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[420px]">
        <div className="bg-grid absolute inset-0" />
      </div>
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: crumb }]} />
          <h1 className="mt-6 font-display text-[36px] font-bold leading-[42px] tracking-[-0.8px] text-on-surface sm:text-[46px] sm:leading-[54px]">
            {doc.title}
          </h1>
          <p className="mt-3 text-[14px] font-semibold leading-5 text-secondary">Last updated: {legalLastUpdated}</p>

          {!legalReviewed ? (
            <p role="note" className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-50 p-5 text-[15px] leading-[24px] text-amber-800">
              <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
              <span>
                <strong className="font-semibold">Draft: under legal review.</strong> This page is starter text and has not yet been reviewed
                by a lawyer. Some details are still being confirmed.
              </span>
            </p>
          ) : null}

          <p className="mt-8 text-[18px] leading-[30px] text-text-muted">{doc.intro}</p>

          {doc.sections.map((s, i) => (
            <section key={s.heading} aria-labelledby={`legal-${i}`} className="mt-10">
              <h2 id={`legal-${i}`} className="font-display text-[22px] font-semibold leading-8 text-on-surface sm:text-[24px]">
                {i + 1}. {s.heading}
              </h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 32)} className="mt-4 text-[16px] leading-[28px] text-text-muted">
                  {p}
                </p>
              ))}
              {s.list ? (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-[16px] leading-[28px] text-text-muted marker:text-primary">
                  {s.list.map((item) => (
                    <li key={item.slice(0, 32)}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
