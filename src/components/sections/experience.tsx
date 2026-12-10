import { MapPin } from "lucide-react";
import { PlusList } from "@/components/ui/plus-list";
import { Section } from "@/components/ui/section";
import { experience } from "@/content/data";
import { cn, shortHash } from "@/lib/utils";

/** Career timeline styled like `git log --graph`, newest role first. */
export function Experience() {
  return (
    <Section id="experience" command="git log --career" title="Experience">
      <ol className="max-w-4xl">
        {experience.map((role, index) => {
          const isHead = index === 0;
          const isLast = index === experience.length - 1;
          const hash = shortHash(`${role.company}:${role.start}`);

          return (
            <li
              key={`${role.company}-${role.start}`}
              className={cn("relative pl-9 sm:pl-12", !isLast && "pb-14")}
            >
              {/* Git graph: a rail down to the next commit, and this commit's node. */}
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
                  isHead
                    ? "bg-accent shadow-[0_0_0_4px_var(--accent-dim)]"
                    : "bg-bg",
                )}
              />

              <article>
                {/* Visual order: commit, date, title, location. DOM order puts
                    the heading first so screen readers announce it first. */}
                <header className="flex flex-col">
                  <h3 className="order-3 mt-3 text-xl text-text sm:text-2xl">
                    {role.title}
                    <span className="sr-only"> at </span>
                    <span className="mt-1 block text-base font-medium tracking-normal text-accent sm:text-lg">
                      {role.company}
                    </span>
                  </h3>
                  <p className="order-4 mt-2 flex items-center gap-1.5 text-sm text-muted">
                    <MapPin size={14} aria-hidden="true" className="shrink-0" />
                    {role.location}
                  </p>
                  <p className="order-2 mt-1 font-mono text-sm text-text">
                    <span className="text-muted">Date:</span> {role.start} –{" "}
                    {role.end}
                  </p>
                  <p
                    aria-hidden="true"
                    className="order-1 font-mono text-sm leading-[15px]"
                  >
                    <span className="text-muted">commit </span>
                    <span className="text-accent">{hash}</span>
                    {isHead ? (
                      <span className="text-muted">
                        {" ("}
                        <span className="text-accent-hover">HEAD</span>
                        {" -> "}
                        <span className="text-text">main</span>
                        {")"}
                      </span>
                    ) : null}
                  </p>
                </header>

                <PlusList items={role.bullets} className="mt-5 max-w-measure" />
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
