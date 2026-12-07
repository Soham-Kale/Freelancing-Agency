import Link from "next/link";
import type { ReactNode } from "react";
import { getPost } from "@/lib/blog/posts";

const token = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*/g;

const linkClass = "font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary";

/** Renders text with [anchor](href) links and **bold** marks. Internal links use next/link; external ones open in a new tab. */
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(token)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    if (m[3]) {
      out.push(
        <strong key={i} className="font-semibold text-on-surface">
          {m[3]}
        </strong>,
      );
    } else {
      const [, label, href] = m;
      // A link to an article that isn't live yet (scheduled or draft) stays plain text until that article is published
      const blogSlug = href.match(/^\/blog\/([a-z0-9-]+)\/?(?:#.*)?$/)?.[1];
      if (blogSlug && blogSlug !== "category" && !getPost(blogSlug)) {
        out.push(label);
        last = i + m[0].length;
        continue;
      }
      out.push(
        href.startsWith("/") || href.startsWith("#") ? (
          <Link key={i} href={href} className={linkClass}>
            {label}
          </Link>
        ) : (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ),
      );
    }
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
