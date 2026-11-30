import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <LogoMark className="mx-auto size-14" />
        <h1 className="mt-8 font-display text-5xl font-semibold">Page not found</h1>
        <p className="mt-4 text-muted">The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-violet px-6 py-3 text-sm font-medium text-white">
          Go to the homepage
        </Link>
      </div>
    </main>
  );
}
