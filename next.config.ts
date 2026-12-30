import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { remotePatterns: [] },
  // The visual editor and remote log collector are intentionally absent from runtime builds.
  // Check types and lint before a release; never suppress build errors to mark readiness.
};

export default nextConfig;
