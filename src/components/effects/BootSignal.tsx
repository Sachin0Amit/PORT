"use client";

import { useEffect } from "react";

/**
 * Safety net against permanently-hidden content.
 *
 * The inline script in the root layout adds `html.js` immediately (so
 * reveal animations can hide elements before paint) and starts a timer
 * that removes the class again if the React app never boots — e.g. a
 * blocked or 404ing JS chunk after a dev-server rebuild. When that
 * happens, the `html:not(.js)` CSS fallbacks in globals.css force all
 * SSR'd content back to visible, so the page is never left blank.
 *
 * This component runs once the app has actually hydrated: it cancels
 * the timer and (re-)asserts the `js` class in case the timer already
 * fired during a slow first compile.
 */
export function BootSignal() {
  useEffect(() => {
    const w = window as unknown as { __bootTimer?: ReturnType<typeof setTimeout> };
    if (w.__bootTimer) {
      clearTimeout(w.__bootTimer);
      w.__bootTimer = undefined;
    }
    document.documentElement.classList.add("js", "booted");
  }, []);
  return null;
}
