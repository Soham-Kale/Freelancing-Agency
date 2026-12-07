import { ArrowRight } from "lucide-react";
import Link from "next/link";

type Cta = { label: string; href: string };

/** Indigo call-to-action band used to close a page or lead into the contact form. */
export function CtaBand({
  id,
  title,
  text,
  primary,
  secondary,
}: {
  id: string;
  title: [string, string];
  text: string;
  primary: Cta;
  secondary?: Cta;
}) {
  return (
    <section aria-labelledby={id} className="section-y relative">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-white shadow-cta sm:px-12 lg:py-14">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 left-1/3 size-72 rounded-full bg-magenta/40 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 id={id} className="font-display text-[28px] font-bold leading-[36px] text-white sm:text-[34px] sm:leading-[42px]">
                {title[0]} <span className="block text-white/85">{title[1]}</span>
              </h2>
              <p className="mt-4 max-w-xl text-[17px] leading-[28px] text-white/85">{text}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                href={primary.href}
                className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[16px] font-semibold leading-6 text-primary transition-[background,transform] duration-300 hover:-translate-y-0.5 hover:bg-lavender sm:w-auto"
              >
                {primary.label}
                <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              {secondary ? (
                <Link
                  href={secondary.href}
                  className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-[16px] font-semibold leading-6 text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
                >
                  {secondary.label}
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
