import { profile, skillGroups, socialLinks } from "@/content/data";
import { siteUrl } from "@/lib/site";
import { isExternal } from "@/lib/utils";

const [city, country] = profile.location.split(",").map((part) => part.trim());

/** schema.org Person for the home page, built from data.ts. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.description,
  url: siteUrl,
  image: `${siteUrl}${profile.photo.src}`,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: city,
    addressCountry: country,
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.school },
  knowsLanguage: profile.spokenLanguages,
  knowsAbout: skillGroups
    .filter((group) => ["languages", "frontend", "backend"].includes(group.id))
    .flatMap((group) => group.items),
  sameAs: socialLinks
    .map((link) => link.href)
    .filter((href) => isExternal(href)),
};

/** JSON for a <script type="application/ld+json">, with `<` escaped. */
export function toJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
