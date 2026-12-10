import {
  Braces,
  Code2,
  Database,
  type LucideIcon,
  Monitor,
  Plug,
  Server,
  Wrench,
} from "lucide-react";
import { FlagTag } from "@/components/ui/flag-tag";
import { Section } from "@/components/ui/section";
import { skillGroups } from "@/content/data";

// Icon per skill group id; new groups fall back to a generic icon.
const groupIcons: Record<string, LucideIcon> = {
  languages: Code2,
  frontend: Monitor,
  backend: Server,
  databases: Database,
  devops: Wrench,
  integrations: Plug,
};

export function Skills() {
  return (
    <Section id="skills" command="cat skills.json" title="Skills">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = groupIcons[group.id] ?? Braces;
          return (
            <li
              key={group.id}
              className="rounded-xl border border-border bg-surface p-5 sm:p-6"
            >
              <h3 className="flex items-center gap-3 text-base text-text">
                <span
                  aria-hidden="true"
                  className="inline-flex size-8 items-center justify-center rounded-md bg-accent-dim text-accent"
                >
                  <Icon size={16} />
                </span>
                {group.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="max-w-full">
                    <FlagTag label={item} />
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
