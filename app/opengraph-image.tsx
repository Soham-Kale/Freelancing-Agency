import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = siteConfig.seoTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(circle at 80% 0%, #3a2a9a 0%, #060816 55%)",
          color: "#F3F2FB",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="84" height="84" viewBox="0 0 48 48">
            <path d="M8 7h19v6H14v9h15.5v6H14v13H8z" fill="#FFFFFF" />
            <path d="M24 7h6l10 34h-6z" fill="#9C88FF" />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 600 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2 }}>
          <div>We Build Brands.</div>
          <div>We Create Digital Experiences.</div>
          <div style={{ color: "#B9ABFF" }}>We Drive Growth.</div>
        </div>
        <div style={{ fontSize: 28, color: "#9B9DB9" }}>{siteConfig.domain}</div>
      </div>
    ),
    size,
  );
}
