import { notFound } from "next/navigation";
import { profile } from "@/content/data";
import { ogContentType, ogSize, renderOgImage, truncate } from "@/lib/og";
import { caseStudies, getCaseStudy } from "@/lib/projects";
import { toFlag } from "@/lib/utils";

export const alt = `Case study by ${profile.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getCaseStudy((await params).slug);
  if (!project) notFound();

  return renderOgImage({
    command: `cat ~/projects/${project.slug}/README.md`,
    title: project.name,
    subtitle: "Case study",
    // Two lines at most, so it never runs into the footer.
    description: truncate(project.summary, 100),
    footer: `${project.stack.map((item) => `--${toFlag(item)}`).join(" ")}  ·  ${profile.name}`,
  });
}
