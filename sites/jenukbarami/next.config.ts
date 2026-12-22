import type { NextConfig } from "next";
import { siteNextConfig } from "../next-preset.mjs";

const nextConfig: NextConfig = {
  ...siteNextConfig,
  output: "standalone",
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }],
      },
    ];
  },
};

export default nextConfig;
