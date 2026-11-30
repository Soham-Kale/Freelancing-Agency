"use client";

import { motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";

const cursors = [
  { label: "Design", color: "#C084FC", x: "14%", y: "22%", dx: 10, dy: 6 },
  { label: "Development", color: "#7AA2FF", x: "64%", y: "40%", dx: -8, dy: 10 },
  { label: "Video", color: "#F472B6", x: "22%", y: "74%", dx: 12, dy: -6 },
  { label: "Marketing", color: "#5EC8F2", x: "70%", y: "80%", dx: -10, dy: -8 },
];

/** A shared canvas with role cursors: one team working on one project together. */
export function StudioCanvas() {
  return (
    <div
      aria-hidden
      className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl border border-line bg-[#0b0f26] [container-type:inline-size]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.07)_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="absolute left-[30%] top-[18%] size-[50%] rounded-full bg-violet/25 blur-[70px]" />

      {/* Toolbar */}
      <div className="absolute left-1/2 top-[5%] flex -translate-x-1/2 gap-[1.2cqw] rounded-full border border-white/10 bg-night/80 px-[2cqw] py-[1.2cqw] backdrop-blur">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`size-[2.6cqw] rounded-[0.7cqw] ${i === 1 ? "bg-violet" : "bg-white/12"}`} />
        ))}
      </div>

      {/* Artboard */}
      <div className="absolute left-[18%] top-[20%] w-[64%] rounded-[2cqw] border border-white/10 bg-[#11163a] p-[3cqw]">
        <div className="flex items-center justify-between">
          <span className="h-[1.6cqw] w-[18%] rounded-full bg-white/40" />
          <span className="h-[3.4cqw] w-[16%] rounded-full bg-violet" />
        </div>
        <div className="mt-[4cqw] h-[3.4cqw] w-[78%] rounded-[0.8cqw] bg-white/75" />
        <div className="mt-[1.4cqw] h-[3.4cqw] w-[52%] rounded-[0.8cqw] bg-white/75" />
        <div className="mt-[4cqw] grid grid-cols-3 gap-[2cqw]">
          {["#C084FC", "#7AA2FF", "#F472B6"].map((c) => (
            <span key={c} className="aspect-[4/3] rounded-[1.2cqw]" style={{ background: `${c}55` }} />
          ))}
        </div>
        <motion.span
          className="pointer-events-none absolute -inset-[1px] rounded-[2cqw] border-2 border-dashed border-violet-soft/60"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        />
      </div>

      {/* Sticky note */}
      <div className="absolute right-[5%] top-[13%] w-[22%] rotate-3 rounded-[1.2cqw] bg-[#f7e27a] p-[1.8cqw] text-[1.9cqw] font-medium leading-snug text-[#3b3410] shadow-xl">
        Launch checklist ready
      </div>

      {cursors.map((c, i) => (
        <motion.div
          key={c.label}
          className="absolute"
          style={{ left: c.x, top: c.y }}
          initial={{ opacity: 0, x: c.dx * 3, y: c.dy * 3 }}
          whileInView={{ opacity: 1, x: [c.dx * 3, 0, c.dx, 0], y: [c.dy * 3, 0, c.dy, 0] }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 2.4, delay: 0.3 + i * 0.25, ease: "easeInOut" }}
        >
          <MousePointer2 className="size-[4.2cqw] -rotate-6 drop-shadow" style={{ color: c.color, fill: c.color }} />
          <span
            className="ml-[2.8cqw] mt-[0.4cqw] inline-block rounded-full px-[1.8cqw] py-[0.7cqw] text-[2cqw] font-medium text-[#0b0f26]"
            style={{ background: c.color }}
          >
            {c.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
