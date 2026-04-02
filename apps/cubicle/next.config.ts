import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["react-icons"],
  },
  transpilePackages: ["@cubicle/ui"],
  devIndicators: false,
};

export default config;
