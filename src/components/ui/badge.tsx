import type { ReactNode } from "react";

/** Small amber pill for honest labels like "team project" or "sandbox only". */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent-dim px-2.5 py-0.5 font-mono text-xs text-accent">
      {children}
    </span>
  );
}
