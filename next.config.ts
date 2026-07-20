import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "export",
  compress: true,
  trailingSlash: true,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  poweredByHeader: false,
};

export default nextConfig;
