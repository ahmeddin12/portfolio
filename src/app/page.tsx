import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Section } from "@/components/ui/section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      {/* Placeholder until phase 5 builds the contact form. */}
      <Section id="contact" command="./contact.sh" title="Contact">
        <p className="font-mono text-sm text-muted">{"// coming soon"}</p>
      </Section>
    </>
  );
}
