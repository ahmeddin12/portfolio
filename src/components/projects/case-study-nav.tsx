import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

function NavCard({
  project,
  direction,
}: {
  project: Project;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group block rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent",
        isNext && "sm:col-start-2 sm:text-right",
      )}
    >
      <span
        className={cn(
          "flex items-center gap-2 font-mono text-xs text-muted",
          isNext && "sm:flex-row-reverse",
        )}
      >
        {isNext ? (
          <ArrowRight size={14} aria-hidden="true" />
        ) : (
          <ArrowLeft size={14} aria-hidden="true" />
        )}
        {isNext ? "next case study" : "previous case study"}
      </span>
      <span className="mt-2 block font-mono text-lg font-semibold text-text transition-colors group-hover:text-accent">
        {project.name}
      </span>
    </Link>
  );
}

/** Previous / next case study links at the bottom of a case study. */
export function CaseStudyNav({
  previous,
  next,
}: {
  previous?: Project;
  next?: Project;
}) {
  if (!previous && !next) return null;

  return (
    <nav aria-label="More case studies" className="border-t border-border">
      <Container className="grid gap-4 py-12 sm:grid-cols-2">
        {previous ? <NavCard project={previous} direction="previous" /> : null}
        {next ? <NavCard project={next} direction="next" /> : null}
      </Container>
    </nav>
  );
}
