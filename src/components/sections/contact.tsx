import { ContactForm } from "@/components/contact/contact-form";
import { TerminalWindow } from "@/components/terminal/terminal-window";
import { Section } from "@/components/ui/section";
import { SocialIcon } from "@/components/ui/social-icon";
import { socialLinks } from "@/content/data";
import { isExternal } from "@/lib/utils";

export function Contact() {
  return (
    <Section id="contact" title="Get in touch">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="max-w-measure text-lg text-text">
            Have a project or a role in mind? Let&apos;s talk.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {socialLinks.map((link) => {
              const external = isExternal(link.href);
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-accent-dim text-accent"
                    >
                      <SocialIcon name={link.icon} size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-xs text-muted">
                        {link.label}
                      </span>
                      <span className="block font-mono text-sm break-all text-text transition-colors group-hover:text-accent">
                        {link.handle}
                      </span>
                    </span>
                    {external ? (
                      <span className="sr-only"> (opens in a new tab)</span>
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <TerminalWindow title="New message" bodyClassName="p-5 sm:p-8">
            <ContactForm />
          </TerminalWindow>
        </div>
      </div>
    </Section>
  );
}
