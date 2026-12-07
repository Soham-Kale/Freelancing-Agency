import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { PostSummary } from "@/lib/blog/summary";
import { PostCover } from "@/components/blog/PostCover";
import { cn } from "@/lib/utils";

export function CategoryPill({ name, accent, className }: { name: string; accent: string; className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold uppercase leading-4 tracking-[0.06em]", className)}
      style={{ color: accent, background: `${accent}14` }}
    >
      {name}
    </span>
  );
}

function PreviewBadge() {
  return (
    <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-amber-800">
      Scheduled · dev only
    </span>
  );
}

/** Blog card. `featured` is the wide hero card on /blog. */
export function PostCard({ post, featured = false, headingLevel = "h3" }: { post: PostSummary; featured?: boolean; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className={cn("card group relative flex h-full flex-col overflow-hidden transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-card-hover", featured && "lg:flex-row")}>
      <PostCover
        image={post.image}
        alt={post.alt}
        accent={post.accent}
        sizes={featured ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
        priority={featured}
        className={cn("aspect-[16/10] w-full shrink-0", featured && "lg:aspect-auto lg:min-h-[24rem] lg:w-[54%]")}
      />
      <div className={cn("flex flex-1 flex-col p-6", featured && "lg:justify-center lg:p-10")}>
        <div className="flex flex-wrap items-center gap-2">
          <CategoryPill name={post.categoryName} accent={post.accent} />
          {post.preview ? <PreviewBadge /> : null}
        </div>
        <Heading
          className={cn(
            "mt-4 font-display font-semibold text-on-surface transition-colors group-hover:text-primary",
            featured ? "text-[26px] leading-[34px] sm:text-[32px] sm:leading-[40px] lg:tracking-[-0.5px]" : "text-[20px] leading-7",
          )}
        >
          {/* The link covers the whole card */}
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {post.title}
          </Link>
        </Heading>
        <p className={cn("mt-3 text-text-muted", featured ? "text-[17px] leading-[28px]" : "line-clamp-3 text-[15px] leading-[24px]")}>{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-[13px] font-medium leading-5 text-dim">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <time dateTime={post.date}>{post.dateLabel}</time>
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock aria-hidden className="size-3.5" />
              {post.minutes} min read
            </span>
          </span>
          <ArrowUpRight aria-hidden className="size-5 shrink-0 text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </div>
    </article>
  );
}
