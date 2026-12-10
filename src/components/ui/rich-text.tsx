import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { isExternal } from "@/lib/utils";

const MARKDOWN_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Inline text link. External URLs open in a new tab and say so to screen readers. */
export function TextLink({ href, label }: { href: string; label: string }) {
  const external = isExternal(href);
  // Keep the ↗ icon glued to the last word so it never wraps onto its own line.
  const splitAt = label.lastIndexOf(" ") + 1;

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent-hover"
    >
      {label.slice(0, splitAt)}
      <span className="whitespace-nowrap">
        {label.slice(splitAt)}
        {external ? (
          <ArrowUpRight
            aria-hidden="true"
            className="ml-0.5 inline size-3.5 align-[-0.1em]"
          />
        ) : null}
      </span>
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

/** Renders a string, turning markdown-style `[label](url)` into links. */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(MARKDOWN_LINK)) {
    const [whole, label, href] = match;
    const start = match.index;
    if (start > cursor) parts.push(text.slice(cursor, start));
    parts.push(<TextLink key={start} href={href} label={label} />);
    cursor = start + whole.length;
  }
  if (cursor < text.length) parts.push(text.slice(cursor));

  return <>{parts}</>;
}
