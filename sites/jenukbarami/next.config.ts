import type { NextConfig } from "next";
import { siteNextConfig } from "../next-preset.mjs";

const nextConfig: NextConfig = {
  ...siteNextConfig,
  output: "standalone",
};

export default nextConfig;
