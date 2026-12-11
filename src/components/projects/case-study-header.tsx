import { ArrowLeft, ExternalLink, Info } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SocialIcon } from "@/components/ui/social-icon";
import { TechChipList } from "@/components/ui/tech";
import type { CaseStudy } from "@/content/types";

// Labels that need the case study name to make sense out of context.
const GENERIC_LABELS = new Set(["GitHub", "Live site"]);

/** Title block for a case study: everything here comes from data.ts. */
export function CaseStudyHeader({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <header className="relative isolate border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(55%_70%_at_30%_0%,rgb(245_158_11/0.1),transparent)]"
      />
      <Container className="py-10 sm:py-14">
        <Link
          href="/#work"
          className="group inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft
            size={16}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5"
          />
          Back to selected work
        </Link>

        <p className="mt-10 flex flex-wrap items-center gap-3 font-mono text-sm font-medium text-accent">
          Case study
          {caseStudy.badge ? <Badge>{caseStudy.badge}</Badge> : null}
        </p>
        <h1 className="mt-4 text-4xl text-text sm:text-5xl">
          {caseStudy.name}
        </h1>
        {caseStudy.context ? (
          <p className="mt-3 font-mono text-sm text-muted">
            {caseStudy.context}
          </p>
        ) : null}
        <p className="mt-5 max-w-measure text-lg text-text">
          {caseStudy.summary}
        </p>

        {caseStudy.notice ? (
          <div
            role="note"
            className="mt-6 flex max-w-measure gap-3 rounded-lg border border-accent/40 bg-accent-dim px-4 py-3 text-sm text-text"
          >
            <Info
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-accent"
            />
            <p>{caseStudy.notice}</p>
          </div>
        ) : null}

        <TechChipList names={caseStudy.stack} className="mt-6" />

        <ul className="mt-6 flex flex-wrap items-center gap-2">
          {caseStudy.links.map((link) => (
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
                  {GENERIC_LABELS.has(link.label)
                    ? ` for ${caseStudy.name}`
                    : ""}{" "}
                  (opens in a new tab)
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </header>
  );
}
