import { SocialIcon } from "@/components/ui/social-icon";
import { socialLinks } from "@/content/data";
import { cn, isExternal } from "@/lib/utils";

/** Row of square icon links: GitHub, LinkedIn, X, Telegram, Email. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socialLinks.map((link) => {
        const external = isExternal(link.href);
        return (
          <li key={link.label}>
            <a
              href={link.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              title={link.label}
              className="inline-flex size-11 items-center justify-center rounded-md border border-border text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <SocialIcon name={link.icon} />
              <span className="sr-only">{link.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
