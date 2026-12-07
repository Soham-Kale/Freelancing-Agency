import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/blog/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";

type Cta = { label: string; href: string };

/** Opening section for inner pages: breadcrumb, an H1 that carries a small keyword line and a two-line headline,
 *  an introduction and up to two buttons. An optional visual sits beside it on large screens. */
export function PageHero({
  id,
  crumbs,
  keywordLine,
  headline,
  intro,
  primary,
  secondary,
  visual,
}: {
  id: string;
  crumbs: { name: string; href?: string }[];
  keywordLine: string;
  headline: [string, string];
  intro: ReactNode;
  primary?: Cta;
  secondary?: Cta;
  visual?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="relative overflow-hidden pb-12 pt-28 sm:pt-32 lg:pb-16 xl:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute right-[-10%] top-[-10%] h-[520px] w-[640px] rounded-full bg-magenta/[0.12] blur-[140px]" />
      </div>

      <div className={visual ? "container-x relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16" : "container-x relative"}>
        <div className={visual ? undefined : "max-w-3xl"}>
          <Breadcrumbs items={crumbs} />
          <h1
            id={id}
            className="mt-6 font-display text-[36px] font-bold leading-[40px] tracking-[-0.8px] text-on-surface sm:text-[44px] sm:leading-[50px] lg:text-[52px] lg:leading-[58px]"
          >
            <span className="mb-3 block font-sans text-[15px] font-semibold leading-6 tracking-normal text-primary sm:text-[16px]">
              {keywordLine}
            </span>
            {headline[0]} <span className="text-gradient">{headline[1]}</span>
          </h1>
          <div className="mt-6 max-w-xl space-y-5 text-[18px] leading-[28px] text-text-muted">{intro}</div>
          {primary || secondary ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {primary ? (
                <ButtonLink href={primary.href} className="w-full sm:w-auto">
                  {primary.label}
                  <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                </ButtonLink>
              ) : null}
              {secondary ? (
                <ButtonLink href={secondary.href} variant="outline" className="w-full sm:w-auto">
                  {secondary.label}
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </div>
        {visual}
      </div>
    </section>
  );
}
