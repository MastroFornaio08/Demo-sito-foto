/**
 * Comprime e ridimensiona le immagini dentro public/images, in-place.
 * Utile prima di pubblicare su hosting statico (Cloudflare Pages), dove
 * next/image non può ottimizzare lato server.
 *
 * Uso:  npm run optimize:images
 *
 * - JPG/JPEG: max 2000px di lato lungo, qualità 78, progressivo
 * - PNG: compressione massima (palette)
 * - WebP: qualità 80
 * I file più piccoli dell'originale non vengono toccati.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.join(process.cwd(), "public", "images");
const MAX_SIDE = 2000;
const JPEG_QUALITY = 78;
const WEBP_QUALITY = 80;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function formatBytes(bytes) {
  return `${Math.round(bytes / 1024)} KB`;
}

async function optimize(file) {
  const ext = path.extname(file).toLowerCase();
  const before = fs.statSync(file);
  const input = fs.readFileSync(file);

  let pipeline = sharp(input).rotate().resize({
    width: MAX_SIDE,
    height: MAX_SIDE,
    fit: "inside",
    withoutEnlargement: true,
  });

  if (ext === ".jpg" || ext === ".jpeg") {
    pipeline = pipeline.jpeg({
      quality: JPEG_QUALITY,
      mozjpeg: true,
      progressive: true,
    });
  } else if (ext === ".png") {
    pipeline = pipeline.png({ compressionLevel: 9, palette: true });
  } else if (ext === ".webp") {
    pipeline = pipeline.webp({ quality: WEBP_QUALITY });
  } else {
    return null;
  }

  const output = await pipeline.toBuffer();

  if (output.length < before.size) {
    fs.writeFileSync(file, output);
    return { file, before: before.size, after: output.length };
  }
  return { file, before: before.size, after: before.size };
}

const files = walk(ROOT);
let saved = 0;

for (const file of files) {
  const result = await optimize(file);
  if (!result) continue;
  saved += result.before - result.after;
  const rel = path.relative(ROOT, file);
  console.log(
    `${rel}: ${formatBytes(result.before)} -> ${formatBytes(result.after)}`,
  );
}

console.log(`\nFatto. Risparmio totale: ${formatBytes(saved)}`);
