import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 640, 750, 1080],
    imageSizes: [256, 384, 420],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bluedragon-th.xyz",
        pathname: "/storage/images/**",
      },
    ],
  },
  experimental: {
    inlineCss: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
