import { Globe } from "lucide-react";
import { SiAndroid, SiApple, SiTelegram } from "react-icons/si";
import { type AnyIcon, SpriteIcon } from "@/components/ui/icon-sprite";
import type { Platform } from "@/content/types";
import { cn } from "@/lib/utils";

const platforms: Record<Platform, { label: string; icon: AnyIcon }> = {
  web: { label: "Web", icon: Globe },
  android: { label: "Android", icon: SiAndroid },
  ios: { label: "iOS", icon: SiApple },
  telegram: { label: "Telegram", icon: SiTelegram },
};

/** Icons for a list of platforms, for the page's <IconSprite>. */
export function platformIcons(items: Platform[]) {
  return items.map((item) => platforms[item].icon);
}

/** Small pills for where a product runs: Web, Android, iOS, Telegram. */
export function PlatformBadges({
  items,
  className,
}: {
  items: Platform[];
  className?: string;
}) {
  return (
    <ul
      aria-label="Platforms"
      className={cn("flex flex-wrap items-center gap-1.5", className)}
    >
      {items.map((item) => {
        const { label, icon } = platforms[item];
        return (
          <li
            key={item}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 font-mono text-[0.6875rem] leading-5 text-muted"
          >
            <SpriteIcon icon={icon} size={12} className="shrink-0" />
            {label}
          </li>
        );
      })}
    </ul>
  );
}
