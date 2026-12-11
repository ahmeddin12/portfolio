import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/content/types";
import { getCaseStudy } from "@/lib/projects";
import { cn } from "@/lib/utils";

const labels = { live: "Live site", github: "GitHub" };

/** "Live site ↗", "GitHub ↗" and "Case study →": only the ones a project has. */
export function ProjectLinks({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const caseStudy = project.caseStudy
    ? getCaseStudy(project.caseStudy)
    : undefined;

  return (
    <ul
      className={cn("flex flex-wrap items-center gap-x-6 gap-y-3", className)}
    >
      {project.links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-1 font-mono text-sm text-text transition-colors hover:text-accent"
          >
            {labels[link.kind]}
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
            <span className="sr-only">
              {" "}
              for {project.name} (opens in a new tab)
            </span>
          </a>
        </li>
      ))}
      {caseStudy ? (
        <li>
          <Link
            href={`/projects/${caseStudy.slug}`}
            className="group/link inline-flex items-center gap-1.5 font-mono text-sm text-accent transition-colors hover:text-accent-hover"
          >
            Case study
            <span className="sr-only">: {caseStudy.name}</span>
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover/link:translate-x-0.5"
            />
          </Link>
        </li>
      ) : null}
    </ul>
  );
}
