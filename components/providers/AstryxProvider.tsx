"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { themes, defaultThemeSlug, themeModes } from "@/src/astryx-themes";

/** Applies the site's Astryx theme and routes Astryx links through Next.js Link. */
export function AstryxProvider({ children }: { children: ReactNode }) {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? "light"}>
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}
