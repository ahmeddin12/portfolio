"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently in view: the last one whose top
 * has passed 40% of the viewport, or the final one when scrolled to the end.
 * Pass an empty array to disable tracking.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    if (!key) return;
    const sectionIds = key.split(",");
    let frame = 0;

    const update = () => {
      frame = 0;
      const { innerHeight, scrollY } = window;
      const atBottom =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 4;

      let current: string | null = null;
      if (atBottom) {
        current = sectionIds[sectionIds.length - 1];
      } else {
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) {
            current = id;
          }
        }
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key]);

  return key ? active : null;
}
