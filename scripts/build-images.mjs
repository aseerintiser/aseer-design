/**
 * Makes every size of every image in public/ and writes them to
 * public/optimized/ (not committed). Runs before `next build`.
 *
 *   public/peri/idle.jpg  ->  public/optimized/peri/idle.jpg/640.webp, ...
 *
 * New images need no setup: drop them in public/ and use next/image as
 * usual. Finished sizes are kept in .next/cache, which Vercel saves between
 * builds, so only new or changed images are worked on.
 */
import { createHash } from "node:crypto";
import { access, copyFile, mkdir, readFile, readdir, rename, rm } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const outDir = path.join(publicDir, "optimized");
const cacheDir = path.join(root, ".next", "cache", "site-images");

const { small, large } = JSON.parse(await readFile(path.join(root, "src/lib/image-widths.json"), "utf8"));
const widths = [...small, ...large];
const webp = { quality: 82, smartSubsample: true, effort: 4 };
const RASTER = /\.(png|jpe?g|webp|avif)$/i;

async function findImages(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (full === outDir) continue;
    if (entry.isDirectory()) found.push(...(await findImages(full)));
    else if (RASTER.test(entry.name)) found.push(full);
  }
  return found;
}

const exists = (file) => access(file).then(() => true, () => false);

const used = new Set();
let made = 0;

async function buildImage(file) {
  const source = await readFile(file);
  const hash = createHash("sha256").update(JSON.stringify(webp)).update(source).digest("hex").slice(0, 24);
  const { autoOrient } = await sharp(source).metadata();
  const target = path.join(outDir, path.relative(publicDir, file));
  await mkdir(target, { recursive: true });

  for (const width of widths) {
    // Never enlarge: a width above the original's gets the original's size.
    const actual = Math.min(width, autoOrient.width);
    const name = `${hash}-${actual}.webp`;
    const cached = path.join(cacheDir, name);
    if (!used.has(name) && !(await exists(cached))) {
      const partial = `${cached}.${process.pid}-${made++}.tmp`;
      await sharp(source).autoOrient().resize({ width: actual }).webp(webp).toFile(partial);
      await rename(partial, cached);
    }
    used.add(name);
    await copyFile(cached, path.join(target, `${width}.webp`));
  }
}

const started = Date.now();
await rm(outDir, { recursive: true, force: true });
await mkdir(cacheDir, { recursive: true });

const images = await findImages(publicDir);
const queue = [...images];
await Promise.all(
  Array.from({ length: availableParallelism() }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) {
      try {
        await buildImage(file);
      } catch (error) {
        throw new Error(`Could not resize ${path.relative(root, file)}`, { cause: error });
      }
    }
  }),
);

// Forget sizes that belong to images that were changed or removed.
for (const name of await readdir(cacheDir)) {
  if (!used.has(name)) await rm(path.join(cacheDir, name), { force: true });
}

console.log(`Images: ${images.length} files, ${made} new sizes made, ${((Date.now() - started) / 1000).toFixed(1)}s`);
