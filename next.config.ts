import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // shortcut: `next dev`'s on-the-fly resizer jammed on WebP requests and stalled every photo behind it
    // (production resized the same requests in ~0.1s). Dev serves the 1080px originals as-is; production and Vercel still optimise.
    unoptimized: process.env.NODE_ENV === "development",
  },
  // Browsers still probe /favicon.ico; the icon lives at app/icon.svg.
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon.svg" }];
  },
};

export default nextConfig;
