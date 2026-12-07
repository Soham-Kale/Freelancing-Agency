import Image from "next/image";
import { cn } from "@/lib/utils";

export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <Image
      src="/logo.png"
      alt={title ?? "Freelancing Agency"}
      width={48}
      height={48}
      className={cn("shrink-0", className)}
      priority
    />
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image src="/logo.png" alt="Freelancing Agency" width={280} height={108} className="h-10 w-auto sm:h-11" priority />
    </span>
  );
}
