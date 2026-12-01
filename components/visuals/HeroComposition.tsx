"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * "Your brand, everywhere": one brand carried across a website, an app,
 * a video edit, a design system and a campaign — the whole agency in one frame.
 * Built in code, with a rendered 3D FA monogram floating in front.
 */
export function HeroComposition() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const slow = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const fast = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const mid = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative mx-auto aspect-[1/1] w-full max-w-[620px] select-none [container-type:inline-size]"
    >
      {/* soft glow */}
      <div className="absolute left-[18%] top-[20%] h-[60%] w-[64%] rounded-full bg-violet/25 blur-[90px]" />

      <Layer y={slow} delay={0.15} className="left-0 top-[17%] w-[80%]">
        <BrowserMockup />
      </Layer>

      <Layer y={mid} delay={0.55} className="left-[-3%] top-[5%] w-[28%]">
        <DesignChip />
      </Layer>

      <Layer y={fast} delay={0.4} className="right-[0%] top-[31%] w-[29%]">
        <PhoneMockup />
      </Layer>

      <Layer y={mid} delay={0.7} className="right-[2%] top-[-3%] w-[36%]">
        <GrowthCard />
      </Layer>

      <Layer y={slow} delay={0.85} className="bottom-[4%] left-[5%] w-[70%]">
        <TimelineCard />
      </Layer>

      <Layer y={fast} delay={1} className="bottom-[-7%] right-[-6%] w-[34%]">
        <MonogramBadge />
      </Layer>
    </div>
  );
}

