"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { CategoryId } from "@/lib/blog/types";
import type { PostSummary } from "@/lib/blog/summary";
import { PostCard } from "@/components/blog/PostCard";
import { cn } from "@/lib/utils";

type Filter = CategoryId | "all";

const normalise = (s: string) => s.toLowerCase().normalize("NFKD");

/** Category filters and instant search over the article list. The filter is mirrored in ?category= so it can be shared. */
export function BlogExplorer({ posts, categories }: { posts: PostSummary[]; categories: { id: CategoryId; name: string }[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  // Read a shared ?category= or ?q= on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const c = params.get("category");
    if (c && categories.some((x) => x.id === c)) setFilter(c as CategoryId);
    const q = params.get("q");
    if (q) setQuery(q);
  }, [categories]);

  const choose = (next: Filter) => {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", next);
    window.history.replaceState(null, "", url);
  };

  const results = useMemo(() => {
    const terms = normalise(query).split(/\s+/).filter(Boolean);
    return posts.filter((p) => {
      if (filter !== "all" && p.category !== filter) return false;
      if (!terms.length) return true;
      const hay = normalise([p.title, p.excerpt, p.categoryName, ...p.tags].join(" "));
      return terms.every((t) => hay.includes(t));
    });
  }, [posts, filter, query]);

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter articles by topic" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible">
          {[{ id: "all" as const, name: "All articles" }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => choose(c.id)}
              className={cn("chip shrink-0 cursor-pointer transition-colors hover:border-primary/40 hover:text-primary", filter === c.id && "chip-active hover:text-white")}
            >
              {c.name}
            </button>
          ))}
        </div>

        <label className="relative block w-full lg:max-w-xs">
          <span className="sr-only">Search articles</span>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-dim" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles"
            className="field rounded-full py-3 pl-12 pr-11"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-dim hover:bg-night hover:text-on-surface"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </label>
      </div>

      <p aria-live="polite" className="mt-6 text-[14px] font-medium leading-5 text-dim">
        {results.length === posts.length ? `${posts.length} articles` : `${results.length} of ${posts.length} articles`}
      </p>

      {results.length ? (
        <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="card mt-5 px-6 py-14 text-center">
          <p className="font-display text-[20px] font-semibold leading-7 text-on-surface">No articles match that search yet.</p>
          <p className="mx-auto mt-2 max-w-md text-[15px] leading-6 text-text-muted">
            Try a broader word such as &ldquo;cost&rdquo; or &ldquo;SEO&rdquo;, or ask us directly. We&rsquo;re happy to answer.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              choose("all");
            }}
            className="mt-6 text-[15px] font-semibold text-primary underline-offset-4 hover:underline"
          >
            Show all articles
          </button>
        </div>
      )}
    </div>
  );
}
