"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { playSound } from "@/hooks/use-sound";

/** Ink-stamp "back to top" button, appears after the first screen. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 16, rotate: -6 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          exit={{ opacity: 0, y: 16, rotate: -6 }}
          whileHover={{ rotate: 0, scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            playSound("click");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-[9800] flex h-14 w-14 flex-col items-center justify-center gap-0.5 rounded-full border-[1.5px] border-ink/60 bg-paper-2 font-mono text-[8px] uppercase tracking-[0.18em] text-ink shadow-[0_10px_24px_-16px_rgba(27,24,19,0.6)] md:bottom-8 md:right-8"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
