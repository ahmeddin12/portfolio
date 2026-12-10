import type { CSSProperties } from "react";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Typed inline style for CSS custom properties, e.g. `cssVars({ "--delay": "200ms" })`. */
export function cssVars(vars: Record<`--${string}`, string | number>) {
  return vars as CSSProperties;
}

/** Turn a skill name into a CLI flag: "Next.js" → "nextjs", "JWT & OAuth" → "jwt-oauth". */
export function toFlag(label: string) {
  return label
    .toLowerCase()
    .replace(/[.&]/g, "")
    .replace(/[^a-z0-9+#]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** True for absolute http(s) URLs that should open in a new tab. */
export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

/** True for in-app pages (`/`, `/projects/x`, `/#about`), false for files like `/cv/x.pdf`. */
export function isAppRoute(href: string) {
  const path = href.split(/[?#]/)[0];
  return href.startsWith("/") && !/\.[a-z0-9]+$/i.test(path);
}
