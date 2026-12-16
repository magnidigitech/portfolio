import type { NextConfig } from "next";

const isLinuxSandbox = process.platform === "linux";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  ...(isLinuxSandbox
    ? {
        experimental: {
          turbopackPluginRuntimeStrategy: "workerThreads",
        },
      }
    : {}),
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
