import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TerminalWindowProps {
  /** Shown in the title bar, usually a filename like `about.md`. */
  title: string;
  children: ReactNode;
  className?: string;
  /** Replaces the default body padding (`p-5 sm:p-6`) when set. */
  bodyClassName?: string;
}

/** A card dressed as a terminal window: traffic-light dots, a title, then content. */
export function TerminalWindow({
  title,
  children,
  className,
  bodyClassName,
}: TerminalWindowProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-surface shadow-[0_24px_80px_-32px_rgb(0_0_0/0.8)]",
        className,
      )}
    >
      {/* Decorative chrome: the filename adds nothing for screen readers. */}
      <div
        aria-hidden="true"
        className="flex h-10 items-center gap-3 border-b border-border bg-surface-2/60 px-4"
      >
        <div className="flex w-13 shrink-0 gap-2">
          <span className="size-3 rounded-full bg-dot-red" />
          <span className="size-3 rounded-full bg-dot-amber" />
          <span className="size-3 rounded-full bg-dot-green" />
        </div>
        <p className="flex-1 truncate text-center font-mono text-xs text-muted">
          {title}
        </p>
        {/* Mirrors the dots so the title stays centred. */}
        <div className="w-13 shrink-0" />
      </div>
      <div className={bodyClassName ?? "p-5 sm:p-6"}>{children}</div>
    </div>
  );
}
