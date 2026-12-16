import type { NextConfig } from "next";
import { siteNextConfig } from "../next-preset.mjs";

const nextConfig: NextConfig = {
  ...siteNextConfig,
  output: "standalone",
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
