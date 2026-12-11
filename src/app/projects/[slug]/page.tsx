import type { MDXContent } from "mdx/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseStudyHeader } from "@/components/projects/case-study-header";
import { CaseStudyNav } from "@/components/projects/case-study-nav";
import { Cursor } from "@/components/terminal/cursor";
import { Prompt } from "@/components/terminal/prompt";
import { Container } from "@/components/ui/container";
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
  return caseStudies.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const project = getCaseStudy((await params).slug);
  if (!project) return {};

  const path = `/projects/${project.slug}`;
  const title = `${project.name} case study`;
  // The title template doesn't apply to social titles, so add the name here.
  const socialTitle = `${title} · ${profile.name}`;
  // Images come from this segment's opengraph-image / twitter-image files.
  return {
    title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: profile.name,
      locale: "en_US",
      url: path,
      title: socialTitle,
      description: project.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: project.summary,
    },
  };
}

// Params are read inside <Suspense> so the route keeps a shared App Shell
// (Partial Prefetching); known slugs still render fully at build time.
export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <Suspense fallback={<CaseStudyLoading />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

async function CaseStudy({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  const { default: Content }: { default: MDXContent } = await import(
    `@/content/projects/${slug}.mdx`
  );
  const { previous, next } = getAdjacentCaseStudies(slug);

  return (
    <>
      <CaseStudyHeader project={project} />
      <Container className="py-14 sm:py-20">
        <div className="max-w-3xl">
          <Content />
        </div>
      </Container>
      <CaseStudyNav previous={previous} next={next} />
    </>
  );
}

function CaseStudyLoading() {
  return (
    <Container className="py-24">
      <p className="text-sm">
        <Prompt command="cat README.md" />
        <Cursor />
      </p>
    </Container>
  );
}
