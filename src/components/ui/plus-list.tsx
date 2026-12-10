import { RichText } from "@/components/ui/rich-text";
import { cn } from "@/lib/utils";

/** Bullet list with `+` markers, like lines added in a diff. Items are rich text. */
export function PlusList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className="font-mono text-accent select-none"
          >
            +
          </span>
          <span className="min-w-0">
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}
