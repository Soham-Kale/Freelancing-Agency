import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFFFFF" }}>
        <svg width="120" height="120" viewBox="0 0 48 48">
          <path d="M8 7h19v6H14v9h15.5v6H14v13H8z" fill="#0F172A" />
          <path d="M24 7h6l10 34h-6z" fill="#4F46E5" />
        </svg>
      </div>
    ),
    size,
  );
}
