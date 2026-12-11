import { TerminalWindow } from "@/components/terminal/terminal-window";

interface DiagramProps {
  /** Filename shown in the window title bar. */
  title: string;
  /** Plain-language description for screen readers. */
  label: string;
  /** The ASCII diagram, passed as a template string to keep whitespace. */
  children: string;
}

/**
 * ASCII diagram in a terminal window. Scrolls sideways if it is too wide.
 * Stick to plain ASCII (+ - | v ^): box-drawing characters are not in the
 * loaded JetBrains Mono subset, and fallback fonts break the alignment.
 */
export function Diagram({ title, label, children }: DiagramProps) {
  return (
    <figure className="my-8">
      <TerminalWindow title={title} bodyClassName="overflow-x-auto p-4 sm:p-6">
        <pre
          role="img"
          aria-label={label}
          className="w-max font-mono text-[0.7rem] leading-[1.35] text-text [font-variant-ligatures:none] sm:text-sm"
        >
          {children.replace(/^\n+|\s+$/g, "")}
        </pre>
      </TerminalWindow>
    </figure>
  );
}
