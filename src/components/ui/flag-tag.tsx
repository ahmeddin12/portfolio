import { toFlag } from "@/lib/utils";

/**
 * A tag styled as a CLI flag (`--nextjs`). Screen readers hear the
 * original name ("Next.js") instead of "dash dash nextjs".
 */
export function FlagTag({ label }: { label: string }) {
  return (
    <span className="inline-flex max-w-full items-center rounded-md border border-border bg-surface-2 px-2 py-1 font-mono text-xs leading-snug text-text">
      <span aria-hidden="true">
        <span className="text-accent">--</span>
        {toFlag(label)}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
