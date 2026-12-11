import { profile } from "@/content/data";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${profile.name}, ${profile.role}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    label: profile.role,
    title: profile.name,
    description: profile.description,
    footer: `${profile.availability} · ${profile.location}`,
    footerDot: true,
  });
}
