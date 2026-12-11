import {
  Download,
  Globe,
  type LucideIcon,
  Smartphone,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import type { IconType } from "react-icons";
import { SiTelegram } from "react-icons/si";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { about, profile } from "@/content/data";
import type { BuildIcon } from "@/content/types";

const buildIcons: Record<BuildIcon, IconType | LucideIcon> = {
  web: Globe,
  mobile: Smartphone,
  telegram: SiTelegram,
  automation: Workflow,
};

function Portrait() {
  return (
    // Focusable so keyboard users get the same colour reveal as on hover.
    <figure
      tabIndex={0}
      className="group relative isolate mx-auto w-full max-w-72 rounded-2xl focus-visible:outline-offset-8 sm:max-w-xs md:max-w-none"
    >
      {/* Stage: faint dot grid, then a soft amber glow, behind the photo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 bg-dot-grid [mask-image:radial-gradient(closest-side,#000_40%,transparent)] sm:-inset-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 -z-10 bg-[radial-gradient(closest-side,rgb(245_158_11/0.2),transparent)]"
      />
      {/* Corner brackets, offset just outside the photo. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 -left-3 size-14 rounded-tl-2xl border-t-2 border-l-2 border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -bottom-3 size-14 rounded-br-2xl border-r-2 border-b-2 border-accent"
      />

      <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-border bg-surface-2">
        <Image
          src={profile.photo.src}
          alt={profile.photo.alt}
          fill
          sizes="(min-width: 1024px) 420px, (min-width: 768px) 38vw, 320px"
          className="object-cover contrast-105 grayscale saturate-120 sepia-35 transition-[filter] duration-700 ease-out group-hover:contrast-100 group-hover:grayscale-0 group-hover:saturate-100 group-hover:sepia-0 group-focus-visible:contrast-100 group-focus-visible:grayscale-0 group-focus-visible:saturate-100 group-focus-visible:sepia-0"
        />
      </div>
    </figure>
  );
}

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid items-center gap-14 md:grid-cols-5 md:gap-12 lg:gap-16">
        <div className="px-3 md:col-span-2 md:px-0">
          <Portrait />
        </div>

        <div className="md:col-span-3">
          <div className="max-w-measure space-y-5 text-text">
            {about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className="mt-10 font-mono text-sm font-medium text-muted">
            What I build
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {about.builds.map((item) => {
              const Icon = buildIcons[item.icon];
              return (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-muted transition-colors duration-200 hover:border-accent/50 hover:text-accent"
                >
                  <Icon size={16} aria-hidden="true" className="shrink-0" />
                  {item.label}
                </li>
              );
            })}
          </ul>

          <h3 className="mt-10 font-mono text-sm font-medium text-muted">
            Quick facts
          </h3>
          <dl className="mt-3 max-w-measure border-t border-border">
            {about.facts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border py-3 sm:grid-cols-[8rem_1fr]"
              >
                <dt className="font-mono text-sm leading-[1.7rem] text-muted">
                  {fact.label}
                </dt>
                <dd className="min-w-0 text-text">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <ButtonLink
            href={profile.cvPath}
            target="_blank"
            variant="secondary"
            className="mt-8"
          >
            <Download size={16} aria-hidden="true" />
            Download CV
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
