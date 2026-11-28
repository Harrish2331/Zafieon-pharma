/**
 * Dev-only: rasterise the supplied horizontal lockup for structured data.
 *
 *   node tools/brandlogo.mjs
 *
 * Google's Organization `logo` wants a crawlable raster it can show in a
 * Knowledge Panel; SVG is not reliably accepted there. This produces one from
 * the official artwork in `public/brand/` — same file, rasterised, nothing
 * redrawn, recoloured or re-proportioned.
 *
 * White background rather than transparent: a transparent logo composited on
 * to a dark panel loses the navy wordmark entirely, and the brand guidelines
 * put the colour lockup on white.
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "public/brand/logo-horizontal.svg");
const OUT = path.join(ROOT, "public/brand/logo-zafieon-pharma.png");

const WIDTH = 1200;
/** The lockup's intrinsic ratio, from its viewBox — see components/Logo.tsx. */
const RATIO = 5267 / 1127;
const HEIGHT = Math.round(WIDTH / RATIO);

const svg = await readFile(SRC);

/* The SVG is rendered at the density that lands on the target width, rather
   than at a fixed high density and scaled down: the lockup's viewBox is in
   thousands of units, so a blanket 600 dpi rasterises past sharp's pixel
   limit before anything is resized. */
const intrinsic = await sharp(svg).metadata();
const density = Math.min(2400, Math.max(72, (72 * WIDTH) / intrinsic.width));

const art = await sharp(svg, { density })
  .resize({ width: WIDTH, height: HEIGHT, fit: "contain", background: "#ffffff" })
  .png()
  .toBuffer();

await writeFile(OUT, art);

const meta = await sharp(art).metadata();
console.log(
  `${path.relative(ROOT, OUT)} — ${meta.width}x${meta.height}, ${(art.length / 1024).toFixed(1)} KB`,
);
if (meta.width !== WIDTH || meta.height !== HEIGHT) {
  console.error(`Expected ${WIDTH}x${HEIGHT}`);
  process.exit(1);
}
