import Image from "next/image";
import type { Project } from "@/content/types";
import { getProjectImages } from "@/lib/projects";
import { cn } from "@/lib/utils";

interface ProjectShotProps {
  project: Project;
  size: "flagship" | "card";
  /** Flagship rows: which side the text is on, so the frame leans toward it. */
  lean?: "left" | "right";
  /** Load immediately instead of lazily (the first flagship only). */
  eager?: boolean;
}

/** Address-bar text: an explicit label, else the live site's domain. */
function frameLabel(project: Project) {
  if (project.frameLabel) return project.frameLabel;
  const live = project.links.find((link) => link.kind === "live");
  return live ? new URL(live.href).hostname.replace(/^www\./, "") : "";
}

/**
 * A project's screenshot in a browser frame, floating on a soft stage with an
 * amber glow and a dot grid. Lifts on hover (desktop). If a `mobile` image
 * exists, a phone frame overlaps the bottom-right corner. Without a cover it
 * shows a styled placeholder in the same frame, never a broken image.
 */
export function ProjectShot({ project, size, lean, eager }: ProjectShotProps) {
  const { cover, mobile } = getProjectImages(project.slug);
  const flagship = size === "flagship";

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden bg-surface",
        flagship
          ? "rounded-2xl border border-border p-4 sm:p-10 lg:p-12"
          : "border-b border-border p-4 sm:p-7",
      )}
    >
      {/* Stage: amber glow, then a dot grid fading out towards the edges. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_45%,rgb(245_158_11/0.22),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-dot-grid [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_75%)]"
      />

      <div
        className={cn(
          "relative transition-transform duration-500 ease-out group-hover/project:-translate-y-1",
          lean === "right" && "lean-right",
          lean === "left" && "lean-left",
          mobile && "mr-[9%] mb-4",
        )}
      >
        <div className="overflow-hidden rounded-xl border border-border bg-bg shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6),0_8px_16px_-12px_rgb(0_0_0/0.5)]">
          {/* Decorative browser chrome. */}
          <div
            aria-hidden="true"
            className={cn(
              "flex items-center border-b border-border bg-surface-2",
              flagship ? "h-9 px-4" : "h-7 px-3",
            )}
          >
            <div className="flex w-10 shrink-0 gap-1.5">
              <span className="size-2 rounded-full bg-muted/35" />
              <span className="size-2 rounded-full bg-muted/35" />
              <span className="size-2 rounded-full bg-muted/35" />
            </div>
            <p
              className={cn(
                "mx-auto min-w-0 truncate rounded-md border border-border/80 bg-bg/70 px-3 font-mono text-muted",
                flagship ? "py-0.5 text-[0.6875rem]" : "text-[0.625rem]",
              )}
            >
              {frameLabel(project)}
            </p>
            {/* Mirrors the dots so the address stays centred. */}
            <div className="w-10 shrink-0" />
          </div>

          <div className="relative aspect-16/10 overflow-hidden bg-surface-2">
            {cover ? (
              <Image
                src={cover}
                alt={
                  project.coverAlt ?? `Screenshot of ${project.name} homepage`
                }
                fill
                loading={eager ? "eager" : "lazy"}
                sizes={
                  flagship
                    ? "(min-width: 1024px) 520px, calc(100vw - 7rem)"
                    : "(min-width: 1100px) 460px, (min-width: 640px) calc(50vw - 5rem), calc(100vw - 4.5rem)"
                }
                style={{ objectPosition: project.coverPosition ?? "top" }}
                className="object-cover transition-transform duration-500 ease-out group-hover/project:scale-[1.02]"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex size-full items-center justify-center bg-[radial-gradient(55%_65%_at_50%_50%,rgb(245_158_11/0.18),transparent)]"
              >
                <span className="font-mono text-lg font-semibold text-accent sm:text-2xl">
                  {project.name}
                </span>
              </div>
            )}
          </div>
        </div>

        {mobile ? (
          <div className="absolute -right-[9%] -bottom-4 w-[22%] rounded-[1.4rem] border border-border bg-[#0e0e10] p-1 shadow-[0_20px_40px_-16px_rgb(0_0_0/0.7)] sm:p-1.5">
            <div className="relative aspect-9/19 overflow-hidden rounded-[1.1rem] bg-surface-2">
              <Image
                src={mobile}
                alt={`Screenshot of ${project.name} on a phone`}
                fill
                sizes={flagship ? "140px" : "110px"}
                className="object-cover object-top"
              />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
