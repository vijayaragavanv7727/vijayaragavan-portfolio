import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [85, 92, 95],
  },
  reactStrictMode: true,
};

export default nextConfig;
