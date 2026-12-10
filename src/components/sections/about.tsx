import Image from "next/image";
import { TerminalWindow } from "@/components/terminal/terminal-window";
import { Section } from "@/components/ui/section";
import { about, profile } from "@/content/data";

export function About() {
  return (
    <Section id="about" command="cat about.md" title="About">
      <div className="grid items-start gap-10 md:grid-cols-12 md:gap-12">
        <TerminalWindow
          title={profile.photo.src.split("/").pop() ?? "photo"}
          className="mx-auto w-full max-w-xs md:col-span-5 md:max-w-none lg:col-span-4"
          bodyClassName="p-0"
        >
          <div className="relative aspect-4/5 bg-surface-2">
            <Image
              src={profile.photo.src}
              alt={profile.photo.alt}
              fill
              sizes="(min-width: 1024px) 340px, (min-width: 768px) 40vw, 320px"
              className="object-cover"
            />
          </div>
        </TerminalWindow>

        <div className="md:col-span-7 lg:col-span-8">
          <div className="max-w-measure space-y-5 text-text">
            {about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <TerminalWindow
            title="profile.yml"
            className="mt-10"
            bodyClassName="py-4 sm:py-5"
          >
            <dl className="font-mono text-sm">
              {about.facts.map((fact, index) => (
                <div
                  key={fact.key}
                  className="flex flex-wrap gap-x-3 px-4 py-1.5 sm:flex-nowrap sm:px-5"
                >
                  <dt className="flex shrink-0 gap-4 sm:w-[calc(2.25rem+12ch)]">
                    <span
                      aria-hidden="true"
                      className="w-5 text-right text-muted/60 select-none"
                    >
                      {index + 1}
                    </span>
                    <span className="text-accent">
                      {fact.key}
                      <span className="text-muted">:</span>
                    </span>
                  </dt>
                  <dd className="min-w-0 basis-full pl-9 text-text sm:basis-auto sm:pl-0">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </TerminalWindow>
        </div>
      </div>
    </Section>
  );
}
