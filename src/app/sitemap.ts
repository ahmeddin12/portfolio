import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((caseStudy) => ({
      url: `${siteUrl}/projects/${caseStudy.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
