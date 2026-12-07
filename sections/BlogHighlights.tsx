import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PostCard } from "@/components/blog/PostCard";
import { getPosts, isLive } from "@/lib/blog/posts";
import { toSummary } from "@/lib/blog/summary";
import { homeCopy } from "@/lib/data/copy";

/** The three latest articles. Hidden when the blog has no posts. */
export function BlogHighlights() {
  const posts = getPosts()
    .filter((p) => isLive(p))
    .slice(0, 3)
    .map(toSummary);
  if (!posts.length) return null;
  const { title, intro, cta } = homeCopy.blog;

  return (
    <section aria-labelledby="blog-highlights-title" className="section-y relative">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="blog-highlights-title" title={[title[0], <span key="h" className="text-gradient">{title[1]}</span>]} intro={intro} />
          <Link
            href="/blog"
            className="group inline-flex shrink-0 items-center gap-1.5 text-[16px] font-semibold leading-6 text-secondary transition-colors hover:text-primary"
          >
            {cta}
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
