import type { NextConfig } from "next";

// Static export so the site can be hosted on GitHub Pages (or any static host).
// When deployed to https://<user>.github.io/portfolio-website/ the workflow sets
// NEXT_PUBLIC_BASE_PATH=/portfolio-website. Locally it stays empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
