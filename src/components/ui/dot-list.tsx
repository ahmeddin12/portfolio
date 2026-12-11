import { RichText } from "@/components/ui/rich-text";
import { cn } from "@/lib/utils";

/** Bullet list with small amber dots. Items are rich text. */
export function DotList({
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
          {/* Centred on the first line: half the 1.7 line height, minus half the dot. */}
          <span
            aria-hidden="true"
            className="mt-[calc(0.85em-3px)] size-1.5 shrink-0 rounded-full bg-accent"
          />
          <span className="min-w-0">
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}
