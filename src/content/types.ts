/**
 * Shapes for everything in `data.ts`.
 *
 * Strings marked "rich text" may contain inline links written as
 * markdown: `Built [Beleqet Pay](https://beleqetpay.com), a payment rail`.
 */

export type SocialIcon = "github" | "linkedin" | "x" | "telegram" | "email";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
  /** Short text shown next to the icon where there is room, e.g. the handle. */
  handle: string;
}

export interface NavLink {
  /** Must match the `id` of a section on the home page. */
  id: string;
  /** Also used for the section's numbered label, e.g. `04 · Work`. */
  label: string;
}

export interface Profile {
  name: string;
  role: string;
  /** Large one-line statement under the name in the hero. */
  headline: string;
  /** Supporting sentence under the headline. */
  tagline: string;
  /** Meta description and social card text. */
  description: string;
  location: string;
  availability: string;
  workPreference: string;
  email: string;
  cvPath: string;
  photo: { src: string; alt: string };
  copyright: string;
  /** For search engines (JSON-LD): university attended. */
  school: string;
  /** For search engines (JSON-LD). */
  spokenLanguages: string[];
}

export interface Fact {
  label: string;
  value: string;
}

/** Icons for the "What I build" chips in the About section. */
export type BuildIcon = "web" | "mobile" | "telegram" | "automation";

export interface About {
  /** One string per paragraph. */
  bio: string[];
  builds: { label: string; icon: BuildIcon }[];
  facts: Fact[];
}

export interface SkillGroup {
  id: string;
  title: string;
  /** Names must match an entry in `components/ui/tech.tsx` to get an icon. */
  items: string[];
}

export interface Role {
  company: string;
  title: string;
  location: string;
  start: string;
  end: string;
  /** Rich text: inline `[label](url)` links open in a new tab. */
  bullets: string[];
}

export type Platform = "web" | "android" | "ios" | "telegram";

export interface ProjectLink {
  kind: "live" | "github";
  href: string;
}

export interface Project {
  /** Used for ids and the image folder: `public/images/projects/<slug>/`. */
  slug: string;
  name: string;
  description: string;
  /**
   * flagship: large alternating row with highlights.
   * card: grid card with a screenshot.
   * compact: grid card without a screenshot.
   */
  layout: "flagship" | "card" | "compact";
  /** Flagship rows only. */
  highlights?: string[];
  stack: string[];
  platforms: Platform[];
  /** Shown in this order: live site first, then GitHub. */
  links: ProjectLink[];
  /** Slug of the case study this project links to, if any. */
  caseStudy?: string;
  /** Small honest label, e.g. "learning project". */
  badge?: string;
  /** Text in the browser frame's address bar. Defaults to the live site's domain. */
  frameLabel?: string;
  /** Alt text when the cover isn't the product's homepage. */
  coverAlt?: string;
  /** CSS object-position for the cover inside its 16:10 frame. Default: top. */
  coverPosition?: string;
}

export interface CaseStudyLink {
  kind: "live" | "github";
  label: string;
  href: string;
}

export interface CaseStudy {
  /** URL slug; must match `src/content/projects/<slug>.mdx`. */
  slug: string;
  name: string;
  /** Intro under the title, also the page's meta description. */
  summary: string;
  stack: string[];
  links: CaseStudyLink[];
  /** Small honest label, e.g. "team project". */
  badge?: string;
  /** Context line, e.g. which company the work was done at. */
  context?: string;
  /** Prominent note at the top of the page. */
  notice?: string;
}
