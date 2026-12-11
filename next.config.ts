import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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

// Case studies are .mdx files in src/content/projects, imported by
// src/app/projects/[slug]/page.tsx (not routed as pages themselves).
const withMDX = createMDX({});

export default withMDX(nextConfig);
