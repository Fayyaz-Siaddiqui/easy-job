import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  async redirects() {
    return [
      {
        source: "/index-2",
        destination: "/",
        permanent: true,
      },
      {
        source: "/index-3",
        destination: "/",
        permanent: true,
      },
      {
        source: "/index-onepage",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog-grid",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
