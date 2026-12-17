// Builds the public assets from the supplied source images.
// Run: node scripts/prepare-assets.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "public", "assets");
const icons = path.join(ROOT, "public", "icons");
await mkdir(OUT, { recursive: true });
await mkdir(icons, { recursive: true });

const src = path.join(ROOT, "logo.jpeg");
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height } = info;

// Flood-fill near-white pixels connected to the image border, so white
// details inside the emblem (lettering, rays) are kept.
const isWhite = (i) => {
  const r = data[i], g = data[i + 1], b = data[i + 2];
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  return min > 225 && max - min < 28;
};
const visited = new Uint8Array(width * height);
const stack = [];
const push = (x, y) => {
  if (x < 0 || y < 0 || x >= width || y >= height) return;
  const p = y * width + x;
  if (visited[p]) return;
  if (!isWhite(p * 4)) return;
  visited[p] = 1;
  stack.push(p);
};
for (let x = 0; x < width; x++) { push(x, 0); push(x, height - 1); }
for (let y = 0; y < height; y++) { push(0, y); push(width - 1, y); }
while (stack.length) {
  const p = stack.pop();
  const x = p % width, y = (p - x) / width;
  data[p * 4 + 3] = 0;
  // Also clear soft near-white halo (one pass of low alpha)
  push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1);
}
// Soften the edge: pixels adjacent to a transparent pixel that are still very
// light become partially transparent to avoid a white fringe.
const out = Buffer.from(data);
for (let y = 1; y < height - 1; y++) {
  for (let x = 1; x < width - 1; x++) {
    const p = y * width + x;
    if (out[p * 4 + 3] === 0) continue;
    const nearTransparent =
      out[((y) * width + x + 1) * 4 + 3] === 0 ||
      out[((y) * width + x - 1) * 4 + 3] === 0 ||
      out[((y + 1) * width + x) * 4 + 3] === 0 ||
      out[((y - 1) * width + x) * 4 + 3] === 0;
    if (nearTransparent) {
      const r = out[p * 4], g = out[p * 4 + 1], b = out[p * 4 + 2];
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      if (min > 200 && max - min < 40) {
        out[p * 4 + 3] = Math.max(0, 255 - (min - 200) * 5);
      }
    }
  }
}

const cut = sharp(out, { raw: { width, height, channels: 4 } });
// Remove stray edge artefact (a mark on the right edge) by trimming the
// right-most columns that are disconnected from the main emblem: crop the
// right 6% then trim transparent borders.
const croppedW = Math.round(width * 0.955);
const trimmedBuffer = await sharp(out, { raw: { width, height, channels: 4 } })
  .extract({ left: 0, top: 0, width: croppedW, height })
  .png()
  .toBuffer();
const logo = sharp(trimmedBuffer).trim({ threshold: 1 });

const meta = await sharp(trimmedBuffer).trim({ threshold: 1 }).metadata();
const lw = meta.width, lh = meta.height;
console.log("logo trimmed size", lw, lh);

// Full logo (transparent PNG + WebP)
await sharp(trimmedBuffer)
  .trim({ threshold: 1 })
  .resize({ width: 900, withoutEnlargement: false })
  .png()
  .toFile(path.join(OUT, "logo.png"));
await sharp(trimmedBuffer)
  .trim({ threshold: 1 })
  .resize({ width: 900 })
  .webp({ quality: 90 })
  .toFile(path.join(OUT, "logo.webp"));

// Square icon versions (pad to square, transparent)
const sq = Math.max(lw, lh);
const squareLogo = (size) =>
  sharp(trimmedBuffer)
    .trim({ threshold: 1 })
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

await sharp(await squareLogo(512)).toFile(path.join(icons, "icon-512.png"));
await sharp(await squareLogo(192)).toFile(path.join(icons, "icon-192.png"));
await sharp(await squareLogo(180)).toFile(path.join(icons, "apple-touch-icon.png"));
await sharp(await squareLogo(64)).toFile(path.join(OUT, "favicon-32.png"));
await sharp(await squareLogo(64)).resize(32, 32).toFile(path.join(icons, "favicon-32.png"));
// favicon.ico: use a 48px PNG inside .ico container is not trivial; sharp can
// write ICO on some builds. Write PNG favicons and reference them in metadata.
await sharp(await squareLogo(48)).toFormat("png").toFile(path.join(ROOT, "src", "app", "icon.png"));

// OG image 1200x630: logo centred on a forest-to-deep-green gradient
const { createCanvas } = await import("node:canvas").catch(() => ({}));

const logoForOg = await sharp(trimmedBuffer).trim({ threshold: 1 }).resize({ height: 470 }).png().toBuffer();
const svgBg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1E5E2E"/>
      <stop offset="1" stop-color="#1F3A14"/>
    </linearGradient>
    <radialGradient id="sun" cx="50%" cy="46%" r="55%">
      <stop offset="0" stop-color="#E8B923" stop-opacity="0.30"/>
      <stop offset="1" stop-color="#E8B923" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="630" fill="url(#sun)"/>
  <circle cx="600" cy="290" r="238" fill="none" stroke="#E8B923" stroke-width="3" stroke-opacity="0.55"/>
</svg>`);
await sharp(svgBg)
  .composite([{ input: logoForOg, gravity: "centre" }])
  .png()
  .toFile(path.join(OUT, "og-image.png"));

// Copy the Mission/Vision reference images (not embedded in the page, only kept for reference)
import { copyFile } from "node:fs/promises";
await copyFile(path.join(ROOT, "Mission.jpeg"), path.join(OUT, "mission-reference.jpeg"));
await copyFile(path.join(ROOT, "Vision.jpeg"), path.join(OUT, "vision-reference.jpeg"));
await copyFile(path.join(ROOT, "logo.jpeg"), path.join(OUT, "logo-original.jpeg"));
console.log("Assets ready.");
