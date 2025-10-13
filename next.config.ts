import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/galleries",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
