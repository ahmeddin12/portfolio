import { FeaturedProject } from "@/components/projects/featured-project";
import { ProjectCard } from "@/components/projects/project-card";
import { Section } from "@/components/ui/section";
import { projects } from "@/content/data";

const featured = projects.filter((project) => project.featured);
const more = projects.filter((project) => !project.featured);

function GroupHeading({ id, label }: { id: string; label: string }) {
  return (
    <h3 id={id} className="font-mono text-sm font-medium text-muted">
      <span aria-hidden="true">{"// "}</span>
      {label}
    </h3>
  );
}

export function Projects() {
  return (
    <Section id="projects" command="ls ~/projects" title="Projects">
      <GroupHeading id="featured-projects" label="featured" />
      <ul aria-labelledby="featured-projects" className="mt-6 space-y-8">
        {featured.map((project) => (
          <li key={project.slug}>
            <FeaturedProject project={project} />
          </li>
        ))}
      </ul>

      <div className="mt-16 sm:mt-20">
        <GroupHeading id="more-projects" label="more projects" />
        <ul
          aria-labelledby="more-projects"
          className="mt-6 grid gap-4 sm:grid-cols-2"
        >
          {more.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
