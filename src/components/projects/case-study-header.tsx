import { ArrowLeft, Info } from "lucide-react";
import Link from "next/link";
import { ProjectLinks } from "@/components/projects/project-links";
import { Prompt } from "@/components/terminal/prompt";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { FlagTagList } from "@/components/ui/flag-tag";
import type { Project } from "@/content/types";

/** Title block for a case study: everything here comes from data.ts. */
export function CaseStudyHeader({ project }: { project: Project }) {
  return (
    <header className="relative isolate border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(55%_70%_at_30%_0%,rgb(245_158_11/0.1),transparent)]"
      />
      <Container className="py-10 sm:py-14">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft
            size={16}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5"
          />
          back to projects
        </Link>

        <p aria-hidden="true" className="mt-10 text-sm">
          <Prompt command={`cat ~/projects/${project.slug}/README.md`} />
        </p>

        {project.badge ? (
          <div className="mt-5">
            <Badge>{project.badge}</Badge>
          </div>
        ) : null}
        <h1 className="mt-4 text-4xl text-text sm:text-5xl">{project.name}</h1>
        {project.context ? (
          <p className="mt-3 font-mono text-sm text-muted">{project.context}</p>
        ) : null}
        <p className="mt-5 max-w-measure text-lg text-text">
          {project.summary}
        </p>

        {project.notice ? (
          <div
            role="note"
            className="mt-6 flex max-w-measure gap-3 rounded-lg border border-accent/40 bg-accent-dim px-4 py-3 text-sm text-text"
          >
            <Info
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-accent"
            />
            <p>{project.notice}</p>
          </div>
        ) : null}

        <FlagTagList labels={project.stack} className="mt-6" />
        <ProjectLinks project={project} className="mt-6" />
      </Container>
    </header>
  );
}