function Layer({
  y,
  delay,
  className,
  children,
}: {
  y: MotionValue<number>;
  delay: number;
  className: string;
  children: ReactNode;
}) {
  return (
    <motion.div style={{ y }} className={`absolute ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const panel =
  "rounded-[2.2cqw] border border-white/10 bg-[#0f1430]/85 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.85),0_0_0_1px_rgb(255_255_255/0.02)_inset] backdrop-blur-xl";

function BrowserMockup() {
  return (
    <div className={`${panel} overflow-hidden`}>
      <div className="flex items-center gap-[1.2cqw] border-b border-white/[0.07] px-[2.4cqw] py-[1.7cqw]">
        <span className="size-[1.4cqw] rounded-full bg-white/15" />
        <span className="size-[1.4cqw] rounded-full bg-white/15" />
        <span className="size-[1.4cqw] rounded-full bg-white/15" />
        <span className="ml-[2cqw] flex-1 rounded-full bg-white/[0.05] px-[2cqw] py-[0.6cqw] text-[1.7cqw] text-muted">
          yourbrand.com
        </span>
      </div>
      <div className="relative px-[4cqw] pb-[5cqw] pt-[3.5cqw]">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-[1.2cqw]">
            <span className="size-[2.6cqw] rounded-[0.7cqw] bg-gradient-to-br from-violet-soft to-violet" />
            <span className="h-[1.2cqw] w-[10cqw] rounded-full bg-white/25" />
          </span>
          <span className="flex gap-[2cqw]">
            {[7, 6, 8].map((w, i) => (
              <span key={i} className="h-[0.9cqw] rounded-full bg-white/15" style={{ width: `${w}cqw` }} />
            ))}
          </span>
        </div>
        <div className="mt-[5cqw] grid grid-cols-[1.1fr_1fr] items-center gap-[3cqw]">
          <div>
            <p className="font-display text-[4.3cqw] font-semibold leading-[1.02] tracking-[-0.03em] text-fg">
              Your brand,
              <br />
              everywhere.
            </p>
            <span className="mt-[1.8cqw] block h-[0.9cqw] w-[80%] rounded-full bg-white/12" />
            <span className="mt-[1cqw] block h-[0.9cqw] w-[60%] rounded-full bg-white/12" />
            <span className="mt-[2.6cqw] inline-block rounded-full bg-violet px-[2.6cqw] py-[1.1cqw] text-[1.6cqw] font-medium text-white">
              Get started
            </span>
          </div>
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.6cqw] bg-gradient-to-br from-[#2b2263] via-[#1a1d48] to-[#122241]">
            <div className="absolute -right-[10%] -top-[15%] size-[70%] rounded-full bg-violet/60 blur-[3cqw]" />
            <div className="absolute bottom-[-20%] left-[-10%] size-[60%] rounded-full bg-sky/40 blur-[3cqw]" />
            <svg viewBox="0 0 100 80" className="absolute inset-0 size-full">
              <path d="M8 66 Q30 22 52 46 T94 18" fill="none" stroke="white" strokeOpacity=".55" strokeWidth="1.2" />
              <circle cx="52" cy="46" r="2.4" fill="white" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneMockup() {
  return (
    <div className="rounded-[4.4cqw] border border-white/12 bg-[#0a0e24] p-[1cqw] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)]">
      <div className="relative aspect-[9/18.5] overflow-hidden rounded-[3.6cqw] bg-gradient-to-b from-[#161b3d] to-[#0d1129] px-[2.2cqw] pt-[3.6cqw]">
        <span className="absolute left-1/2 top-[1.2cqw] h-[1.3cqw] w-[8cqw] -translate-x-1/2 rounded-full bg-black/70" />
        <p className="text-[1.5cqw] text-muted">Good morning</p>
        <p className="font-display text-[2.6cqw] font-semibold leading-tight text-fg">Your Brand</p>
        <div className="mt-[2cqw] rounded-[1.8cqw] bg-gradient-to-br from-violet to-[#5b45d6] p-[2cqw]">
          <span className="block h-[0.8cqw] w-[60%] rounded-full bg-white/50" />
          <span className="mt-[1.4cqw] block font-display text-[2.4cqw] font-semibold text-white">New arrivals</span>
          <span className="mt-[1.4cqw] inline-block rounded-full bg-white px-[1.6cqw] py-[0.6cqw] text-[1.2cqw] font-medium text-violet">
            Shop now
          </span>
        </div>
        <div className="mt-[1.8cqw] grid grid-cols-2 gap-[1.4cqw]">
          {["#C084FC", "#7AA2FF"].map((c) => (
            <div key={c} className="rounded-[1.4cqw] bg-white/[0.05] p-[1.2cqw]">
              <span className="block aspect-square rounded-[1cqw]" style={{ background: `${c}55` }} />
              <span className="mt-[1cqw] block h-[0.7cqw] w-[80%] rounded-full bg-white/20" />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-[2.2cqw] bottom-[2.2cqw] flex justify-around rounded-full bg-white/[0.06] py-[1.3cqw]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`size-[1.4cqw] rounded-full ${i === 0 ? "bg-violet-soft" : "bg-white/25"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function GrowthCard() {
  return (
    <div className={`${panel} p-[2.6cqw]`}>
      <div className="flex items-center justify-between">
        <span className="text-[1.75cqw] text-muted">Audience growth</span>
        <span className="rounded-full bg-emerald-400/15 px-[1.4cqw] py-[0.4cqw] text-[1.4cqw] text-emerald-300">
          This month
        </span>
      </div>
      <svg viewBox="0 0 200 70" className="mt-[1.8cqw] w-full overflow-visible">
        <defs>
          <linearGradient id="growth-fill" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#7C5CFF" stopOpacity=".45" />
            <stop offset="1" stopColor="#7C5CFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 62 C 25 58, 35 48, 55 50 S 90 36, 110 38 S 150 18, 170 16 S 192 6, 200 4 L 200 70 L 0 70 Z"
          fill="url(#growth-fill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        />
        <motion.path
          d="M0 62 C 25 58, 35 48, 55 50 S 90 36, 110 38 S 150 18, 170 16 S 192 6, 200 4"
          fill="none"
          stroke="#B9ABFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1, duration: 1.4, ease }}
        />
      </svg>
      <div className="mt-[1.4cqw] flex gap-[1cqw]">
        {["Reels", "Ads", "SEO"].map((t) => (
          <span key={t} className="rounded-full border border-white/10 px-[1.3cqw] py-[0.4cqw] text-[1.35cqw] text-muted">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function DesignChip() {
  return (
    <div className={`${panel} p-[2.4cqw]`}>
      <div className="flex items-end justify-between">
        <span className="font-display text-[6cqw] font-semibold leading-none tracking-[-0.04em] text-fg">Aa</span>
        <span className="text-[1.35cqw] text-muted">Brand kit</span>
      </div>
      <div className="mt-[2cqw] flex gap-[0.9cqw]">
        {["#7C5CFF", "#B9ABFF", "#7AA2FF", "#F3F2FB"].map((c) => (
          <span key={c} className="aspect-square flex-1 rounded-full ring-1 ring-white/10" style={{ background: c }} />
        ))}
      </div>
    </div>
  );
}

const tracks = [
  [
    { w: 22, c: "#7C5CFF", t: "intro" },
    { w: 34, c: "#8B7CFF", t: "product" },
    { w: 28, c: "#7AA2FF", t: "outro" },
  ],
  [
    { w: 14, c: "#F472B6", t: "title" },
    { w: 40, c: "#C084FC", t: "" },
  ],
  [{ w: 86, c: "#5EC8F2", t: "" }],
];

function TimelineCard() {
  return (
    <div className={`${panel} p-[2.4cqw]`}>
      <div className="flex items-center justify-between">
        <span className="text-[1.75cqw] text-muted">brand-reel.mp4</span>
        <span className="text-[1.5cqw] tabular-nums text-dim">00:14 / 00:30</span>
      </div>
      <div className="relative mt-[2cqw] space-y-[1cqw]">
        {tracks.map((track, ti) => (
          <div key={ti} className="flex gap-[0.8cqw]">
            {track.map((clip, ci) => (
              <span
                key={ci}
                className="flex h-[3.4cqw] items-center overflow-hidden rounded-[0.8cqw] px-[1.2cqw] text-[1.3cqw] text-white/85"
                style={{
                  width: `${clip.w}%`,
                  background: ti === 2 ? `${clip.c}22` : `${clip.c}${ti === 0 ? "cc" : "99"}`,
                  marginLeft: ti === 1 && ci === 0 ? "10%" : undefined,
                }}
              >
                {ti === 2 ? <Waveform /> : clip.t}
              </span>
            ))}
          </div>
        ))}
        <motion.span
          className="absolute -top-[1cqw] bottom-[-1cqw] w-[2px] rounded-full bg-white shadow-[0_0_12px_white]"
          initial={{ left: "8%" }}
          animate={{ left: ["8%", "88%"] }}
          transition={{ duration: 9, ease: "linear", repeat: Infinity, repeatType: "reverse", delay: 1.4 }}
        />
      </div>
    </div>
  );
}

function Waveform() {
  return (
    <svg viewBox="0 0 120 10" preserveAspectRatio="none" className="h-[60%] w-full">
      {Array.from({ length: 60 }).map((_, i) => {
        const h = 2 + Math.abs(Math.sin(i * 0.7) * 6) + (i % 3);
        return <rect key={i} x={i * 2} y={5 - h / 2} width="1" height={h} fill="#5EC8F2" opacity=".8" />;
      })}
    </svg>
  );
}

function MonogramBadge() {
  return (
    <div className="relative aspect-square animate-float drop-shadow-[0_30px_40px_rgb(0_0_0/0.55)]">
      <Image src="/images/hero/fa-3d.webp" alt="" fill priority sizes="(min-width: 1024px) 220px, 34vw" className="object-contain" />
    </div>
  );
}
