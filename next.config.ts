// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [],
  },
  async redirects() {
    return [
      // Permanent (308) so search engines consolidate /blog into /blogs.
      { source: "/blog", destination: "/blogs", permanent: true },
    ];
  },
};

export default nextConfig;
