import { ArrowUp, Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";
import { profile } from "@/content/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p className="font-mono text-sm text-muted">{profile.copyright}</p>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 font-mono text-sm text-text transition-colors hover:text-accent"
          >
            <Mail size={16} aria-hidden="true" className="text-accent" />
            {profile.email}
          </a>
        </div>

        <div className="flex items-center justify-between gap-6 lg:justify-end">
          <SocialLinks />
          <a
            href="#top"
            className="group inline-flex shrink-0 items-center gap-2 rounded-md px-2 py-1 font-mono text-sm whitespace-nowrap text-muted transition-colors hover:text-accent"
          >
            <span>
              <span className="text-accent">$</span> cd ~
            </span>
            <ArrowUp
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5"
            />
            <span className="sr-only">Back to top</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
