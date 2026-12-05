import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: process.cwd() },
  output: "export",
  trailingSlash: true,
  devIndicators: false,
};

export default config;
