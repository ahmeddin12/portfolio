import { ProjectLinks } from "@/components/projects/project-links";
import { ProjectShot } from "@/components/projects/project-shot";
import { Badge } from "@/components/ui/badge";
import { PlatformBadges } from "@/components/ui/platform-badges";
import { TechChipList } from "@/components/ui/tech";
import type { Project } from "@/content/types";

/** Grid card: screenshot on top (unless compact), then text and links. */
export function ProjectCard({ project }: { project: Project }) {
  const titleId = `project-${project.slug}`;

  return (
    <article
      aria-labelledby={titleId}
      className="group/project flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/50 transition-colors duration-300 hover:border-accent/40"
    >
      {project.layout === "compact" ? null : (
        <ProjectShot project={project} size="card" />
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {project.badge ? (
          <div className="mb-3">
            <Badge>{project.badge}</Badge>
          </div>
        ) : null}
        <h3 id={titleId} className="text-xl text-text">
          {project.name}
        </h3>
        <p className="mt-2 text-muted">{project.description}</p>
        <TechChipList names={project.stack.slice(0, 3)} className="mt-5" />
        <PlatformBadges items={project.platforms} className="mt-3" />
        <ProjectLinks project={project} className="mt-auto pt-6" />
      </div>
    </article>
  );
}
