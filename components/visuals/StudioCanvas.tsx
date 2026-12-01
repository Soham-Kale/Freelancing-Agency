"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";

/** Role cursors placed over the parts of the desk each discipline works on. */
const cursors = [
  { label: "Design", color: "#C084FC", x: "36%", y: "16%", dx: 10, dy: 6 },
  { label: "Development", color: "#7AA2FF", x: "66%", y: "34%", dx: -8, dy: 10 },
  { label: "Video", color: "#F472B6", x: "50%", y: "58%", dx: 12, dy: -6 },
  { label: "Marketing", color: "#5EC8F2", x: "16%", y: "70%", dx: -10, dy: -8 },
];

/** 3D studio desk with role cursors: one team working on one project together. */
export function StudioCanvas() {
  return (
    <div className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl border border-line bg-[#0b0f26] [container-type:inline-size]">
      <Image
        src="/images/about/studio.webp"
        alt="3D illustration of a creative studio desk with a design monitor, a laptop showing code, a drawing tablet and a plant"
        fill
        sizes="(min-width: 1024px) 600px, 100vw"
        className="object-cover"
      />

      {cursors.map((c, i) => (
        <motion.div
          key={c.label}
          aria-hidden
          className="absolute"
          style={{ left: c.x, top: c.y }}
          initial={{ opacity: 0, x: c.dx * 3, y: c.dy * 3 }}
          whileInView={{ opacity: 1, x: [c.dx * 3, 0, c.dx, 0], y: [c.dy * 3, 0, c.dy, 0] }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 2.4, delay: 0.3 + i * 0.25, ease: "easeInOut" }}
        >
          <MousePointer2 className="size-[4.2cqw] -rotate-6 drop-shadow" style={{ color: c.color, fill: c.color }} />
          <span
            className="ml-[2.8cqw] mt-[0.4cqw] inline-block rounded-full px-[1.8cqw] py-[0.7cqw] text-[2cqw] font-medium text-[#0b0f26] shadow-lg"
            style={{ background: c.color }}
          >
            {c.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
