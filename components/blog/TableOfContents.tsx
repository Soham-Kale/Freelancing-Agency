"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { TocItem } from "@/lib/blog/posts";
import { cn } from "@/lib/utils";

function useActiveHeading(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -70% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function TocList({ items, active, onNavigate }: { items: TocItem[]; active: string | null; onNavigate?: () => void }) {
  const link = (id: string, text: string, nested = false) => (
    <a
      href={`#${id}`}
      onClick={onNavigate}
      aria-current={active === id ? "location" : undefined}
      className={cn(
        "block border-l-2 py-1.5 transition-colors",
        nested ? "pl-7 text-[13px] leading-5" : "pl-4 text-[14px] leading-[21px]",
        active === id ? "border-primary font-semibold text-primary" : "border-transparent text-secondary hover:text-on-surface",
      )}
    >
      {text}
    </a>
  );
  return (
    <ol className="border-l border-tertiary">
      {items.map((it) => (
        <li key={it.id} className="-ml-px">
          {link(it.id, it.text)}
          {it.children.length ? (
            <ol>
              {it.children.map((c) => (
                <li key={c.id}>{link(c.id, c.text, true)}</li>
              ))}
            </ol>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/** Sticky contents list on large screens (variant "sidebar"), a collapsible panel on phones and tablets (variant "inline"). */
export function TableOfContents({ items, variant }: { items: TocItem[]; variant: "sidebar" | "inline" }) {
  const ids = items.flatMap((i) => [i.id, ...i.children.map((c) => c.id)]);
  const active = useActiveHeading(ids);
  const [open, setOpen] = useState(false);

  if (variant === "sidebar") {
    return (
      <nav aria-label="Table of contents">
        <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-dim">On this page</p>
        <TocList items={items} active={active} />
      </nav>
    );
  }

  return (
    <nav aria-label="Table of contents" className="rounded-2xl border border-tertiary bg-night">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left font-display text-[16px] font-semibold text-on-surface"
      >
        Table of contents
        <ChevronDown aria-hidden className={cn("size-5 text-dim transition-transform duration-300", open && "rotate-180")} />
      </button>
      <div className={cn("px-5 pb-5", !open && "hidden")}>
        <TocList items={items} active={active} onNavigate={() => setOpen(false)} />
      </div>
    </nav>
  );
}
