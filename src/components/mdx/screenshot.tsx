import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { cn } from "@/lib/utils";

const EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

const sizes = {
  desktop: { width: 1600, height: 1000 },
  mobile: { width: 1080, height: 2340 },
};

/** Returns the public path of the screenshot if any supported extension exists. */
function findScreenshot(src: string) {
  const base = src.replace(/\.[a-z]+$/i, "");
  for (const ext of EXTENSIONS) {
    if (existsSync(path.join(process.cwd(), "public", base + ext))) {
      return base + ext;
    }
  }
  return null;
}

interface ScreenshotProps {
  /** Public path, e.g. /images/projects/birr-rail/merchant-console.png */
  src: string;
  alt: string;
  caption?: string;
  /** desktop: 1600×1000 (16:10). mobile: 1080×2340 portrait phone screen. */
  device?: keyof typeof sizes;
}

/**
 * Shows the screenshot if the file exists in /public (checked at build time),
 * otherwise a labelled placeholder with the expected file name and size.
 * PNG, JPG or WebP all work; the extension in `src` is just the default.
 */
export function Screenshot({
  src,
  alt,
  caption,
  device = "desktop",
}: ScreenshotProps) {
  const found = findScreenshot(src);
  const { width, height } = sizes[device];

  return (
    <figure
      className={cn("my-8", device === "mobile" && "mx-auto max-w-[18rem]")}
    >
      {found ? (
        <Image
          src={found}
          alt={alt}
          width={width}
          height={height}
          sizes={
            device === "mobile" ? "288px" : "(min-width: 832px) 768px, 100vw"
          }
          className="h-auto w-full rounded-xl border border-border"
        />
      ) : (
        <div
          role="img"
          aria-label={`Screenshot coming soon: ${alt}`}
          style={{ aspectRatio: `${width} / ${height}` }}
          className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-surface px-4 text-center"
        >
          <ImageIcon size={24} aria-hidden="true" className="text-muted" />
          <p className="font-mono text-sm text-text">screenshot placeholder</p>
          <p className="font-mono text-xs break-all text-accent">{src}</p>
          <p className="font-mono text-xs text-muted">
            {width} × {height} px · PNG, JPG or WebP
          </p>
        </div>
      )}
      {caption ? (
        <figcaption className="mt-3 text-center text-sm text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
