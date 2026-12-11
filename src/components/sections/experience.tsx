import { MapPin } from "lucide-react";
import { DotList } from "@/components/ui/dot-list";
import { Section } from "@/components/ui/section";
import { experience } from "@/content/data";
import { cn } from "@/lib/utils";

/** Career timeline: a vertical rail with one node per role, newest first. */
export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="max-w-4xl">
        {experience.map((role, index) => {
          const isCurrent = index === 0;
          const isLast = index === experience.length - 1;

          return (
            <li
              key={`${role.company}-${role.start}`}
              className={cn("relative pl-9 sm:pl-12", !isLast && "pb-14")}
            >
              {/* The rail down to the next role, and this role's node. */}
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className="absolute top-4 -bottom-2 left-[7px] w-px bg-border"
                />
              ) : null}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-1 left-0 size-[15px] rounded-full border-2 border-accent",
                  isCurrent
                    ? "bg-accent shadow-[0_0_0_4px_var(--accent-dim)]"
                    : "bg-bg",
                )}
              />

              <article>
                {/* Visual order: date, title, location. DOM order puts the
                    heading first so screen readers announce it first. */}
                <header className="flex flex-col">
                  <h3 className="order-2 mt-2 text-xl text-text sm:text-2xl">
                    {role.title}
                    <span className="sr-only"> at </span>
                    <span className="mt-1 block text-base font-medium tracking-normal text-accent sm:text-lg">
                      {role.company}
                    </span>
                  </h3>
                  <p className="order-3 mt-2 flex items-center gap-1.5 text-sm text-muted">
                    <MapPin size={14} aria-hidden="true" className="shrink-0" />
                    {role.location}
                  </p>
                  <p className="order-1 font-mono text-sm leading-6 text-muted">
                    {role.start} – {role.end}
                  </p>
                </header>

                <DotList items={role.bullets} className="mt-5 max-w-measure" />
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
