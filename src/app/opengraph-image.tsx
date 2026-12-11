import { profile } from "@/content/data";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${profile.name}, ${profile.role}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    command: "whoami",
    title: profile.name,
    subtitle: profile.role,
    description: profile.tagline,
    footer: `${profile.availability} · ${profile.location}`,
    footerDot: true,
  });
}
