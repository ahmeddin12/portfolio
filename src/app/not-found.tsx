import { ArrowLeft, FolderGit2 } from "lucide-react";
import type { Metadata } from "next";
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
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(50%_60%_at_30%_0%,rgb(245_158_11/0.1),transparent)]"
      />
      <Container className="py-20 sm:py-32">
        <p className="font-mono text-sm font-medium text-accent">
          404 · Not found
        </p>
        <h1 className="mt-4 text-4xl text-text sm:text-6xl">Page not found</h1>
        <p className="mt-6 max-w-measure text-lg text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to home
          </ButtonLink>
          <ButtonLink href="/#work" variant="secondary">
            <FolderGit2 size={16} aria-hidden="true" />
            View projects
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
