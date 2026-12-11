import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

export type AnyIcon = IconType | LucideIcon;

// Each icon component gets an id the first time it is seen. Sprite and
// chips run in the same server render, so they always agree.
const ids = new Map<AnyIcon, string>();

function idFor(icon: AnyIcon) {
  let id = ids.get(icon);
  if (!id) {
    id = `icon-${ids.size}`;
    ids.set(icon, id);
  }
  return id;
}

/**
 * Defines each icon once per page as an SVG <symbol>. Brand logos are large
 * paths and appear many times (Next.js is on most project cards), so chips
 * reference these with <SpriteIcon> instead of repeating the paths.
 * Render it once per page with every icon that page's chips use.
 */
export function IconSprite({ icons }: { icons: AnyIcon[] }) {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      {[...new Set(icons)].map((Icon) => (
        <symbol key={idFor(Icon)} id={idFor(Icon)} viewBox="0 0 24 24">
          <Icon size="100%" />
        </symbol>
      ))}
    </svg>
  );
}

/** A decorative icon drawn from the page's <IconSprite>. Uses currentColor. */
export function SpriteIcon({
  icon,
  size,
  className,
}: {
  icon: AnyIcon;
  size: number;
  className?: string;
}) {
  return (
    <svg width={size} height={size} aria-hidden="true" className={className}>
      <use href={`#${idFor(icon)}`} />
    </svg>
  );
}
