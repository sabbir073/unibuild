import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    // Allow local JFIF images (they are JPEG, served as-is from /public)
    dangerouslyAllowSVG: false,
  },
};

export default nextConfig;
