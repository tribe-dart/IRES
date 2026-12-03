import type { NextConfig } from "next";

const config: NextConfig = {
  output: process.env.NODE_ENV === "production" ? "export" : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  ...(process.env.NODE_ENV === "development"
    ? {
        async redirects() {
          return [
            { source: "/index.html", destination: "/", permanent: true },
            { source: "/:slug.html", destination: "/:slug/", permanent: true },
          ];
        },
      }
    : {}),
};

export default config;
