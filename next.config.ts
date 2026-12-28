import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "slelguoygbfzlpylpxfs.supabase.co",
        pathname: "/storage/v1/render/image/public/project-uploads/c7eda8bf-0b51-4df9-bd1e-d810430a3d49/Cybernetic-Tech-Logo-1768224421817.png",
        search: "?width=8000&height=8000&resize=contain",
      },
    ],
  },
  // The visual editor and remote log collector are intentionally absent from runtime builds.
  // Check types and lint before a release; never suppress build errors to mark readiness.
};

export default nextConfig;
