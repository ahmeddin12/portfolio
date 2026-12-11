import {
  Box,
  Cloud,
  Code,
  CreditCard,
  Database,
  KeyRound,
  Layers,
  Plug,
  Server,
  Webhook,
  Workflow,
} from "lucide-react";
import {
  SiBootstrap,
  SiCplusplus,
  SiCpanel,
  SiCss,
  SiDjango,
  SiDocker,
  SiExpo,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiSocketdotio,
  SiSwagger,
  SiTailwindcss,
  SiTelegram,
  SiTurborepo,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { type AnyIcon, SpriteIcon } from "@/components/ui/icon-sprite";
import { cn, cssVars } from "@/lib/utils";

interface Tech {
  icon: AnyIcon;
  /**
   * Brand colour shown on hover. Left out when the brand colour is under
   * 3:1 contrast on the chip background (e.g. black logos); those use amber.
   */
  color?: string;
}

/** Icon and hover colour per skill / stack name used in data.ts. */
const techs: Record<string, Tech> = {
  // Languages
  JavaScript: { icon: SiJavascript, color: "#f7df1e" },
  TypeScript: { icon: SiTypescript, color: "#3178c6" },
  PHP: { icon: SiPhp, color: "#777bb4" },
  Python: { icon: SiPython, color: "#3776ab" },
  SQL: { icon: Database },
  "C++": { icon: SiCplusplus },
  // Frontend
  React: { icon: SiReact, color: "#61dafb" },
  "Next.js": { icon: SiNextdotjs },
  "React Native": { icon: SiReact, color: "#61dafb" },
  Expo: { icon: SiExpo },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06b6d4" },
  Redux: { icon: SiRedux },
  Zustand: { icon: Box },
  "React Query": { icon: SiReactquery, color: "#ff4154" },
  Bootstrap: { icon: SiBootstrap, color: "#7952b3" },
  Vite: { icon: SiVite, color: "#646cff" },
  HTML5: { icon: SiHtml5, color: "#e34f26" },
  CSS3: { icon: SiCss },
  // Backend
  NestJS: { icon: SiNestjs, color: "#e0234e" },
  "Node.js": { icon: SiNodedotjs, color: "#5fa04e" },
  Laravel: { icon: SiLaravel, color: "#ff2d20" },
  Django: { icon: SiDjango },
  "REST APIs": { icon: Webhook },
  "JWT & OAuth": { icon: KeyRound },
  "WebSockets (Socket.io)": { icon: SiSocketdotio },
  "Background jobs & queues": { icon: Layers },
  "Swagger/OpenAPI": { icon: SiSwagger, color: "#85ea2d" },
  Inngest: { icon: Workflow },
  // Databases
  PostgreSQL: { icon: SiPostgresql, color: "#4169e1" },
  MySQL: { icon: SiMysql, color: "#4479a1" },
  MongoDB: { icon: SiMongodb, color: "#47a248" },
  Redis: { icon: SiRedis, color: "#ff4438" },
  Prisma: { icon: SiPrisma },
  Eloquent: { icon: SiLaravel, color: "#ff2d20" },
  "Django ORM": { icon: SiDjango },
  // DevOps & tools
  Docker: { icon: SiDocker, color: "#2496ed" },
  Nginx: { icon: SiNginx, color: "#009639" },
  Turborepo: { icon: SiTurborepo, color: "#ef4444" },
  "AWS S3": { icon: Cloud },
  "VPS & server management": { icon: Server },
  cPanel: { icon: SiCpanel, color: "#ff6c2c" },
  Git: { icon: SiGit, color: "#f05032" },
  GitHub: { icon: SiGithub },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088ff" },
  Postman: { icon: SiPostman, color: "#ff6c37" },
  // Integrations
  "Telegram Bots & Mini Apps": { icon: SiTelegram, color: "#26a5e4" },
  "Telegram Bot API": { icon: SiTelegram, color: "#26a5e4" },
  "Payment gateways (Chapa, Telebirr)": { icon: CreditCard },
  "Third-party REST APIs": { icon: Plug },
};

/** Looks up a name, ignoring a trailing version ("Laravel 10" → "Laravel"). */
function getTech(name: string): Tech {
  return (
    techs[name] ?? techs[name.replace(/\s+\d+(\.\d+)*$/, "")] ?? { icon: Code }
  );
}

/** Icons for a list of names, for the page's <IconSprite>. */
export function techIcons(names: string[]) {
  return names.map((name) => getTech(name).icon);
}

/**
 * A skill or stack item: icon + name in a pill. The icon is muted grey and
 * takes the brand colour (or amber) when the chip is hovered.
 */
export function TechChip({ name }: { name: string }) {
  const { icon, color } = getTech(name);

  return (
    <span
      style={cssVars({ "--brand": color ?? "var(--accent)" })}
      className="group/chip inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs leading-snug text-text"
    >
      <SpriteIcon
        icon={icon}
        size={14}
        className="shrink-0 text-muted transition-colors duration-200 group-hover/chip:text-(--brand)"
      />
      {name}
    </span>
  );
}

/** A wrapping list of tech chips, e.g. a skill group or a project's stack. */
export function TechChipList({
  names,
  className,
}: {
  names: string[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {names.map((name) => (
        <li key={name} className="max-w-full">
          <TechChip name={name} />
        </li>
      ))}
    </ul>
  );
}
