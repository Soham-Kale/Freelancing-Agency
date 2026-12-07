import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";
import { notFoundCopy as copy } from "@/lib/data/copy";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <LogoMark className="mx-auto size-14" />
        <p className="mt-8 text-[13px] font-semibold uppercase tracking-[0.1em] text-primary">{copy.eyebrow}</p>
        <h1 className="mt-3 font-display text-[36px] font-bold leading-[40px] tracking-[-0.8px] text-on-surface">{copy.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-[18px] leading-7 text-text-muted">{copy.text}</p>
        <Link href="/" className="mt-8 inline-flex min-h-[52px] items-center rounded-full bg-primary px-7 py-3.5 text-[16px] font-semibold leading-6 text-white shadow-cta hover:bg-primary-hover">
          {copy.primary}
        </Link>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] font-semibold">
          {copy.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-secondary underline-offset-4 hover:text-primary hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
