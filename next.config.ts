import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Brand PNGs are large; Vercel's image optimizer serves them resized as AVIF/WebP.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
