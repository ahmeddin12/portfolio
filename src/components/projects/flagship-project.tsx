import { ProjectLinks } from "@/components/projects/project-links";
import { ProjectShot } from "@/components/projects/project-shot";
import { DotList } from "@/components/ui/dot-list";
import { PlatformBadges } from "@/components/ui/platform-badges";
import { TechChipList } from "@/components/ui/tech";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Large alternating row: screenshot on one side, text on the other.
 * `reversed` puts the screenshot on the right (desktop). On mobile the
 * screenshot is always on top.
 */
export function FlagshipProject({
  project,
  reversed = false,
  eager = false,
}: {
  project: Project;
  reversed?: boolean;
  eager?: boolean;
}) {
  const titleId = `project-${project.slug}`;

  return (
    <article
      aria-labelledby={titleId}
      className="group/project grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
    >
      <div className={cn("lg:col-span-7", reversed && "lg:order-last")}>
        <ProjectShot
          project={project}
          size="flagship"
          lean={reversed ? "left" : "right"}
          eager={eager}
        />
      </div>

      <div className="lg:col-span-5">
        <h3 id={titleId} className="text-2xl text-text sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-4 text-text">{project.description}</p>
        {project.highlights?.length ? (
          <DotList items={project.highlights} className="mt-6 text-muted" />
        ) : null}
        <TechChipList names={project.stack} className="mt-7" />
        <PlatformBadges items={project.platforms} className="mt-4" />
        <ProjectLinks project={project} className="mt-8" />
      </div>
    </article>
  );
}
