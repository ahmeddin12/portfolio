import type { ReactNode } from "react";

interface DiagramProps {
  /** Small caption above the diagram, e.g. `products.txt`. */
  title: string;
  /** Plain-language description for screen readers. */
  label: string;
  /** A fenced ```text code block holding the ASCII art. */
  children: ReactNode;
}

/**
 * ASCII diagram in a bordered panel. Scrolls sideways if it is too wide.
 *
 * Put the art in a fenced code block, not a {`...`} expression: MDX strips
 * leading spaces inside expressions, but keeps code blocks exact. Stick to
 * plain ASCII (+ - | v ^): box-drawing characters are not in the loaded
 * JetBrains Mono subset, and fallback fonts break the alignment.
 */
export function Diagram({ title, label, children }: DiagramProps) {
  return (
    <figure className="my-8 overflow-hidden rounded-xl border border-border bg-surface">
      <p
        aria-hidden="true"
        className="border-b border-border bg-surface-2/60 px-4 py-2 font-mono text-xs text-muted"
      >
        {title}
      </p>
      <div className="overflow-x-auto p-4 sm:p-6">
        {/* role="img" hides the ASCII from screen readers in favour of `label`. */}
        <div
          role="img"
          aria-label={label}
          className="w-max [&_pre]:m-0 [&_pre]:rounded-none [&_pre]:border-0 [&_pre]:bg-transparent [&_pre]:p-0"
        >
          {children}
        </div>
      </div>
    </figure>
  );
}
