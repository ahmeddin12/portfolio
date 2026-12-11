import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { navLinks } from "@/content/data";
import { cn } from "@/lib/utils";

interface SectionProps {
  /** Anchor id; must match an entry in `navLinks`. */
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * A home-page section: a small numbered label (`01 · About`, taken from the
 * section's place in `navLinks`), then the h2. Fades up once on scroll.
 */
export function Section({ id, title, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  const index = navLinks.findIndex((link) => link.id === id);
  const number = String(index + 1).padStart(2, "0");

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-16 sm:py-24", className)}
    >
      <Container>
        <Reveal>
          <header className="mb-10 sm:mb-14">
            {/* The label repeats the nav; the h2 carries the meaning. */}
            <p
              aria-hidden="true"
              className="mb-3 font-mono text-sm font-medium text-accent"
            >
              {number} · {navLinks[index]?.label}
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
