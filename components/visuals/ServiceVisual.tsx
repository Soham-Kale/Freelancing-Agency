import Image from "next/image";
import type { Service } from "@/lib/data/services";

/** The 3D illustration for a service, in a soft white card. */
export function ServiceVisual({ service }: { service: Service }) {
  return (
    <div className="card relative aspect-[16/10] w-full overflow-hidden bg-night">
      <Image
        src={service.image}
        alt={`3D illustration representing ${service.title}`}
        fill
        sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}
