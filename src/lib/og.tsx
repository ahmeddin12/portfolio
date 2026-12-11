import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// next/og needs TTF/OTF data (not the site's woff2), read once at build time.
const fontDir = join(process.cwd(), "src/assets/fonts");
const fonts = Promise.all([
  readFile(join(fontDir, "JetBrainsMono-Regular.ttf")),
  readFile(join(fontDir, "JetBrainsMono-SemiBold.ttf")),
]);

const colors = {
  bg: "#0b0b0c",
  border: "#2a2a2e",
  text: "#e7e5e4",
  muted: "#a8a29e",
  accent: "#f59e0b",
  success: "#22c55e",
};

interface OgImageOptions {
  /** Small amber label above the title, e.g. the role or "Case study". */
  label: string;
  title: string;
  description: string;
  /** Small line at the bottom, e.g. the stack or the availability status. */
  footer: string;
  /** Show the green "available" dot before the footer. */
  footerDot?: boolean;
}

/** Branded 1200×630 social image in the site's palette. */
export async function renderOgImage({
  label,
  title,
  description,
  footer,
  footerDot = false,
}: OgImageOptions) {
  const [regular, semibold] = await fonts;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: colors.bg,
        backgroundImage:
          "radial-gradient(circle at 18% 0%, rgba(245,158,11,0.2), transparent 55%)",
        fontFamily: "JetBrains Mono",
        padding: "64px 80px",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 32,
          fontWeight: 600,
          color: colors.accent,
        }}
      >
        Ahmed
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: "auto",
          marginBottom: "auto",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: colors.accent }}>
          {label}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 12,
            fontSize: 80,
            fontWeight: 600,
            color: colors.text,
            letterSpacing: -2,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 28,
            lineHeight: 1.45,
            color: colors.muted,
          }}
        >
          {description}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          paddingTop: 28,
          borderTop: `2px solid ${colors.border}`,
          fontSize: 22,
          color: colors.muted,
        }}
      >
        {footerDot ? (
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              marginRight: 14,
              backgroundColor: colors.success,
            }}
          />
        ) : null}
        {footer}
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "JetBrains Mono", data: regular, weight: 400, style: "normal" },
        {
          name: "JetBrains Mono",
          data: semibold,
          weight: 600,
          style: "normal",
        },
      ],
    },
  );
}

/** Shortens text to roughly `max` characters on a word boundary. */
export function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max))}…`;
}
