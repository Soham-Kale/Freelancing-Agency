import { ArrowRight } from "lucide-react";
import Link from "next/link";

/** End-of-article enquiry prompt, tied to the article's service. */
export function ArticleCta({
  title,
  text,
  label,
  serviceHref,
  serviceName,
}: {
  title: string;
  text: string;
  label: string;
  serviceHref: string;
  serviceName: string;
}) {
  return (
    <aside className="relative mt-14 overflow-hidden rounded-3xl bg-primary px-6 py-10 text-white shadow-cta sm:px-10">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-white/10 blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-28 left-1/3 size-72 rounded-full bg-magenta/40 blur-3xl" />
      <div className="relative">
        <p className="font-display text-[24px] font-bold leading-[32px] text-white sm:text-[28px] sm:leading-9">{title}</p>
        <p className="mt-3 max-w-xl text-[16px] leading-[27px] text-white/85">{text}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="#contact"
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[16px] font-semibold leading-6 text-primary transition-[background,transform] duration-300 hover:-translate-y-0.5 hover:bg-lavender sm:w-auto"
          >
            {label}
            <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href={serviceHref}
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-[16px] font-semibold leading-6 text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
          >
            Explore our {serviceName} service
          </Link>
        </div>
      </div>
    </aside>
  );
}
