import {
  CaseStudyLink,
  ProjectLinks,
} from "@/components/projects/project-links";
import { TerminalWindow } from "@/components/terminal/terminal-window";
import { Badge } from "@/components/ui/badge";
import { FlagTagList } from "@/components/ui/flag-tag";
import { PlusList } from "@/components/ui/plus-list";
import type { Project } from "@/content/types";

/** Large featured project card: overview on the left, highlights on the right. */
export function FeaturedProject({ project }: { project: Project }) {
  const titleId = `project-${project.slug}`;

  return (
    <article aria-labelledby={titleId}>
      <TerminalWindow
        title={`~/projects/${project.slug}`}
        bodyClassName="p-5 sm:p-8"
      >
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col">
            {project.badge ? (
              <div>
                <Badge>{project.badge}</Badge>
              </div>
            ) : null}
            <h4 id={titleId} className="mt-4 text-2xl text-text sm:text-3xl">
              {project.name}
            </h4>
            {project.context ? (
              <p className="mt-2 font-mono text-sm text-muted">
                {project.context}
              </p>
            ) : null}
            <p className="mt-4 text-text">{project.summary}</p>
            <FlagTagList labels={project.stack} className="mt-6" />
            <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-8">
              <ProjectLinks project={project} />
              <CaseStudyLink project={project} />
            </div>
          </div>

          {project.highlights?.length ? (
            <div className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <p className="font-mono text-sm text-muted">
                <span aria-hidden="true">## </span>Highlights
              </p>
              <PlusList items={project.highlights} className="mt-4" />
            </div>
          ) : null}
        </div>
      </TerminalWindow>
    </article>
  );
}
