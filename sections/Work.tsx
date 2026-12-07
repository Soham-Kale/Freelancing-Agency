"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectThumb } from "@/components/work/ProjectThumb";
import { ProjectModal } from "@/components/work/ProjectModal";
import { projects, projectCategories, type Project } from "@/lib/data/projects";
import { homeCopy } from "@/lib/data/copy";
import { cn } from "@/lib/utils";

type Filter = (typeof projectCategories)[number];

const copy = homeCopy.work;

/** Project grid with category filters. Used on the homepage and on /portfolio (with its own heading). */
export function Work({
  title = copy.title,
  intro = copy.intro,
  showPortfolioLink = true,
}: {
  title?: [string, string];
  intro?: string;
  showPortfolioLink?: boolean;
} = {}) {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" aria-labelledby="work-title" className="section-y relative">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="work-title" title={[title[0], <span key="h" className="text-gradient">{title[1]}</span>]} intro={intro} />

          <div role="group" aria-label="Filter projects" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {projectCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={cn(
                  "chip relative isolate shrink-0 transition-colors duration-300",
                  filter === c ? "border-transparent text-white" : "hover:border-primary/40 hover:text-primary",
                )}
              >
                {filter === c && (
                  <motion.span
                    layoutId="work-filter"
                    className="absolute inset-[-1px] -z-10 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <article className="card group relative flex h-full flex-col overflow-hidden transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-card-hover">
                  <div className="relative">
                    <ProjectThumb project={p} />
                    {p.placeholder && (
                      <span className="pointer-events-none absolute left-4 top-4 z-[1] rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold leading-4 text-primary shadow-card backdrop-blur">
                        {copy.sampleLabel}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[12px] font-semibold leading-4 text-secondary">
                      {p.industry} <span aria-hidden className="px-1 text-line-strong">/</span> {p.category}
                    </p>
                    <h3 className="mt-2 font-display text-[20px] font-semibold leading-6 text-on-surface">{p.name}</h3>
                    <p className="mt-2 flex-1 text-[14px] leading-[22px] text-text-muted">{p.description}</p>
                    <button
                      type="button"
                      onClick={() => setOpen(p)}
                      className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-tertiary bg-white px-5 py-2.5 text-[14px] font-semibold leading-5 text-secondary transition-colors after:absolute after:inset-0 after:rounded-2xl after:content-[''] group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                    >
                      {copy.viewLabel}
                      <span className="sr-only">: {p.name}</span>
                    </button>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {showPortfolioLink ? (
          <Link
            href="/portfolio"
            className="group mt-10 inline-flex items-center gap-1.5 text-[16px] font-semibold leading-6 text-secondary transition-colors hover:text-primary"
          >
            {copy.allLink}
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        ) : null}
      </div>

      <AnimatePresence>{open && <ProjectModal project={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
