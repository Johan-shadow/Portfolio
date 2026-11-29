import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The gallery images are large screenshots. Cap the generated widths so
    // Next.js does not create unnecessary 2048/3840 variants, and cache the
    // optimized output for repeat visits.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [256, 384],
    qualities: [72, 75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
