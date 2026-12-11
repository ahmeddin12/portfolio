import { projects } from "@/content/data";
import type { Project } from "@/content/types";

/** Projects with a case study page, in the order they appear in data.ts. */
export const caseStudies = projects.filter((project) => project.hasCaseStudy);

export function getCaseStudy(slug: string) {
  return caseStudies.find((project) => project.slug === slug);
}

export function getAdjacentCaseStudies(slug: string): {
  previous?: Project;
  next?: Project;
} {
  const index = caseStudies.findIndex((project) => project.slug === slug);
  return {
    previous: index > 0 ? caseStudies[index - 1] : undefined,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : undefined,
  };
}
