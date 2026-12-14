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
  // These case studies were removed (they repeated the home page). Links
  // that were already shared land on the Selected work section instead.
  async redirects() {
    return ["beleqet", "abay-suite", "restoran"].map((slug) => ({
      source: `/projects/${slug}`,
      destination: "/#work",
      permanent: true,
    }));
  },
};

// Case studies are .mdx files in src/content/projects, imported by
// src/app/projects/[slug]/page.tsx (not routed as pages themselves).
const withMDX = createMDX({});

export default withMDX(nextConfig);
