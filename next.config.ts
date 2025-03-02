import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  images: {
    domains: ["placehold.co", "localhost:54323"],
    dangerouslyAllowSVG: true,
  },


};

export default nextConfig;
