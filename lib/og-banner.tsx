import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { services } from "@/lib/data/services";
import { siteConfig } from "@/lib/site-config";

export const bannerSize = { width: 1200, height: 630 };

/** Social share banner on the light design system: copy on the left, the 3D workspace on the right. */
export async function renderBanner() {
  const font = (pkg: string, file: string) => readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));
  const [desk, regular, semibold, bold] = await Promise.all([
    readFile(join(process.cwd(), "public/images/hero/desk-og.jpg")),
    font("poppins", "poppins-latin-400-normal.woff"),
    font("poppins", "poppins-latin-600-normal.woff"),
    font("poppins", "poppins-latin-700-normal.woff"),
  ]);
  const deskSrc = `data:image/jpeg;base64,${desk.toString("base64")}`;
  const [sloganA, sloganB] = siteConfig.slogan.split(", ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "radial-gradient(circle at 88% 0%, #eef2ff 0%, #ffffff 55%)",
          color: "#0F172A",
          fontFamily: "Poppins",
        }}
      >
        {/* workspace image, fading into the background on the left */}
        <img src={deskSrc} width={660} height={630} style={{ position: "absolute", right: 0, top: 0, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 660,
            height: 630,
            display: "flex",
            background: "linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.6) 30%, rgba(255,255,255,0) 60%)",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", padding: "46px 56px", width: 720, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="60" height="60" viewBox="0 0 48 48">
              <path d="M8 7h19v6H14v9h15.5v6H14v13H8z" fill="#0F172A" />
              <path d="M24 7h6l10 34h-6z" fill="#4F46E5" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
              <div style={{ fontSize: 30, fontWeight: 700 }}>Freelancing</div>
              <div style={{ fontSize: 26, color: "#475569" }}>Agency</div>
            </div>
          </div>

          <div style={{ display: "flex", marginTop: 28, gap: 8 }}>
            {siteConfig.pillars.map((p, i) => (
              <div
                key={p}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "6px 14px",
                  borderRadius: 999,
                  fontSize: 15,
                  fontWeight: 600,
                  border: i === 0 ? "1px solid #4F46E5" : "1px solid #E2E8F0",
                  background: i === 0 ? "#4F46E5" : "#FFFFFF",
                  color: i === 0 ? "#FFFFFF" : "#475569",
                }}
              >
                {p}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", marginTop: 18, fontSize: 54, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1 }}>
            <div style={{ display: "flex", height: 62 }}>Your One-Stop</div>
            <div style={{ display: "flex", height: 62 }}>
              <span style={{ color: "#4F46E5", whiteSpace: "nowrap", flexShrink: 0 }}>Digital Growth</span>
              <span style={{ marginLeft: 16, whiteSpace: "nowrap", flexShrink: 0 }}>Partner</span>
            </div>
          </div>

          <div style={{ display: "flex", marginTop: 14, fontSize: 20, lineHeight: 1.45, color: "#334155", width: 600 }}>
            From creative visuals to high-performing websites, we help you build, grow and stand out in the digital world.
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
            {services.map((s) => (
              <div
                key={s.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 98,
                  height: 74,
                  borderRadius: 14,
                  border: "1px solid #E2E8F0",
                  background: "#FFFFFF",
                  fontSize: 12,
                  fontWeight: 600,
                  textAlign: "center",
                  padding: "0 6px",
                }}
              >
                <div style={{ width: 16, height: 16, borderRadius: 16, background: s.accent, marginBottom: 7 }} />
                {s.short}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              marginTop: 24,
              padding: "14px 30px",
              borderRadius: 999,
              fontSize: 19,
              fontWeight: 600,
              color: "#FFFFFF",
              background: "#4F46E5",
              boxShadow: "0 10px 24px -8px rgba(79,70,229,0.55)",
            }}
          >
            Let&rsquo;s Create Something Amazing Together &rarr;
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 44,
            bottom: 34,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            fontSize: 28,
            fontWeight: 600,
            lineHeight: 1.2,
            padding: "16px 22px",
            borderRadius: 16,
            background: "#FFFFFF",
            border: "1px solid #F1F5F9",
            boxShadow: "0 16px 36px -16px rgba(15,23,42,0.18)",
          }}
        >
          <div style={{ display: "flex" }}>{`${sloganA},`}</div>
          <div style={{ display: "flex", color: "#4F46E5" }}>{sloganB}</div>
        </div>

        <div style={{ position: "absolute", left: 56, bottom: 18, fontSize: 18, color: "#475569", display: "flex" }}>{siteConfig.domain}</div>
      </div>
    ),
    {
      ...bannerSize,
      fonts: [
        { name: "Poppins", data: regular, style: "normal", weight: 400 },
        { name: "Poppins", data: semibold, style: "normal", weight: 600 },
        { name: "Poppins", data: bold, style: "normal", weight: 700 },
      ],
    },
  );
}
