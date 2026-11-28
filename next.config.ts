import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Archive images live in the public Supabase storage bucket "archive".
    remotePatterns: [
      {
        protocol: "https",
        hostname: "btmwicibvosccszfhzno.supabase.co",
        pathname: "/storage/v1/object/public/archive/**",
      },
    ],
  },
};

export default nextConfig;
