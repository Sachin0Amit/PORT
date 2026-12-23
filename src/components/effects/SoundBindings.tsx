"use client";

import { useEffect } from "react";
import { playSound, useSoundUnlock } from "@/hooks/use-sound";

const HOVER_SELECTOR =
  "a, button, [role='button'], summary, [data-sound]";

/**
 * Global sound bindings: a soft tick on hover for interactive elements and
 * a click tone on activation. Interface sounds are permanent — there is no
 * on/off control anywhere on the site.
 */
export function SoundBindings() {
  useSoundUnlock();

  useEffect(() => {
    let lastHover = 0;

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest(HOVER_SELECTOR)) return;
      const now = performance.now();
      if (now - lastHover < 70) return;
      lastHover = now;
      playSound("hover");
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest(HOVER_SELECTOR)) return;
      playSound("click");
    };

    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("click", onClick, { passive: true });
    return () => {
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
