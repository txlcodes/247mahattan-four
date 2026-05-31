import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Pre-sized local assets — skip the optimizer for fast, reliable serving.
    unoptimized: true,
  },
};

export default nextConfig;
