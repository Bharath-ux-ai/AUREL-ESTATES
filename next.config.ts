import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 95],
  },
};

export default nextConfig;
