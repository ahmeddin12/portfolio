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

/** Stable 7-char hex id that looks like a git short hash (FNV-1a). Decorative only. */
export function shortHash(input: string) {
  let hash = 0x811c9dc5;
  for (const char of input) {
    hash ^= char.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0").slice(0, 7);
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
