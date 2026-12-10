import { FolderGit2 } from "lucide-react";
import {
  CaseStudyLink,
  ProjectLinks,
} from "@/components/projects/project-links";
import { Badge } from "@/components/ui/badge";
import { FlagTagList } from "@/components/ui/flag-tag";
import type { Project } from "@/content/types";

/** Compact card for the "More projects" grid. */
export function ProjectCard({ project }: { project: Project }) {
  const titleId = `project-${project.slug}`;

  return (
    <article
      aria-labelledby={titleId}
      className="flex h-full flex-col rounded-xl border border-border bg-surface p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="inline-flex size-9 items-center justify-center rounded-md bg-accent-dim text-accent"
        >
          <FolderGit2 size={18} />
        </span>
        {project.badge ? <Badge>{project.badge}</Badge> : null}
      </div>
      <h4 id={titleId} className="mt-5 text-lg text-text">
        {project.name}
      </h4>
      <p className="mt-2 text-muted">{project.summary}</p>
      <FlagTagList labels={project.stack} className="mt-5" />
      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
        <ProjectLinks project={project} />
        <CaseStudyLink project={project} />
      </div>
    </article>
  );
}
