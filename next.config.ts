import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: live status/countdown are computed client-side
  // (Africa/Lagos), server renders provide fallbacks. Cache Components is
  // intentionally off — it forbids build-time Date reads in server components,
  // which these fallbacks rely on.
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
