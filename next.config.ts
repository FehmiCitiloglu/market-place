import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        pathname: "/**",
        search: "",
      },
      {
        protocol: "http",
        hostname: "localhost:54323",
        pathname: "/images/**",
        search: "",
      },
    ],
    dangerouslyAllowSVG: true,
  },
  i18n: {
    locales: ["en-US", "tr"],
    defaultLocale: "en-US",
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
