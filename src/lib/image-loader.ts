/**
 * Tells next/image where to find each resized image.
 *
 * The sizes are made once per build by scripts/build-images.mjs and served
 * as plain files, so the site never uses Vercel's Image Optimization. That
 * service allows 5,000 transformations a month on the free plan, and this
 * site has more image, width and format combinations than that.
 */
const RASTER = /\.(png|jpe?g|webp|avif)$/i;

export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!src.startsWith("/") || !RASTER.test(src)) return src;
  // `next dev` skips the build step, so it shows the original file.
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return `/optimized${src}/${width}.webp`;
}
