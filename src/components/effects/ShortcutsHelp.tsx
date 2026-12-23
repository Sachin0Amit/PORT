"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { playSound } from "@/hooks/use-sound";

const GROUPS = [
  {
    label: "Navigation",
    shortcuts: [
      { keys: ["?"], desc: "Toggle this card" },
      { keys: ["Esc"], desc: "Close any panel" },
      { keys: ["G", "H"], desc: "Go to Home" },
      { keys: ["G", "B"], desc: "Go to About" },
      { keys: ["G", "R"], desc: "Go to Record" },
      { keys: ["G", "S"], desc: "Go to Skills" },
      { keys: ["G", "A"], desc: "Go to Projects" },
      { keys: ["G", "C"], desc: "Go to Contact" },
    ],
  },
  {
    label: "Easter egg",
    shortcuts: [
      {
        keys: ["↑", "↑", "↓", "↓", "←", "→", "←", "→", "B", "A"],
        desc: "Summon the paper fleet",
      },
    ],
  },
  {
    label: "Page",
    shortcuts: [
      { keys: ["Tab"], desc: "Move through links" },
      { keys: ["Space"], desc: "Scroll one screen" },
    ],
  },
];

/** "?" toggles this keybinding card. */
export function ShortcutsHelp() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "?" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement;
        if (
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable
        ) {
          return;
        }
        e.preventDefault();
        setOpen((v) => {
          const next = !v;
          playSound(next ? "open" : "close");
          return next;
        });
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9940] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-ink/30 backdrop-blur-[3px]"
            onClick={() => setOpen(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Keyboard shortcuts"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg border border-ink/25 bg-paper-2 p-6 shadow-[0_30px_80px_-30px_rgba(27,24,19,0.55)] sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <div className="kicker text-clay">Reference card</div>
                <h3 className="display-tight mt-2 text-3xl">Keybindings</h3>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center border border-ink/20 text-ink-2 transition-colors hover:border-ink/45 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5">
              {GROUPS.map((g) => (
                <div key={g.label}>
                  <div className="kicker mb-2 text-[9px] text-ink-3">
                    {g.label}
                  </div>
                  <ul className="divide-y divide-ink/10 border-y border-ink/10">
                    {g.shortcuts.map((s) => (
                      <li
                        key={s.desc}
                        className="flex items-center justify-between gap-4 py-2"
                      >
                        <span className="text-sm text-ink-2">{s.desc}</span>
                        <span className="flex shrink-0 items-center gap-1">
                          {s.keys.map((k, i) => (
                            <kbd
                              key={`${k}-${i}`}
                              className="border border-ink/25 bg-paper px-1.5 py-0.5 font-mono text-[10px] text-ink"
                            >
                              {k}
                            </kbd>
                          ))}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.2em] text-ink-3">
              Press ? again to close
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
