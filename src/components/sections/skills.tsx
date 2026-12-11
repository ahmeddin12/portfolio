import { Section } from "@/components/ui/section";
import { TechChipList } from "@/components/ui/tech";
import { skillGroups } from "@/content/data";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <ul className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <li
            key={group.id}
            className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
          >
            <h3 className="text-base text-text">{group.title}</h3>
            <TechChipList names={group.items} className="mt-4" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
