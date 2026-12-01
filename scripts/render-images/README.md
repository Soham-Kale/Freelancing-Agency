# 3D image generator

Renders every 3D illustration on the site (hero monogram, services, Why Us, About, Contact, Our Work)
with three.js in headless Chrome, then saves them as WebP in `public/images/`.

## Run

```bash
cd scripts/render-images
npm install          # first time only
npm run render       # all 16 images
npm run render -- hero web   # only some scenes
```

From the project root you can also run `npm run images:render`.

It uses your installed Google Chrome. To use another Chrome/Chromium build, set `CHROME_PATH`
to its executable. Half-size PNG previews go to `scripts/render-images/preview/` (ignored by git).

## Scenes

| Scene | Output |
|---|---|
| `desk` | `hero/desk.webp` (+ `hero/desk-og.jpg` for the share image) |
| `video`, `design`, `marketing`, `web`, `seo`, `app` | `services/*.webp` |
| `growth` | `why/growth.webp` |
| `studio` | `about/studio.webp` |
| `send` | `contact/send.webp` (transparent) |
| `cafe`, `fitness`, `property`, `reels`, `jewellery`, `dental` | `work/*.webp` |

## Editing

- `web/kit.js`: lighting, materials, colour palette and shared helpers.
- `web/scenes.js`: the hero monogram.
- `web/scenes-more.js`: every other scene. Each scene is one function; screen and card
  artwork is drawn with the 2D canvas helpers (`canvasTex`, `rr`, `txt`).
- `run.mjs`: the list of scenes, output sizes and WebP quality.

This folder is not part of the website build. It is excluded in `tsconfig.json`.
