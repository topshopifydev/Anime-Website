// Rasterises the OG image and PWA icons from SVG sources.
// Run: node scripts/gen-assets.mjs
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = join(root, "public");

const og = await readFile(join(root, "scripts", "og.svg"));
await sharp(og).png({ quality: 90 }).toFile(join(pub, "og.png"));
console.log("✓ public/og.png (1200×630)");

const favicon = await readFile(join(pub, "favicon.svg"));
for (const size of [192, 512]) {
  await sharp(favicon).resize(size, size).png().toFile(join(pub, `icon-${size}.png`));
  console.log(`✓ public/icon-${size}.png`);
}
