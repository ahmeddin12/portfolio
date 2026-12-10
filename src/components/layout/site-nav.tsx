"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Prompt } from "@/components/terminal/prompt";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";
import { navLinks, profile } from "@/content/data";
import { useActiveSection } from "@/lib/use-active-section";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.map((link) => link.id);

/**
 * On the home page, plain `#id` anchors give native smooth scrolling.
 * Elsewhere, `next/link` to `/#id` navigates home and then jumps to the section.
 */
function SectionLink({
  id,
  isHome,
  ...props
}: {
  id: string;
  isHome: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  "aria-current"?: "true";
}) {
  return isHome ? (
    <a href={`#${id}`} {...props} />
  ) : (
    <Link href={`/#${id}`} {...props} />
  );
}

export function SiteNav() {
  const isHome = usePathname() === "/";
  const activeId = useActiveSection(isHome ? sectionIds : []);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Mobile menu: lock page scroll, trap focus, close on Escape.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    if (!panel || !toggle) return;

    panel.querySelector<HTMLElement>("a[href]")?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const items = [
        toggle,
        ...panel.querySelectorAll<HTMLElement>("a[href], button"),
      ];
      const index = items.indexOf(document.activeElement as HTMLElement);
      const last = items.length - 1;

      if (event.shiftKey && index <= 0) {
        event.preventDefault();
        items[last].focus();
      } else if (!event.shiftKey && (index === last || index === -1)) {
        event.preventDefault();
        items[0].focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the mobile menu if the viewport grows to desktop width.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 h-(--nav-height) border-b border-border/70 bg-bg/80 backdrop-blur-md">
        <Container className="flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            onClick={close}
            aria-label={`${profile.name}, home`}
            className="font-mono text-base font-semibold text-text transition-colors hover:text-accent-hover"
          >
            <span className="text-accent">~</span>/ahmed
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <SectionLink
                      id={link.id}
                      isHome={isHome}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "rounded-md px-3 py-2 font-mono text-sm transition-colors",
                        isActive
                          ? "bg-accent-dim text-accent"
                          : "text-muted hover:text-text",
                      )}
                    >
                      {link.label}
                    </SectionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* Wrapper owns visibility: `hidden` can't override the button's own display. */}
            <div className="hidden sm:block">
              <ButtonLink
                href={profile.cvPath}
                target="_blank"
                variant="secondary"
                size="sm"
              >
                <Download size={16} aria-hidden="true" />
                Download CV
              </ButtonLink>
            </div>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center rounded-md border border-border text-text transition-colors hover:border-accent hover:text-accent md:hidden"
            >
              {open ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>
      </header>

      {/* Sibling of <header>: its backdrop-filter would trap a fixed child. */}
      <div
        ref={panelRef}
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-(--nav-height) bottom-0 z-40 animate-menu-in overflow-y-auto bg-bg md:hidden"
      >
        <Container className="flex min-h-full flex-col py-8">
          <p className="text-sm">
            <Prompt command="ls ~/sections" />
          </p>
          <nav aria-label="Mobile" className="mt-6">
            <ul className="divide-y divide-border border-y border-border">
              {navLinks.map((link, index) => (
                <li key={link.id}>
                  <SectionLink
                    id={link.id}
                    isHome={isHome}
                    onClick={close}
                    aria-current={activeId === link.id ? "true" : undefined}
                    className="group flex items-baseline gap-4 py-4 font-mono text-2xl text-text transition-colors hover:text-accent aria-[current]:text-accent"
                  >
                    <span className="text-sm text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="text-muted group-hover:text-accent">
                        ./
                      </span>
                      {link.label.toLowerCase()}
                    </span>
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <ButtonLink
            href={profile.cvPath}
            target="_blank"
            onClick={close}
            className="mt-8 w-full"
          >
            <Download size={16} aria-hidden="true" />
            Download CV
          </ButtonLink>

          <SocialLinks className="mt-6" />

          <p className="mt-auto pt-10 font-mono text-xs text-muted">
            # press esc to close
          </p>
        </Container>
      </div>
    </>
  );
}
