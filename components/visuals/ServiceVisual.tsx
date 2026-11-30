import type { ReactNode } from "react";
import { Play, Search, Heart, MessageCircle, Send } from "lucide-react";
import type { ServiceId } from "@/lib/data/services";

/** A small illustrative scene for each service, tinted with that service's accent. */
export function ServiceVisual({ id, accent }: { id: ServiceId; accent: string }) {
  return (
    <div
      aria-hidden
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-[#0c1029] [container-type:inline-size]"
    >
      <div
        className="absolute -right-[10%] -top-[30%] size-[70%] rounded-full blur-[60px]"
        style={{ background: `${accent}40` }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.06)_1px,transparent_0)] [background-size:18px_18px]" />
      <div className="relative flex size-full items-center justify-center p-[6cqw]">{scenes[id](accent)}</div>
    </div>
  );
}

const scenes: Record<ServiceId, (a: string) => ReactNode> = {
  video: (a) => (
    <div className="w-full">
      <div className="relative mx-auto aspect-video w-[62%] overflow-hidden rounded-[2cqw] border border-white/10 bg-gradient-to-br from-[#241a45] to-[#101433]">
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid size-[9cqw] place-items-center rounded-full bg-white/90" style={{ color: a }}>
            <Play className="size-[4cqw] translate-x-[0.3cqw] fill-current" />
          </span>
        </div>
        <span className="absolute bottom-[2cqw] left-[2.5cqw] text-[2.2cqw] text-white/70">0:12</span>
      </div>
      <div className="mt-[4cqw] flex gap-[1cqw]">
        {[18, 30, 14, 24, 14].map((w, i) => (
          <span
            key={i}
            className="h-[5cqw] rounded-[1cqw]"
            style={{ width: `${w}%`, background: i % 2 ? `${a}55` : `${a}aa` }}
          />
        ))}
      </div>
      <div className="mt-[1.2cqw] flex gap-[1cqw]">
        <span className="h-[3cqw] w-[40%] rounded-[1cqw] bg-white/10" />
        <span className="h-[3cqw] w-[56%] rounded-[1cqw] bg-white/[0.06]" />
      </div>
    </div>
  ),
  design: (a) => (
    <svg viewBox="0 0 320 200" className="h-full w-full">
      <g stroke="white" strokeOpacity=".12" fill="none">
        <circle cx="160" cy="100" r="70" />
        <circle cx="120" cy="100" r="40" />
        <circle cx="200" cy="100" r="40" />
        <line x1="40" y1="100" x2="280" y2="100" />
        <line x1="160" y1="10" x2="160" y2="190" />
      </g>
      <path d="M95 150 C 110 40, 210 40, 225 150" fill="none" stroke={a} strokeWidth="5" strokeLinecap="round" />
      <g fill="#0c1029" stroke="white" strokeWidth="1.5">
        <line x1="95" y1="150" x2="110" y2="62" stroke="white" strokeOpacity=".5" />
        <line x1="225" y1="150" x2="210" y2="62" stroke="white" strokeOpacity=".5" />
        <rect x="90" y="145" width="10" height="10" />
        <rect x="220" y="145" width="10" height="10" />
        <circle cx="110" cy="62" r="4.5" />
        <circle cx="210" cy="62" r="4.5" />
      </g>
      <g>
        {["#7C5CFF", a, "#7AA2FF", "#F3F2FB"].map((c, i) => (
          <circle key={i} cx="292" cy={28 + i * 22} r="8" fill={c} />
        ))}
      </g>
    </svg>
  ),
  marketing: (a) => (
    <div className="flex w-full items-center gap-[5cqw]">
      <div className="w-[42%] rounded-[2cqw] border border-white/10 bg-white/[0.04] p-[2cqw]">
        <div className="flex items-center gap-[1.5cqw]">
          <span className="size-[4.5cqw] rounded-full" style={{ background: a }} />
          <span className="h-[1.4cqw] w-[40%] rounded-full bg-white/25" />
        </div>
        <div
          className="mt-[2cqw] aspect-square rounded-[1.4cqw]"
          style={{ background: `linear-gradient(135deg, ${a}88, #1b2150)` }}
        />
        <div className="mt-[2cqw] flex gap-[2.4cqw] text-white/70">
          <Heart className="size-[3.6cqw]" />
          <MessageCircle className="size-[3.6cqw]" />
          <Send className="size-[3.6cqw]" />
        </div>
      </div>
      <div className="flex h-[44cqw] flex-1 items-end gap-[2cqw] pb-[2cqw]">
        {[28, 40, 36, 55, 68, 88].map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-t-[1cqw]"
            style={{ height: `${h}%`, background: i === 5 ? a : `${a}${i > 2 ? "77" : "40"}` }}
          />
        ))}
      </div>
    </div>
  ),
  web: (a) => (
    <div className="w-full overflow-hidden rounded-[2cqw] border border-white/10 bg-white/[0.03]">
      <div className="flex gap-[1cqw] border-b border-white/[0.07] px-[2.4cqw] py-[1.6cqw]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-[1.6cqw] rounded-full bg-white/15" />
        ))}
      </div>
      <div className="grid grid-cols-[1.2fr_1fr] gap-[3cqw] p-[3.5cqw]">
        <div>
          <span className="block h-[3.4cqw] w-[90%] rounded-[0.8cqw] bg-white/70" />
          <span className="mt-[1.4cqw] block h-[3.4cqw] w-[60%] rounded-[0.8cqw] bg-white/70" />
          <span className="mt-[3cqw] block h-[1.2cqw] w-[85%] rounded-full bg-white/15" />
          <span className="mt-[1.2cqw] block h-[1.2cqw] w-[70%] rounded-full bg-white/15" />
          <span className="mt-[3cqw] inline-block h-[4.4cqw] w-[30%] rounded-full" style={{ background: a }} />
        </div>
        <div className="rounded-[1.6cqw]" style={{ background: `linear-gradient(160deg, ${a}77, #141a40)` }} />
      </div>
      <div className="mx-[3.5cqw] mb-[3.5cqw] rounded-[1.2cqw] bg-black/30 px-[2.4cqw] py-[1.8cqw] font-mono text-[2.3cqw] text-white/60">
        <span style={{ color: a }}>export default</span> function Home() {"{ … }"}
      </div>
    </div>
  ),
  seo: (a) => (
    <div className="w-full max-w-[86%]">
      <div className="flex items-center gap-[2cqw] rounded-full border border-white/15 bg-white/[0.05] px-[3cqw] py-[2cqw]">
        <Search className="size-[3.6cqw] text-white/60" />
        <span className="text-[2.8cqw] text-white/80">best service near me</span>
      </div>
      <div className="mt-[3cqw] space-y-[1.6cqw]">
        <div className="rounded-[1.6cqw] border px-[2.6cqw] py-[2cqw]" style={{ borderColor: `${a}88`, background: `${a}18` }}>
          <span className="text-[2.3cqw]" style={{ color: a }}>
            yourbrand.com
          </span>
          <span className="mt-[1cqw] block h-[1.6cqw] w-[70%] rounded-full bg-white/70" />
          <span className="mt-[1cqw] block h-[1.1cqw] w-[90%] rounded-full bg-white/20" />
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="px-[2.6cqw] py-[1.4cqw] opacity-50">
            <span className="block h-[1.1cqw] w-[24%] rounded-full bg-white/25" />
            <span className="mt-[1cqw] block h-[1.4cqw] w-[60%] rounded-full bg-white/30" />
          </div>
        ))}
      </div>
    </div>
  ),
  app: (a) => (
    <div className="flex h-full items-center justify-center gap-[4cqw]">
      {[0, 1].map((p) => (
        <div
          key={p}
          className={`h-full max-h-[52cqw] rounded-[4cqw] border border-white/12 bg-[#0a0e24] p-[0.8cqw] ${p ? "translate-y-[4cqw]" : "-translate-y-[2cqw]"}`}
          style={{ aspectRatio: "9 / 18" }}
        >
          <div className="flex h-full flex-col rounded-[3.3cqw] bg-gradient-to-b from-[#171c40] to-[#0e122b] p-[2cqw]">
            {p === 0 ? (
              <>
                <span className="h-[1.4cqw] w-[50%] rounded-full bg-white/40" />
                <span className="mt-[2cqw] aspect-[4/3] rounded-[1.6cqw]" style={{ background: `${a}99` }} />
                <span className="mt-[2cqw] h-[1.2cqw] w-[80%] rounded-full bg-white/20" />
                <span className="mt-[1cqw] h-[1.2cqw] w-[60%] rounded-full bg-white/20" />
                <span className="mt-auto h-[4cqw] rounded-full" style={{ background: a }} />
              </>
            ) : (
              <>
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="mb-[1.6cqw] flex items-center gap-[1.4cqw]">
                    <span className="size-[4cqw] rounded-[1cqw]" style={{ background: `${a}${i ? "55" : "cc"}` }} />
                    <span className="h-[1.2cqw] flex-1 rounded-full bg-white/20" />
                  </span>
                ))}
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  ),
};
