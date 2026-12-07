"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { ProjectThumb } from "@/components/work/ProjectThumb";
import { sampleOutcomeNote, type Project } from "@/lib/data/projects";
import { services } from "@/lib/data/services";

/** Project details laid out as a short case study: challenge, solution, services delivered and outcome. */
export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const related = services.filter((s) => project.services.includes(s.id));

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      // Keep keyboard focus inside the dialog while it is open
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/40 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-border bg-white shadow-card-hover sm:rounded-3xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-tertiary bg-white/90 text-on-surface backdrop-blur hover:border-primary hover:text-primary"
        >
          <X className="size-[18px]" />
        </button>

        <ProjectThumb project={project} sizes="(min-width: 768px) 768px, 100vw" />

        <div className="p-7 sm:p-9">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="chip">{project.category}</span>
            <span className="chip">{project.industry}</span>
            {project.placeholder && (
              <span className="chip border-transparent bg-lavender text-primary">Sample concept</span>
            )}
          </div>
          <h3 id="project-modal-title" className="mt-5 font-display text-[29px] font-bold leading-9 text-on-surface">
            {project.name}
          </h3>
          <p className="mt-3 max-w-xl text-[16px] leading-[26px] text-text-muted">{project.description}</p>

          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-[14px] font-semibold leading-5 text-on-surface">{project.placeholder ? "The brief" : "The challenge"}</dt>
              <dd className="mt-2 text-[15px] leading-[24px] text-text-muted">{project.challenge}</dd>
            </div>
            <div>
              <dt className="text-[14px] font-semibold leading-5 text-on-surface">{project.placeholder ? "Our approach" : "Our solution"}</dt>
              <dd className="mt-2 text-[15px] leading-[24px] text-text-muted">{project.solution}</dd>
            </div>
          </dl>

          <h4 className="mt-8 text-[14px] font-semibold leading-5 text-on-surface">Services delivered</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.scope.map((s) => (
              <li key={s} className="rounded-lg border border-border bg-night px-3 py-1.5 text-sm text-text-muted">
                {s}
              </li>
            ))}
          </ul>
          {related.length ? (
            <p className="mt-3 text-[14px] leading-[22px] text-secondary">
              Related services:{" "}
              {related.map((s, i) => (
                <span key={s.id}>
                  {i > 0 ? ", " : null}
                  <Link href={`/services/${s.slug}`} onClick={onClose} className="font-semibold text-primary underline-offset-4 hover:underline">
                    {s.title}
                  </Link>
                </span>
              ))}
            </p>
          ) : null}

          <h4 className="mt-8 text-[14px] font-semibold leading-5 text-on-surface">The outcome</h4>
          <p className="mt-2 rounded-xl border border-border bg-night p-4 text-[14px] leading-[22px] text-text-muted">
            {project.outcome ?? sampleOutcomeNote}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              onClick={onClose}
              className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-primary px-7 py-3.5 text-[16px] font-semibold leading-6 text-white shadow-cta transition-colors hover:bg-primary-hover"
            >
              Start a Similar Project
            </Link>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-tertiary bg-white px-7 py-3.5 text-[16px] font-semibold leading-6 text-secondary hover:border-primary/40 hover:text-primary"
              >
                Visit Live Project <ExternalLink className="size-4" />
              </a>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
