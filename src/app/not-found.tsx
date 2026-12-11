import { ArrowLeft, FolderGit2 } from "lucide-react";
import type { Metadata } from "next";
import { Cursor } from "@/components/terminal/cursor";
import { Prompt } from "@/components/terminal/prompt";
import { TerminalWindow } from "@/components/terminal/terminal-window";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="relative isolate">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(50%_60%_at_50%_0%,rgb(245_158_11/0.1),transparent)]"
      />
      <Container className="py-16 sm:py-24">
        <TerminalWindow
          title="bash"
          className="mx-auto max-w-2xl"
          bodyClassName="p-6 sm:p-10"
        >
          <p aria-hidden="true" className="font-mono text-sm sm:text-base">
            <Prompt command="page" />
          </p>
          <h1 className="mt-3 text-2xl text-danger sm:text-3xl">
            <span className="sr-only">Page not found. </span>
            bash: page: command not found
          </h1>
          <p className="mt-6 max-w-measure text-text">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
          <p aria-hidden="true" className="mt-8 font-mono text-sm sm:text-base">
            <Prompt />
            <Cursor />
          </p>
        </TerminalWindow>

        <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to home
          </ButtonLink>
          <ButtonLink href="/#projects" variant="secondary">
            <FolderGit2 size={16} aria-hidden="true" />
            View projects
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
