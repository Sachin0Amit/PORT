"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

/** "g then key" jumps between pages, vim-style. */
const GOTO: Record<string, string> = {
  h: "/",
  b: "/about",
  r: "/record",
  s: "/skills",
  a: "/projects",
  c: "/contact",
};

function isTyping(target: HTMLElement | null) {
  return (
    target?.tagName === "INPUT" ||
    target?.tagName === "TEXTAREA" ||
    target?.tagName === "SELECT" ||
    target?.isContentEditable
  );
}

/**
 * Route-level behaviours that used to live on the single scroll page:
 *  - hash scrolling (`/skills#platforms`) after client navigation
 *  - `g` + letter page jumps
 */
export function RouteShortcuts() {
  const router = useRouter();
  const pathname = usePathname();

  // Scroll to #hash targets once a route has mounted.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const id = hash.slice(1);
    // wait for the page transition to lay content out
    const t = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        el.classList.add("section-flash");
        window.setTimeout(() => el.classList.remove("section-flash"), 1200);
      }
    }, 140);
    return () => window.clearTimeout(t);
  }, [pathname]);

  // g + letter navigation
  useEffect(() => {
    let armed = false;
    let armedAt = 0;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (isTyping(target) || e.metaKey || e.ctrlKey || e.altKey) {
        armed = false;
        return;
      }
      const key = e.key.toLowerCase();
      if (armed && GOTO[key]) {
        e.preventDefault();
        armed = false;
        router.push(GOTO[key]);
        return;
      }
      armed = key === "g" && performance.now() - armedAt > 50;
      if (armed) armedAt = performance.now();
      if (!armed) return;
      // disarm if the next key isn't a target within 1.2s
      window.setTimeout(() => {
        if (performance.now() - armedAt > 1150) armed = false;
      }, 1200);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return null;
}
