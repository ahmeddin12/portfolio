import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { SocialIcon } from "@/components/ui/social-icon";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

// Labels that need the project name to make sense out of context.
const GENERIC_LABELS = new Set(["GitHub", "Live"]);

/** GitHub / live links for a project. Only links present in the data render. */
export function ProjectLinks({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  if (project.links.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {project.links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-surface-2 px-3 font-mono text-xs text-text transition-colors hover:border-accent hover:text-accent"
          >
            {link.kind === "github" ? (
              <SocialIcon name="github" size={14} />
            ) : (
              <ExternalLink size={14} aria-hidden="true" />
            )}
            {link.label}
            <span className="sr-only">
              {GENERIC_LABELS.has(link.label) ? ` for ${project.name}` : ""}{" "}
              (opens in a new tab)
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** "Read case study →" link, shown only for projects that have one. */
export function CaseStudyLink({ project }: { project: Project }) {
  if (!project.hasCaseStudy) return null;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group inline-flex items-center gap-1.5 font-mono text-sm text-accent transition-colors hover:text-accent-hover"
    >
      Read case study
      <span className="sr-only">: {project.name}</span>
      <ArrowRight
        size={16}
        aria-hidden="true"
        className="transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}
