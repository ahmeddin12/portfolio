import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Centred page-width wrapper with responsive side padding. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-site px-4 sm:px-6", className)}
      {...props}
    />
  );
}
