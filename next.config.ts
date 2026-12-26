import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // English and Arabic have separate root layouts, so 404s need app/global-not-found.tsx.
    globalNotFound: true,
  },
};

export default nextConfig;
