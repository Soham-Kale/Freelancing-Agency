import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Post } from "@/lib/blog/types";
import { getCategory } from "@/lib/blog/categories";
import { readingTime } from "@/lib/blog/posts";
import { siteConfig } from "@/lib/site-config";

export const articleBannerSize = { width: 1200, height: 630 };

/** Share image for an article: title, topic and reading time on the light brand canvas. */
export async function renderArticleBanner(post: Post) {
  const font = (file: string) => readFile(join(process.cwd(), "node_modules/@fontsource/poppins/files", file));
  const category = getCategory(post.category);
  const [regular, semibold, bold] = await Promise.all([
    font("poppins-latin-400-normal.woff"),
    font("poppins-latin-600-normal.woff"),
    font("poppins-latin-700-normal.woff"),
  ]);
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const titleSize = post.title.length > 70 ? 50 : post.title.length > 48 ? 58 : 66;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: `radial-gradient(circle at 92% 0%, ${category.accent}33 0%, #ffffff 52%)`,
          color: "#0F172A",
          fontFamily: "Poppins",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <img src={logoSrc} width={165} height={64} />
          <div style={{ display: "flex", fontSize: 22, fontWeight: 600, color: "#475569" }}>{siteConfig.domain}/blog</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex" }}>
            <div
              style={{
                display: "flex",
                padding: "8px 18px",
                borderRadius: 999,
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: category.accent,
                background: `${category.accent}1A`,
              }}
            >
              {category.name}
            </div>
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: titleSize, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1.5, maxWidth: 1040 }}>
            {post.title}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 22, color: "#475569" }}>
          <div style={{ display: "flex" }}>{`${readingTime(post)} min read · ${siteConfig.name}`}</div>
          <div
            style={{
              display: "flex",
              padding: "14px 28px",
              borderRadius: 999,
              fontWeight: 600,
              color: "#FFFFFF",
              background: "#4F46E5",
            }}
          >
            Read the guide &rarr;
          </div>
        </div>
      </div>
    ),
    {
      ...articleBannerSize,
      fonts: [
        { name: "Poppins", data: regular, weight: 400, style: "normal" },
        { name: "Poppins", data: semibold, weight: 600, style: "normal" },
        { name: "Poppins", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
