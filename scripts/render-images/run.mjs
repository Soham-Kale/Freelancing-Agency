// Renders each 3D scene in headless Chrome and writes WebP files into the site's public/images folder.
// Usage (from this folder):  npm install  then  npm run render  [-- scene names, e.g. hero web]
import { chromium } from "playwright-core";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(here, "../../public/images");
const PREVIEW = path.join(here, "preview");
const SS = 1.5; // supersampling factor

const jobs = [
  { scene: "desk", out: "hero/desk", w: 1400, h: 1400, jpg: { file: "hero/desk-og.jpg", w: 1000 } },
  { scene: "video", out: "services/video-editing", w: 1600, h: 1000 },
  { scene: "design", out: "services/graphic-design", w: 1600, h: 1000 },
  { scene: "marketing", out: "services/digital-marketing", w: 1600, h: 1000 },
  { scene: "web", out: "services/web-development", w: 1600, h: 1000 },
  { scene: "seo", out: "services/seo", w: 1600, h: 1000 },
  { scene: "app", out: "services/app-development", w: 1600, h: 1000 },
  { scene: "growth", out: "why/growth", w: 1200, h: 1000 },
  { scene: "studio", out: "about/studio", w: 1500, h: 1200 },
  { scene: "send", out: "contact/send", w: 1200, h: 900, transparent: true },
  { scene: "cafe", out: "work/cafe-website", w: 1200, h: 900 },
  { scene: "fitness", out: "work/fitness-identity", w: 1200, h: 900 },
  { scene: "property", out: "work/property-campaign", w: 1200, h: 900 },
  { scene: "reels", out: "work/fashion-reels", w: 1200, h: 900 },
  { scene: "jewellery", out: "work/jewellery-store", w: 1200, h: 900 },
  { scene: "dental", out: "work/dental-clinic", w: 1200, h: 900 },
];

const only = process.argv.slice(2);
const todo = only.length ? jobs.filter((j) => only.includes(j.scene)) : jobs;

const types = { ".js": "text/javascript", ".json": "application/json", ".html": "text/html" };
// Uses installed Google Chrome by default. Set CHROME_PATH to use another Chrome/Chromium build.
const browser = await chromium.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }),
  headless: true,
  args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--enable-webgl"],
});
fs.mkdirSync(PREVIEW, { recursive: true });

for (const j of todo) {
  const t0 = Date.now();
  const W = Math.round(j.w * SS);
  const H = Math.round(j.h * SS);
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  page.on("console", (m) => m.type() === "error" && console.log(`  [${j.scene}] ${m.text()}`));
  await page.route("http://r.local/**", (route) => {
    const p = decodeURIComponent(new URL(route.request().url()).pathname);
    const file = path.join(here, p);
    if (!fs.existsSync(file)) return route.fulfill({ status: 404, body: "nf" });
    route.fulfill({ status: 200, body: fs.readFileSync(file), contentType: types[path.extname(file)] ?? "application/octet-stream" });
  });
  await page.goto(`http://r.local/web/index.html?scene=${j.scene}&w=${W}&h=${H}&t=${j.transparent ? 1 : 0}`);
  await page.waitForFunction(() => window.__png || window.__err, null, { timeout: 240000 });
  const err = await page.evaluate(() => window.__err);
  if (err) {
    console.log(`FAIL ${j.scene}: ${err}`);
    await page.close();
    continue;
  }
  const data = await page.evaluate(() => window.__png);
  const buf = Buffer.from(data.split(",")[1], "base64");
  const outFile = path.join(SITE, `${j.out}.webp`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const resized = sharp(buf).resize(j.w, j.h, { kernel: "lanczos3" });
  await resized.clone().webp({ quality: 84, alphaQuality: 90, effort: 6, smartSubsample: true }).toFile(outFile);
  await resized.clone().resize(Math.round(j.w / 2)).png().toFile(path.join(PREVIEW, `${j.scene}.png`));
  // optional JPEG copy (the social share image can't embed WebP)
  if (j.jpg) await sharp(buf).resize(j.jpg.w).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(SITE, j.jpg.file));
  const kb = (fs.statSync(outFile).size / 1024).toFixed(0);
  console.log(`ok ${j.scene} -> ${j.out}.webp (${kb} KB, ${((Date.now() - t0) / 1000).toFixed(1)}s)`);
  await page.close();
}
await browser.close();
