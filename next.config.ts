import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 only allows quality 75 unless listed here. Without 95 the hero's
    // quality prop was silently dropped to 75, which made it look soft.
    qualities: [75, 95],
  },
};

export default nextConfig;
