"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { ServiceId } from "@/lib/data/services";
import { showService } from "@/lib/events";

/** Links to the Services section and opens the named service there. */
export function ServiceLink({ id, className, children }: { id: ServiceId; className?: string; children: ReactNode }) {
  return (
    <Link href="#services" onClick={() => showService(id)} className={className}>
      {children}
    </Link>
  );
}
