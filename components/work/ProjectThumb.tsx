import type { Project } from "@/lib/data/projects";

/** Code-drawn mockup previews for sample projects. Swap for real images when available. */
export function ProjectThumb({ project }: { project: Project }) {
  const h = project.hue;
  return (
    <div
      aria-hidden
      className="relative aspect-[4/3] w-full overflow-hidden [container-type:inline-size]"
      style={{ background: `radial-gradient(120% 90% at 80% 0%, ${h}40, transparent 60%), #0d1130` }}
    >
      <div className="absolute inset-0 flex items-center justify-center p-[9cqw]">{render(project.thumb, h)}</div>
    </div>
  );
}

function render(kind: Project["thumb"], h: string) {
  switch (kind) {
    case "site":
    case "shop":
      return (
        <div className="w-full overflow-hidden rounded-[2.4cqw] border border-white/10 bg-[#0b0f26] shadow-2xl transition-transform duration-700 group-hover:-translate-y-[1.5cqw]">
          <div className="flex gap-[1cqw] border-b border-white/[0.07] px-[2.5cqw] py-[1.8cqw]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-[1.6cqw] rounded-full bg-white/15" />
            ))}
          </div>
          {kind === "site" ? (
            <div className="p-[3.5cqw]">
              <div className="h-[22cqw] rounded-[1.6cqw]" style={{ background: `linear-gradient(135deg, ${h}aa, #1a1f4a)` }} />
              <span className="mt-[3cqw] block h-[2.4cqw] w-[60%] rounded-full bg-white/60" />
              <span className="mt-[1.5cqw] block h-[1.4cqw] w-[80%] rounded-full bg-white/15" />
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-[2cqw] p-[3.5cqw]">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i}>
                  <span className="block aspect-square rounded-[1.4cqw]" style={{ background: `${h}${i % 2 ? "55" : "99"}` }} />
                  <span className="mt-[1.2cqw] block h-[1.2cqw] w-[70%] rounded-full bg-white/20" />
                </div>
              ))}
            </div>
          )}
        </div>
      );
    case "identity":
    case "brand":
      return (
        <div className="grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-[3cqw] transition-transform duration-700 group-hover:scale-[1.03]">
          <div className="grid aspect-square place-items-center rounded-[2.4cqw]" style={{ background: h }}>
            <span className="font-display text-[13cqw] font-bold leading-none text-[#0b0f26]">
              {kind === "identity" ? "Fs" : "Dc"}
            </span>
          </div>
          <div className="grid gap-[2cqw]">
            <div className="rounded-[2cqw] border border-white/10 bg-white/[0.04] p-[2.4cqw]">
              <span className="font-display text-[6cqw] font-semibold leading-none text-white">Aa</span>
            </div>
            <div className="flex gap-[1.4cqw]">
              {[h, "#F3F2FB", "#1b2150"].map((c) => (
                <span key={c} className="aspect-square min-w-0 flex-1 rounded-full ring-1 ring-white/10" style={{ background: c }} />
              ))}
            </div>
          </div>
        </div>
      );
    case "campaign":
      return (
        <div className="flex w-full items-end gap-[3cqw] transition-transform duration-700 group-hover:-translate-y-[1.5cqw]">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex-1 rounded-[2cqw] border border-white/10 bg-[#0b0f26] p-[1.6cqw]"
              style={{ transform: i === 1 ? "translateY(-4cqw)" : undefined }}
            >
              <span
                className="block aspect-[4/5] rounded-[1.4cqw]"
                style={{ background: `linear-gradient(${150 + i * 30}deg, ${h}${i === 1 ? "cc" : "77"}, #161b44)` }}
              />
              <span className="mt-[1.6cqw] block h-[1.2cqw] w-[70%] rounded-full bg-white/25" />
            </div>
          ))}
        </div>
      );
    case "reel":
      return (
        <div className="flex h-full items-center gap-[3cqw]">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="relative h-[70%] overflow-hidden rounded-[2.4cqw] border border-white/10 transition-transform duration-700 group-hover:scale-[1.04]"
              style={{
                aspectRatio: "9 / 16",
                background: `linear-gradient(${180 + i * 40}deg, ${h}${i === 1 ? "cc" : "66"}, #12163a)`,
                transform: i === 1 ? "scale(1.12)" : undefined,
              }}
            >
              <span className="absolute bottom-[2cqw] left-[2cqw] h-[1cqw] w-[50%] rounded-full bg-white/60" />
            </div>
          ))}
        </div>
      );
  }
}
