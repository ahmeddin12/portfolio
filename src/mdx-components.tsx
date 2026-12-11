import { ArrowUpRight } from "lucide-react";
import type { MDXComponents } from "mdx/types";
import {
  type ComponentPropsWithoutRef,
  isValidElement,
  type ReactNode,
} from "react";
import { DataTable } from "@/components/mdx/data-table";
import { Diagram } from "@/components/mdx/diagram";
import { Screenshot } from "@/components/mdx/screenshot";
import { Todo } from "@/components/mdx/todo";
import { isExternal } from "@/lib/utils";

/** Text inside a fenced code block (`<pre><code>text</code></pre>`), minus the trailing newline. */
function codeBlockText(children: ReactNode) {
  const content = isValidElement<{ children?: ReactNode }>(children)
    ? children.props.children
    : children;
  return typeof content === "string" ? content.replace(/\n$/, "") : content;
}

/** "Key features" → "key-features", so sections can be linked to. */
function headingId(children: ReactNode) {
  return typeof children === "string"
    ? children
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
    : undefined;
}

function MdxLink({
  href = "",
  children,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  const external = isExternal(href);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent-hover"
      {...props}
    >
      {children}
      {external ? (
        <>
          <ArrowUpRight
            aria-hidden="true"
            className="ml-0.5 inline size-3.5 align-[-0.1em]"
          />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      ) : null}
    </a>
  );
}

// Typography for case-study MDX, plus the custom components MDX files can
// use without importing them: <Todo>, <Screenshot>, <Diagram>, <DataTable>.
const components: MDXComponents = {
  h2: ({ children }) => (
    <h2
      id={headingId(children)}
      className="mt-16 mb-5 flex items-baseline gap-3 text-2xl text-text first:mt-0 sm:text-3xl"
    >
      <span aria-hidden="true" className="text-lg text-accent">
        ##
      </span>
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-10 mb-3 text-lg text-text sm:text-xl">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="mt-4 max-w-measure text-text">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-4 max-w-measure list-['+__'] space-y-2 pl-6 marker:font-mono marker:text-accent">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-4 max-w-measure list-decimal space-y-2 pl-6 marker:font-mono marker:text-muted">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  a: MdxLink,
  strong: ({ children }) => (
    <strong className="font-semibold text-text">{children}</strong>
  ),
  code: ({ children }) => (
    <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.875em] text-accent-hover">
      {children}
    </code>
  ),
  // Fenced code blocks (also used for <Diagram> art). Renders the raw text
  // so the inline `code` styling above doesn't apply inside blocks.
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-xl border border-border bg-surface p-4 font-mono text-[0.7rem] leading-[1.35] text-text [font-variant-ligatures:none] sm:text-sm">
      {codeBlockText(children)}
    </pre>
  ),
  hr: () => <hr className="my-12 border-border" />,
  Todo,
  Screenshot,
  Diagram,
  DataTable,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
