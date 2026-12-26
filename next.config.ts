import type { NextConfig } from "next";
import imageWidths from "./src/lib/image-widths.json";

/**
 * Old links from the Framer version of aseer.design, sent to their pages
 * on this site, so links already shared (CVs, LinkedIn, applications)
 * keep working. The case study paths come from the Career Archive, which
 * records them as aseer.design/projects-main/<slug>; /about-me is the old
 * About page. Any other old case link lands on the matching case if its
 * slug is the same, and otherwise on the Work index.
 */
const caseSlugs = [
  "convay-mobile-app-revamp",
  "convay-ai-for-physical-meetings",
  "convay-design-system",
  "fitvibe",
  "travelmate-ai",
  "cultural-festival-platform",
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/about-me", destination: "/about", permanent: true },
      { source: "/work/convay-notifications", destination: "/work", permanent: true },
      { source: "/projects-main/convay-notifications", destination: "/work", permanent: true },
      { source: "/projects-main/convay-ai", destination: "/work/convay-ai-for-physical-meetings", permanent: true },
      ...caseSlugs.map((slug) => ({
        source: `/projects-main/${slug}`,
        destination: `/work/${slug}`,
        permanent: true,
      })),
      { source: "/projects-main/:path*", destination: "/work", permanent: true },
      { source: "/projects-main", destination: "/work", permanent: true },
    ];
  },
  images: {
    // Sizes are made at build time by scripts/build-images.mjs, not by
    // Vercel's Image Optimization, which is capped on the free plan.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    imageSizes: imageWidths.small,
    deviceSizes: imageWidths.large,
    // Vercel keeps /_next/image open even with a custom loader, so old links
    // held by search bots could still use the quota. Allowing one path that
    // does not exist turns every such request away.
    localPatterns: [{ pathname: "/image-optimization-is-off", search: "" }],
  },
};

export default nextConfig;
