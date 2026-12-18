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

// Square icon versions: clean "R" monogram on flat green (v3 — no illustration).
const monogramSvg = (size) =>
  Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#1F5A36"/>
  <text x="50%" y="72%" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${Math.round(size * 0.6)}" fill="#FBF6E9">R</text>
  <rect x="0" y="${size - Math.max(4, Math.round(size * 0.03))}" width="${size}" height="${Math.max(4, Math.round(size * 0.03))}" fill="#C9962B"/>
</svg>`);

const mono = (size) => sharp(monogramSvg(size)).png().toBuffer();

await sharp(await mono(512)).toFile(path.join(icons, "icon-512.png"));
await sharp(await mono(192)).toFile(path.join(icons, "icon-192.png"));
await sharp(await mono(180)).toFile(path.join(icons, "apple-touch-icon.png"));
await sharp(await mono(64)).resize(32, 32).toFile(path.join(OUT, "favicon-32.png"));
await sharp(await mono(64)).resize(32, 32).toFile(path.join(icons, "favicon-32.png"));
await sharp(await mono(48)).toFile(path.join(ROOT, "src", "app", "icon.png"));

// OG image 1200x630: wordmark on flat green + gold line (v3 — no illustration).
const ogSvg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#1F5A36"/>
  <rect x="0" y="0" width="1200" height="14" fill="#C9962B"/>
  <text x="84" y="310" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="132" letter-spacing="4" fill="#FFFFFF">ROTHYAWI</text>
  <rect x="88" y="352" width="132" height="8" fill="#C9962B"/>
  <text x="88" y="424" font-family="Arial, Helvetica, sans-serif" font-size="36" fill="#FBF6E9">Reach Out to the Helpless Youth and Women Initiative</text>
  <text x="88" y="486" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#C9962B">Empower. Support. Transform.</text>
</svg>`);
await sharp(ogSvg).png().toFile(path.join(OUT, "og-image.png"));

// Copy the Mission/Vision reference images (not embedded in the page, only kept for reference)
import { copyFile } from "node:fs/promises";
await copyFile(path.join(ROOT, "Mission.jpeg"), path.join(OUT, "mission-reference.jpeg"));
await copyFile(path.join(ROOT, "Vision.jpeg"), path.join(OUT, "vision-reference.jpeg"));
await copyFile(path.join(ROOT, "logo.jpeg"), path.join(OUT, "logo-original.jpeg"));
console.log("Assets ready.");
