"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectThumb } from "@/components/work/ProjectThumb";
import { ProjectModal } from "@/components/work/ProjectModal";
import { projects, projectCategories, type Project } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

type Filter = (typeof projectCategories)[number];

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" aria-labelledby="work-title" className="section-y relative">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="work-title"
            title={[<span key="h">Ideas Turned Into <span className="text-gradient">Impact.</span></span>]}
            intro="A look at the kind of projects we build. Sample concepts are marked, and real case studies are added as client work goes live."
          />

          <div role="group" aria-label="Filter projects" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
            {projectCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={cn(
                  "relative isolate shrink-0 rounded-full px-4 py-2 text-sm transition-colors duration-300",
                  filter === c ? "text-white" : "text-muted hover:text-fg",
                )}
              >
                {filter === c && (
                  <motion.span
                    layoutId="work-filter"
                    className="absolute inset-0 -z-10 rounded-full border border-violet/50 bg-violet/20"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-night/60 transition-colors duration-500 hover:border-line-strong">
                  <div className="relative">
                    <ProjectThumb project={p} />
                    {p.placeholder && (
                      <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-xs text-lavender backdrop-blur">
                        Sample project
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm text-dim">
                      {p.industry} <span aria-hidden className="px-1 text-line-strong">/</span> {p.category}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-fg">{p.name}</h3>
                    <p className="mt-2 flex-1 text-[0.94rem] leading-relaxed text-muted">{p.description}</p>
                    <button
                      type="button"
                      onClick={() => setOpen(p)}
                      className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-violet-soft/60 hover:bg-violet/10"
                    >
                      View Project
                      <span className="sr-only">: {p.name}</span>
                    </button>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>{open && <ProjectModal project={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
