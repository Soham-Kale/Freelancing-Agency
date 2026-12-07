import Image from "next/image";
import { cn } from "@/lib/utils";

/** Article cover: the image on a softly tinted panel in the category's accent. */
export function PostCover({
  image,
  alt,
  accent,
  sizes,
  priority = false,
  className,
}: {
  image: string;
  alt: string;
  accent: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn("relative overflow-hidden bg-night", className)}
      style={{ backgroundImage: `radial-gradient(circle at 75% 20%, ${accent}26, transparent 60%), radial-gradient(circle at 10% 100%, ${accent}14, transparent 55%)` }}
    >
      <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-contain p-[8%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}
