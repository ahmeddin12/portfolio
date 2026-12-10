import { ArrowRight, Download } from "lucide-react";
import { Cursor } from "@/components/terminal/cursor";
import { Prompt } from "@/components/terminal/prompt";
import { TerminalWindow } from "@/components/terminal/terminal-window";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";
import { profile } from "@/content/data";
import { cssVars } from "@/lib/utils";

// Typing timeline (ms). The name (h1) appears at OUTPUT_AT, ~360ms after
// first paint, so it counts early for LCP. Lines then print every 40ms.
const COMMAND = "whoami";
const TYPE_DELAY = 80;
const MS_PER_CHAR = 40;
const OUTPUT_AT = TYPE_DELAY + COMMAND.length * MS_PER_CHAR + 40;
const LINE_STAGGER = 40;

const typedStyle = cssVars({
  "--chars": COMMAND.length,
  "--type-delay": `${TYPE_DELAY}ms`,
  "--type-duration": `${COMMAND.length * MS_PER_CHAR}ms`,
});
const handoffStyle = cssVars({ "--off-at": `${OUTPUT_AT}ms` });
const line = (index: number) =>
  cssVars({ "--delay": `${OUTPUT_AT + index * LINE_STAGGER}ms` });

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate">
      {/* Soft amber glow behind the terminal. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(55%_60%_at_50%_0%,rgb(245_158_11/0.13),transparent)]"
      />

      <Container className="pt-10 pb-12 sm:pt-16 sm:pb-16 lg:pt-20">
        <TerminalWindow
          title={`${profile.prompt.user}@${profile.prompt.host}: ~`}
          className="mx-auto max-w-4xl"
          bodyClassName="p-5 sm:p-8 md:p-10"
        >
          <p aria-hidden="true" className="font-mono text-sm sm:text-base">
            <Prompt />{" "}
            <span className="typed text-text" style={typedStyle}>
              {COMMAND}
            </span>
            <Cursor className="cursor-handoff" style={handoffStyle} />
          </p>

          <div className="mt-6 sm:mt-8">
            <h1
              id="hero-heading"
              className="reveal text-4xl text-text sm:text-6xl md:text-7xl"
              style={line(0)}
            >
              {profile.name}
            </h1>
            <p
              className="reveal mt-3 font-mono text-lg text-accent sm:mt-4 sm:text-2xl"
              style={line(1)}
            >
              {profile.role}
            </p>
            <p
              className="reveal mt-5 max-w-measure text-base text-text sm:mt-6 sm:text-lg"
              style={line(2)}
            >
              {profile.tagline}
            </p>
            <p
              className="reveal mt-6 flex items-start gap-3 font-mono text-sm text-muted"
              style={line(3)}
            >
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
          </div>

          <p
            aria-hidden="true"
            className="reveal mt-8 font-mono text-sm sm:text-base"
            style={line(4)}
          >
            <Prompt />
            <Cursor />
          </p>
        </TerminalWindow>

        <div
          className="reveal mx-auto mt-8 flex max-w-4xl flex-col gap-6 md:flex-row md:items-center md:justify-between"
          style={line(5)}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#projects">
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
