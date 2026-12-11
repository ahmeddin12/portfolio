import { existsSync } from "node:fs";
import path from "node:path";
import { caseStudies } from "@/content/data";
import type { CaseStudy } from "@/content/types";

export { caseStudies };

export function getCaseStudy(slug: string) {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}

export function getAdjacentCaseStudies(slug: string): {
  previous?: CaseStudy;
  next?: CaseStudy;
} {
  const index = caseStudies.findIndex((caseStudy) => caseStudy.slug === slug);
  return {
    previous: index > 0 ? caseStudies[index - 1] : undefined,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : undefined,
  };
}

const EXTENSIONS = [".webp", ".png", ".jpg", ".jpeg"];

/**
 * Public paths of a project's cover and optional phone screenshot
 * (`cover` / `mobile` as WebP, PNG or JPG), only for files that exist in
 * /public. Checked at build time, like <Screenshot>.
 */
export function getProjectImages(slug: string) {
  const find = (name: string) => {
    for (const ext of EXTENSIONS) {
      const src = `/images/projects/${slug}/${name}${ext}`;
      if (existsSync(path.join(process.cwd(), "public", src))) return src;
    }
    return null;
  };
  return { cover: find("cover"), mobile: find("mobile") };
}
