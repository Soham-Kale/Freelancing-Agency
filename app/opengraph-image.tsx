import { siteConfig } from "@/lib/site-config";
import { bannerSize, renderBanner } from "@/lib/og-banner";

export const alt = `${siteConfig.name}: ${siteConfig.headline}`;
export const size = bannerSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderBanner();
}
