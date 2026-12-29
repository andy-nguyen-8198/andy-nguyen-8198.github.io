import type { NextConfig } from "next";

// Static export: `npm run build` writes plain files to out/ for GitHub Pages.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  agentRules: false,
};

export default config;
