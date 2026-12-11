import Link from "next/link";
import type { ComponentProps } from "react";
import { cn, isAppRoute, isExternal } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-mono font-medium whitespace-nowrap transition-colors duration-150";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-bg hover:bg-accent-hover",
  secondary:
    "border border-border bg-surface text-text hover:border-accent hover:text-accent",
  ghost: "text-muted hover:bg-surface-2 hover:text-text",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
};

type ButtonLinkProps = ComponentProps<"a"> & {
  href: string;
  variant?: Variant;
  size?: Size;
};

/**
 * A link that looks like a button. App routes use `next/link`; anchors,
 * files (like the CV) and external URLs use a plain `<a>`.
 */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (isAppRoute(href)) {
    return <Link href={href} className={classes} {...props} />;
  }

  // External links always open in a new tab; any new tab gets rel="noopener".
  const target = props.target ?? (isExternal(href) ? "_blank" : undefined);
  const rel =
    props.rel ?? (target === "_blank" ? "noopener noreferrer" : undefined);

  return (
    <a href={href} className={classes} {...props} target={target} rel={rel} />
  );
}
