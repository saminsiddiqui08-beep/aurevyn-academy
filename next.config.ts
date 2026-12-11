import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 1920, 2400],
    imageSizes: [64, 128, 256, 384],
    qualities: [60, 70, 75, 80],
  },
  experimental: {
    agentUpgrade: false,
    agentFeedback: false,
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
