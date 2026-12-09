import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML site to /out,
// ready to upload to Hostinger (or any static host).
// BASE_PATH is only set for preview builds served from a subfolder (GitHub Pages).
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
