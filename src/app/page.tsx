import { About } from "@/components/sections/about";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Section } from "@/components/ui/section";

// Placeholders until phases 3 and 5 build these sections.
const upcoming = [
  { id: "experience", command: "git log --career", title: "Experience" },
  { id: "projects", command: "ls ~/projects", title: "Projects" },
  { id: "contact", command: "./contact.sh", title: "Contact" },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      {upcoming.map((section) => (
        <Section key={section.id} {...section}>
          <p className="font-mono text-sm text-muted">{"// coming soon"}</p>
        </Section>
      ))}
    </>
  );
}
