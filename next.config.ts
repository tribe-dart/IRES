import type { NextConfig } from "next";

const config: NextConfig = {
  output: process.env.NODE_ENV === "production" ? "export" : undefined,
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  ...(process.env.NODE_ENV === "development"
    ? {
        async rewrites() {
          return [
            { source: "/index.html", destination: "/" },
            { source: "/:slug.html", destination: "/:slug" },
          ];
        },
      }
    : {}),
};

export default config;
