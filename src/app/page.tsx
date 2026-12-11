import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Work } from "@/components/sections/work";
import { IconSprite } from "@/components/ui/icon-sprite";
import { platformIcons } from "@/components/ui/platform-badges";
import { techIcons } from "@/components/ui/tech";
import { projects, skillGroups } from "@/content/data";
import { personJsonLd, toJsonLd } from "@/lib/json-ld";

// Every logo the skill and project chips on this page use, defined once.
const spriteIcons = [
  ...techIcons(skillGroups.flatMap((group) => group.items)),
  ...techIcons(projects.flatMap((project) => project.stack)),
  ...platformIcons(projects.flatMap((project) => project.platforms)),
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(personJsonLd) }}
      />
      <IconSprite icons={spriteIcons} />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Work />
      <Contact />
    </>
  );
}
