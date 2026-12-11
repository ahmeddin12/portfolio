import type { ReactNode } from "react";
import { Prompt } from "@/components/terminal/prompt";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface SectionProps {
  /** Anchor id; must match an entry in `navLinks`. */
  id: string;
  /** Shell command shown above the heading, e.g. `cat about.md`. */
  command: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/** A home-page section with a terminal-style command label and an h2. Fades up once on scroll. */
export function Section({
  id,
  command,
  title,
  children,
  className,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-16 sm:py-24", className)}
    >
      <Container>
        <Reveal>
          <header className="mb-10 sm:mb-12">
            {/* The command is decoration; the h2 carries the meaning. */}
            <p aria-hidden="true" className="mb-3 text-sm">
              <Prompt command={command} />
            </p>
            <h2 id={headingId} className="text-3xl text-text sm:text-4xl">
              {title}
            </h2>
          </header>
          {children}
        </Reveal>
      </Container>
    </section>
  );
}
