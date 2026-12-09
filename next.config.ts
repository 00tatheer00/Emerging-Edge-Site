import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML site to /out,
// ready to upload to Hostinger (or any static host).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
