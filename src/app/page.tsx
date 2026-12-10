import { Prompt } from "@/components/terminal/prompt";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { profile } from "@/content/data";

// Phase 1 skeleton: real section content arrives in phases 2, 3 and 5.
const sections = [
  { id: "about", command: "cat about.md", title: "About" },
  { id: "skills", command: "cat skills.json", title: "Skills" },
  { id: "experience", command: "git log --career", title: "Experience" },
  { id: "projects", command: "ls ~/projects", title: "Projects" },
  { id: "contact", command: "./contact.sh", title: "Contact" },
];

export default function HomePage() {
  return (
    <>
      <section className="py-24 sm:py-32">
        <Container>
          <p className="text-sm">
            <Prompt command="whoami" />
          </p>
          <h1 className="mt-4 text-4xl text-text sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-mono text-lg text-accent">{profile.role}</p>
          <p className="mt-6 max-w-measure text-muted">{profile.tagline}</p>
        </Container>
      </section>

      {sections.map((section) => (
        <Section key={section.id} {...section}>
          <p className="font-mono text-sm text-muted">{"// coming soon"}</p>
        </Section>
      ))}
    </>
  );
}
