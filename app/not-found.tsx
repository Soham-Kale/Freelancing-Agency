import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <LogoMark className="mx-auto size-14" />
        <h1 className="mt-8 font-display text-[36px] font-bold leading-[40px] tracking-[-0.8px] text-on-surface">Page not found</h1>
        <p className="mt-4 text-[18px] leading-7 text-text-muted">The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.</p>
        <Link href="/" className="mt-8 inline-flex min-h-[52px] items-center rounded-full bg-primary px-7 py-3.5 text-[16px] font-semibold leading-6 text-white shadow-cta hover:bg-primary-hover">
          Go to the homepage
        </Link>
      </div>
    </main>
  );
}
