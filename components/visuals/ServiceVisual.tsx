import Image from "next/image";
import type { Service } from "@/lib/data/services";

/** The 3D illustration for a service, framed with a faint accent glow. */
export function ServiceVisual({ service }: { service: Service }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-[#0a0d26]">
      <Image
        src={service.image}
        alt={`3D illustration representing ${service.title}`}
        fill
        sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
        className="object-cover"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{ boxShadow: `inset 0 0 0 1px ${service.accent}1f, inset 0 -60px 80px -60px ${service.accent}33` }}
      />
    </div>
  );
}
