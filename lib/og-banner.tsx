import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { services } from "@/lib/data/services";
import { siteConfig } from "@/lib/site-config";

export const bannerSize = { width: 1200, height: 630 };

/** Social share banner in the style of the brand banner: copy on the left, the 3D workspace on the right. */
export async function renderBanner() {
  const font = (pkg: string, file: string) => readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));
  const [desk, script, regular, bold, extra] = await Promise.all([
    readFile(join(process.cwd(), "public/images/hero/desk-og.jpg")),
    font("satisfy", "satisfy-latin-400-normal.woff"),
    font("poppins", "poppins-latin-400-normal.woff"),
    font("poppins", "poppins-latin-700-normal.woff"),
    font("poppins", "poppins-latin-800-normal.woff"),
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
          background: "radial-gradient(circle at 85% 0%, #3b1580 0%, #12081f 45%, #08050f 75%)",
          color: "#F8F6FF",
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
            background: "linear-gradient(90deg, #08050f 0%, rgba(8,5,15,0.55) 30%, rgba(8,5,15,0) 60%)",
          }}
        />
        {/* bottom wave */}
        <div
          style={{
            position: "absolute",
            left: -100,
            bottom: -190,
            width: 900,
            height: 300,
            borderRadius: 450,
            display: "flex",
            background: "linear-gradient(90deg, rgba(139,61,255,0.55), rgba(193,60,255,0.1))",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", padding: "46px 56px", width: 720, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="60" height="60" viewBox="0 0 48 48">
              <path d="M8 7h19v6H14v9h15.5v6H14v13H8z" fill="#FFFFFF" />
              <path d="M24 7h6l10 34h-6z" fill="#A970FF" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
              <div style={{ fontSize: 30, fontWeight: 700 }}>Freelancing</div>
              <div style={{ fontSize: 26, color: "#BDB4D6" }}>Agency</div>
            </div>
          </div>

          <div style={{ display: "flex", marginTop: 28, fontSize: 15, letterSpacing: 6, color: "#E9E4F7" }}>
            {siteConfig.pillars.map((p, i) => (
              <div key={p} style={{ display: "flex", alignItems: "center" }}>
                {i > 0 ? <div style={{ width: 7, height: 7, borderRadius: 7, background: "#8B3DFF", margin: "0 14px" }} /> : null}
                {p.toUpperCase()}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", marginTop: 18, fontSize: 54, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1 }}>
            <div style={{ display: "flex", height: 62 }}>Your One-Stop</div>
            <div style={{ display: "flex", height: 62 }}>
              <span style={{ color: "#A855F7", whiteSpace: "nowrap", flexShrink: 0 }}>Digital Growth</span>
              <span style={{ marginLeft: 16, whiteSpace: "nowrap", flexShrink: 0 }}>Partner</span>
            </div>
          </div>

          <div style={{ display: "flex", marginTop: 14, fontSize: 20, lineHeight: 1.45, color: "#E9E4F7", width: 600 }}>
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
                  border: "1px solid rgba(255,255,255,0.14)",
                  background: "rgba(255,255,255,0.05)",
                  borderBottom: `3px solid ${s.accent}`,
                  fontSize: 12,
                  textAlign: "center",
                  padding: "0 6px",
                }}
              >
                <div style={{ width: 16, height: 16, borderRadius: 16, background: s.accent, marginBottom: 7, boxShadow: `0 0 14px ${s.accent}` }} />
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
              fontWeight: 700,
              background: "linear-gradient(90deg, #7b2ff7, #9440ff 55%, #b05cff)",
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
            fontFamily: "Satisfy",
            fontSize: 46,
            lineHeight: 1.05,
            transform: "rotate(-6deg)",
            textShadow: "0 4px 18px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex" }}>{`${sloganA},`}</div>
          <div style={{ display: "flex", marginRight: -8 }}>{sloganB}</div>
          <div style={{ width: 220, height: 3, borderRadius: 3, marginTop: 6, background: "linear-gradient(90deg, #8b3dff, #c07bff)" }} />
        </div>

        <div style={{ position: "absolute", left: 56, bottom: 18, fontSize: 18, color: "#827A9C", display: "flex" }}>{siteConfig.domain}</div>
      </div>
    ),
    {
      ...bannerSize,
      fonts: [
        { name: "Poppins", data: regular, style: "normal", weight: 400 },
        { name: "Poppins", data: bold, style: "normal", weight: 700 },
        { name: "Poppins", data: extra, style: "normal", weight: 800 },
        { name: "Satisfy", data: script, style: "normal", weight: 400 },
      ],
    },
  );
}
