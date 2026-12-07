import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { AstryxProvider } from "@/components/providers/AstryxProvider";
import { siteConfig } from "@/lib/site-config";
import { graph, organizationNode, websiteNode } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.seoTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  // Google ignores this tag, but Bing and some smaller engines still read it.
  keywords: [
    "freelancing agency",
    "freelancing",
    "freelance agency",
    "agency",
    "digital agency",
    "video editing",
    "video editing services",
    "website designing",
    "website design and development",
    "digital marketing",
    "social media marketing",
    "graphic design",
    "SEO services",
    "app development",
    "freelancing agency India",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "business",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.seoTitle,
    description: siteConfig.description,
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seoTitle,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Paste the code from Google Search Console / Bing Webmaster Tools into .env.local (see .env.example).
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

/** Site-wide entities: the agency and the website. Pages add their own nodes that reference these. */
const jsonLd = graph(organizationNode(), websiteNode());

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <AstryxProvider>
          <MotionProvider>{children}</MotionProvider>
        </AstryxProvider>
        <JsonLd data={jsonLd} />
      </body>
    </html>
  );
}
