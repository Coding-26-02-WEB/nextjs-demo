import type { NextConfig } from "next";
import { defaultLanguage } from "./app/i18n/locales";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    const previousPaths = [
      "/", "/pokemon/:path*", "/types/:path*", "/team", "/profile",
      "/auth/sign-in", "/auth/sign-up",
    ];

    return previousPaths.map((source) => ({
      source,
      destination: `/${defaultLanguage}${source === "/" ? "" : source}`,
      permanent: false,
    }));
  },
  images: {
    remotePatterns: [
      new URL("https://raw.githubusercontent.com/PokeAPI/sprites/**"),
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
