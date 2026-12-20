import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Static export so the site can be hosted on GitHub Pages (no server needed).
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
