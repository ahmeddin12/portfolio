import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/data";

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
  surface: "#131315",
  surface2: "#1b1b1e",
  border: "#2a2a2e",
  text: "#e7e5e4",
  muted: "#a8a29e",
  accent: "#f59e0b",
  success: "#22c55e",
};

interface OgImageOptions {
  /** Shell command after the prompt, e.g. `whoami`. */
  command: string;
  title: string;
  subtitle?: string;
  description: string;
  /** Small line at the bottom, e.g. tags or the availability status. */
  footer: string;
  /** Show the green "available" dot before the footer. */
  footerDot?: boolean;
}

/** Branded 1200×630 social image: a terminal window on the site's palette. */
export async function renderOgImage({
  command,
  title,
  subtitle,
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
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.bg,
        backgroundImage:
          "radial-gradient(circle at 50% 0%, rgba(245,158,11,0.18), transparent 60%)",
        fontFamily: "JetBrains Mono",
        padding: 56,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          backgroundColor: colors.surface,
          border: `2px solid ${colors.border}`,
          borderRadius: 24,
          overflow: "hidden",
        }}
      >
        {/* Title bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: 64,
            padding: "0 28px",
            backgroundColor: colors.surface2,
            borderBottom: `2px solid ${colors.border}`,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
              <div
                key={color}
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  backgroundColor: color,
                }}
              />
            ))}
          </div>
          <div
            style={{
              display: "flex",
              flex: 1,
              justifyContent: "center",
              marginRight: 78,
              color: colors.muted,
              fontSize: 22,
            }}
          >
            {`${profile.prompt.user}@${profile.prompt.host}: ~`}
          </div>
        </div>

        {/* Body */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            padding: "40px 56px",
          }}
        >
          <div style={{ display: "flex", fontSize: 28 }}>
            <span style={{ color: colors.accent }}>
              {`${profile.prompt.user}@${profile.prompt.host}`}
            </span>
            <span style={{ color: colors.muted }}>:~$</span>
            <span style={{ color: colors.text, marginLeft: 14 }}>
              {command}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 32,
              fontSize: 76,
              fontWeight: 600,
              color: colors.text,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                display: "flex",
                marginTop: 8,
                fontSize: 34,
                color: colors.accent,
              }}
            >
              {subtitle}
            </div>
          ) : null}
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 26,
              lineHeight: 1.45,
              color: colors.muted,
            }}
          >
            {description}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: "auto",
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
        </div>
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
