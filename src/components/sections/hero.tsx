import { ArrowRight, Download } from "lucide-react";
import { Cursor } from "@/components/terminal/cursor";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";
import { profile } from "@/content/data";

// Everything here is plain server-rendered text with no entrance animation,
// so the name and headline paint (and count for LCP) on first render.
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate">
      {/* Soft amber glow behind the intro. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(50%_60%_at_30%_0%,rgb(245_158_11/0.14),transparent)]"
      />

      <Container className="pt-16 pb-16 sm:pt-24 sm:pb-24 lg:pt-28">
        <p className="font-mono text-sm font-medium text-accent sm:text-base">
          {profile.role}
        </p>
        <h1
          id="hero-heading"
          className="mt-4 text-5xl text-text sm:text-7xl lg:text-8xl"
        >
          {profile.name}
        </h1>
        <p className="mt-6 font-sans text-2xl leading-snug font-semibold tracking-tight text-text sm:mt-8 sm:text-3xl lg:text-4xl">
          {profile.headline}
          <Cursor />
        </p>
        <p className="mt-5 max-w-2xl text-lg text-muted">{profile.tagline}</p>

        <p className="mt-8 flex items-start gap-3 font-mono text-sm text-muted">
          <span
            aria-hidden="true"
            className="relative mt-1.5 flex size-2.5 shrink-0"
          >
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-success" />
          </span>
          <span>
            <span className="text-text">{profile.availability}</span>
            {/* Location gets its own line on phones instead of a dangling "·". */}
            <span className="block sm:inline">
              <span className="hidden sm:inline"> · </span>
              {profile.location} ({profile.workPreference})
            </span>
          </span>
        </p>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#work">
              View Projects
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={profile.cvPath}
              target="_blank"
              variant="secondary"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Contact Me
            </ButtonLink>
          </div>
          <SocialLinks />
        </div>
      </Container>
    </section>
  );
}
