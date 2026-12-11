"use client";

import { LazyMotion, m } from "framer-motion";
import type { ReactNode } from "react";

// Animation features arrive in their own chunk, keeping the initial JS small.
const loadFeatures = () =>
  import("./reveal-features").then((module) => module.default);

/**
 * Gentle fade-up the first time the content scrolls into view.
 * Visible without animation for reduced motion (globals.css) and without
 * JavaScript (<noscript> rule in the root layout), via `data-reveal`.
 */
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <m.div
        data-reveal=""
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
