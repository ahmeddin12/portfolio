import type { MDXContent } from "mdx/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyHeader } from "@/components/projects/case-study-header";
import { CaseStudyNav } from "@/components/projects/case-study-nav";
import { Container } from "@/components/ui/container";
import { IconSprite } from "@/components/ui/icon-sprite";
import { techIcons } from "@/components/ui/tech";
import { profile } from "@/content/data";
import {
  caseStudies,
  getAdjacentCaseStudies,
  getCaseStudy,
} from "@/lib/projects";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

// Every case study is prerendered at build time.
export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) return {};

  const path = `/projects/${caseStudy.slug}`;
  const title = `${caseStudy.name} case study`;
  // The title template doesn't apply to social titles, so add the name here.
  const socialTitle = `${title} · ${profile.name}`;
  // Images come from this segment's opengraph-image / twitter-image files.
  return {
    title,
    description: caseStudy.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: profile.name,
      locale: "en_US",
      url: path,
      title: socialTitle,
      description: caseStudy.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: caseStudy.summary,
    },
  };
}

// Params are awaited at the top, not inside <Suspense>: every case study is
// prerendered, so the HTML arrives complete. With a Suspense boundary the
// content was swapped in after first paint on slow phones, pushing the
// footer down (layout shift). Unknown slugs also get a real 404 this way.
export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) notFound();

  const { default: Content }: { default: MDXContent } = await import(
    `@/content/projects/${slug}.mdx`
  );
  const { previous, next } = getAdjacentCaseStudies(slug);

  return (
    <>
      <IconSprite icons={techIcons(caseStudy.stack)} />
      <CaseStudyHeader caseStudy={caseStudy} />
      <Container className="py-14 sm:py-20">
        <div className="max-w-3xl">
          <Content />
        </div>
      </Container>
      <CaseStudyNav previous={previous} next={next} />
    </>
  );
}
