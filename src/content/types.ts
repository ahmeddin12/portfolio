/**
 * Shapes for everything in `data.ts`.
 *
 * Strings marked "rich text" may contain inline links written as
 * markdown: `Built [Beleqet Pay](https://beleqetpay.com), a payment rail`.
 */

export type SocialIcon = "github" | "linkedin" | "email";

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
  label: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  workPreference: string;
  email: string;
  cvPath: string;
  photo: { src: string; alt: string };
  /** Used in the terminal prompt: `user@host:~$` */
  prompt: { user: string; host: string };
  copyright: string;
  /** For search engines (JSON-LD): university attended. */
  school: string;
  /** For search engines (JSON-LD). */
  spokenLanguages: string[];
}

export interface Fact {
  key: string;
  value: string;
}

export interface About {
  /** One string per paragraph. */
  bio: string[];
  facts: Fact[];
}

export interface SkillGroup {
  /** Used as the JSON key in the skills section, e.g. `"frontend"`. */
  id: string;
  title: string;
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

export interface ProjectLink {
  kind: "github" | "live";
  label: string;
  href: string;
}

export interface Project {
  /** URL slug; for case studies it must match `src/content/projects/<slug>.mdx`. */
  slug: string;
  name: string;
  /** One-line description for cards. */
  summary: string;
  stack: string[];
  featured: boolean;
  hasCaseStudy: boolean;
  links: ProjectLink[];
  /** Small honest label, e.g. "team project" or "learning project". */
  badge?: string;
  /** Context line, e.g. which company the work was done at. */
  context?: string;
  /** Key points shown on featured cards. Rich text. */
  highlights?: string[];
  /** Prominent note at the top of the case study page. */
  notice?: string;
}
