import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** Blinking block cursor. Decorative, so hidden from screen readers. */
export function Cursor({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("cursor", className)}
      style={style}
    />
  );
}
