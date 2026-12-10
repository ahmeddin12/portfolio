import { profile } from "@/content/data";
import { cn } from "@/lib/utils";

/** Shell prompt prefix, e.g. `ahmed@addis:~$`, optionally followed by a command. */
export function Prompt({
  command,
  className,
}: {
  command?: string;
  className?: string;
}) {
  return (
    <span className={cn("font-mono", className)}>
      <span className="text-accent">
        {profile.prompt.user}@{profile.prompt.host}
      </span>
      <span className="text-muted">:~$</span>
      {command ? <span className="text-text"> {command}</span> : null}
    </span>
  );
}
