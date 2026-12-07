import type { Author } from "@/lib/blog/authors";
import { LogoMark } from "@/components/brand/Logo";

export function AuthorBox({ author }: { author: Author }) {
  return (
    <section aria-label="About the author" className="mt-12 flex flex-col gap-5 rounded-2xl border border-tertiary bg-night p-6 sm:flex-row sm:items-start sm:p-7">
      <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-tertiary bg-white">
        <LogoMark className="size-9" title="" />
      </span>
      <div>
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-dim">Written by</p>
        <p className="mt-1 font-display text-[18px] font-semibold leading-6 text-on-surface">{author.name}</p>
        <p className="text-[14px] font-medium leading-5 text-secondary">{author.role}</p>
        <p className="mt-3 text-[15px] leading-[25px] text-text-muted">{author.bio}</p>
      </div>
    </section>
  );
}
