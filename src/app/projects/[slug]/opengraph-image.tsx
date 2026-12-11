import { notFound } from "next/navigation";
import { profile } from "@/content/data";
import { ogContentType, ogSize, renderOgImage, truncate } from "@/lib/og";
import { caseStudies, getCaseStudy } from "@/lib/projects";

export const alt = `Case study by ${profile.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) notFound();

  return renderOgImage({
    label: "Case study",
    title: caseStudy.name,
    // Three lines at most, so it never runs into the footer.
    description: truncate(caseStudy.summary, 150),
    footer: caseStudy.stack.join(" · "),
  });
}
