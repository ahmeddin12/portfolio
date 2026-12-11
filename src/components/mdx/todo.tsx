import { PencilLine } from "lucide-react";
import type { ReactNode } from "react";

/**
 * A visible placeholder for a detail Ahmed still needs to provide.
 * Replace each <Todo> in the .mdx files with real content before launch.
 */
export function Todo({ children }: { children: ReactNode }) {
  return (
    // role="note", not <aside>: several asides on one page would be
    // duplicate unlabelled landmarks.
    <div
      role="note"
      className="my-6 flex max-w-measure gap-3 rounded-lg border border-dashed border-accent/60 bg-accent-dim px-4 py-3 text-sm"
    >
      <PencilLine
        size={16}
        aria-hidden="true"
        className="mt-1 shrink-0 text-accent"
      />
      <div className="text-text">
        <span className="font-mono font-semibold text-accent">
          TODO (Ahmed):
        </span>{" "}
        {children}
      </div>
    </div>
  );
}
