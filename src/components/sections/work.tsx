import { FlagshipProject } from "@/components/projects/flagship-project";
import { ProjectCard } from "@/components/projects/project-card";
import { Section } from "@/components/ui/section";
import { projects } from "@/content/data";
import { cn } from "@/lib/utils";

const flagships = projects.filter((project) => project.layout === "flagship");
const cards = projects.filter((project) => project.layout !== "flagship");

export function Work() {
  return (
    <Section id="work" title="Selected work">
      <ol className="space-y-20 sm:space-y-28">
        {flagships.map((project, index) => (
          <li key={project.slug}>
            <FlagshipProject
              project={project}
              reversed={index % 2 === 1}
              eager={index === 0}
            />
          </li>
        ))}
      </ol>

      <ul className="mt-20 grid gap-5 sm:mt-28 sm:grid-cols-2">
        {cards.map((project) => (
          // Compact cards keep their own height instead of stretching to
          // match a neighbour's screenshot.
          <li
            key={project.slug}
            className={cn(project.layout === "compact" && "self-start")}
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
