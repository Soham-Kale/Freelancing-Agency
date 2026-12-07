import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Visible breadcrumb trail. The last item is the current page. */
export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[14px] font-semibold leading-5 text-secondary">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-1.5">
            {i > 0 ? <ChevronRight aria-hidden className="size-4 text-dim" /> : null}
            {it.href ? (
              <Link href={it.href} className="transition-colors hover:text-primary">
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className="line-clamp-1 text-primary">
                {it.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
