/**
 * Dev-only: pack shots for the social cards.
 *
 *   node tools/ogpacks.mjs
 *
 * The catalogue's pack shots are WebP, and the social-card renderer behind
 * `next/og` cannot decode WebP — it fails the whole prerender with "u2 is not
 * iterable", which is as unhelpful as it sounds. These are the same pictures
 * as JPEG, on the white plate the catalogue uses, sized for the card.
 *
 * They live under `src/` rather than `public/` on purpose: nothing links to
 * them, they are an input to the build, and putting them in `public/` would
 * publish a second copy of every pack shot at a guessable URL.
 *
 * Prescription products are skipped — their pages are noindex and they get no
 * social card, because a shareable Schedule H pack shot is an advertisement.
 */
import { mkdir, readFile, writeFile, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "src/assets/og");

/* Read straight out of the data file rather than importing it: this script is
   plain Node and the data module is TypeScript with path aliases. */
const src = await readFile(path.join(ROOT, "src/data/products.ts"), "utf8");
const records = [
  ...src.matchAll(
    /slug:\s*"([a-z0-9-]+)"[\s\S]*?productClass:\s*"(prescription|nutraceutical)"[\s\S]*?image:\s*"(\/products\/[^"]+)"/g,
  ),
].map(([, slug, cls, image]) => ({ slug, cls, image }));

if (records.length < 10) {
  console.error(`Only parsed ${records.length} products — check the pattern.`);
  process.exit(1);
}

await mkdir(OUT, { recursive: true });
const wanted = new Set();

for (const r of records) {
  if (r.cls === "prescription") continue;
  const file = path.join(ROOT, "public", r.image.replace(/^\//, ""));
  const out = path.join(OUT, `${r.slug}.jpg`);
  wanted.add(`${r.slug}.jpg`);

  const buf = await sharp(await readFile(file))
    .resize({ width: 756, height: 1076, fit: "contain", background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 84, chromaSubsampling: "4:4:4" })
    .toBuffer();

  await writeFile(out, buf);
  console.log(`  ${r.slug}.jpg  ${(buf.length / 1024).toFixed(0)} KB`);
}

/* A product that becomes prescription-only, or leaves the catalogue, should
   not leave its card behind. */
for (const f of await readdir(OUT)) {
  if (f.endsWith(".jpg") && !wanted.has(f)) {
    await rm(path.join(OUT, f));
    console.log(`  removed ${f}`);
  }
}

console.log(`${wanted.size} pack shots written to src/assets/og`);
