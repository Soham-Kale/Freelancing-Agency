"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { ProjectThumb } from "@/components/work/ProjectThumb";
import type { Project } from "@/lib/data/projects";

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-night sm:rounded-3xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-white/15 bg-night/80 text-fg backdrop-blur hover:bg-white/10"
        >
          <X className="size-[18px]" />
        </button>

        <ProjectThumb project={project} sizes="(min-width: 768px) 768px, 100vw" />

        <div className="p-7 sm:p-9">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full border border-line-strong px-3 py-1 text-muted">{project.category}</span>
            <span className="rounded-full border border-line-strong px-3 py-1 text-muted">{project.industry}</span>
            {project.placeholder && (
              <span className="rounded-full bg-violet/15 px-3 py-1 text-lavender">Sample project</span>
            )}
          </div>
          <h3 id="project-modal-title" className="mt-5 font-display text-3xl font-semibold text-fg">
            {project.name}
          </h3>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">{project.description}</p>

          <h4 className="mt-8 text-sm font-medium text-fg">What the work covers</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.scope.map((s) => (
              <li key={s} className="rounded-lg bg-white/[0.05] px-3 py-1.5 text-sm text-fg/85">
                {s}
              </li>
            ))}
          </ul>

          {project.placeholder && (
            <p className="mt-8 rounded-xl border border-line bg-white/[0.02] p-4 text-sm leading-relaxed text-muted">
              This is a sample concept showing the kind of project we take on. Full case studies will appear here as
              client work goes live.
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full bg-cta px-6 py-3 text-sm font-medium text-white transition-[filter] hover:brightness-110"
            >
              Start a similar project
            </Link>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-fg hover:bg-white/[0.04]"
              >
                Visit live project <ExternalLink className="size-4" />
              </a>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
