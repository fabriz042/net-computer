import type { NextConfig } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { loadEnvFile } from "node:process";

const rootEnvFile = path.resolve(process.cwd(), "../.env");
if (existsSync(rootEnvFile)) loadEnvFile(rootEnvFile);

const nextConfig: NextConfig = {
  /* config options here */
  agentRules: false,
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
  experimental: {
    agentFeedback: false,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
