import { ArrowUp } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";
import { profile } from "@/content/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between">
        <p className="font-mono text-sm text-muted">{profile.copyright}</p>

        <div className="flex flex-wrap items-center justify-between gap-6 lg:justify-end">
          <SocialLinks />
          <a
            href="#top"
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 font-mono text-sm whitespace-nowrap text-muted transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUp
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </Container>
    </footer>
  );
}
