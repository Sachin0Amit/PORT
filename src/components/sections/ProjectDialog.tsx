"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check, ArrowUpRight, FolderOpen } from "lucide-react";
import { playSound } from "@/hooks/use-sound";
import type { Profile } from "@/lib/portfolio-data";

type Project = Profile["projects"][number];

const ACCENT = {
  clay: "#a8441c",
  forest: "#1e4b38",
  ochre: "#96711f",
} as const;

/** Full project report: brief, features, metrics and stack. */
export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    playSound("open");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      playSound("close");
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9920] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-ink/35 backdrop-blur-[3px]"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 22, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden border border-ink/25 bg-paper-2 shadow-[0_40px_90px_-35px_rgba(27,24,19,0.6)]"
          >
            {/* header */}
            <div className="flex items-start justify-between gap-4 border-b border-ink/15 px-5 py-4 sm:px-7">
              <div className="flex items-start gap-3">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center border"
                  style={{ borderColor: ACCENT[project.accent], color: ACCENT[project.accent] }}
                >
                  <FolderOpen className="h-5 w-5" />
                </span>
                <div>
                  <div
                    className="font-mono text-[9px] uppercase tracking-[0.22em]"
                    style={{ color: ACCENT[project.accent] }}
                  >
                    {project.codename}
                  </div>
                  <h3 className="display-tight mt-1 text-xl sm:text-2xl">
                    {project.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close project"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink/20 text-ink-2 transition-colors hover:border-ink/45 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* body */}
            <div className="overflow-y-auto p-5 sm:p-7">
              <div className="grid gap-6 md:grid-cols-[1.15fr_1fr]">
                <div>
                  <div className="corner-marks relative border border-ink/20 bg-paper p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="w-full border border-ink/15 duotone"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-ink-3">
                    <span>
                      Status ·{" "}
                      <span style={{ color: ACCENT[project.accent] }}>
                        {project.status}
                      </span>
                    </span>
                    <span>{project.progress}% built</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-ink/10">
                    <div
                      className="h-full"
                      style={{
                        width: `${project.progress}%`,
                        background: ACCENT[project.accent],
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="kicker text-[9px] text-ink-3">Brief</div>
                    <p className="pretty mt-2 text-sm leading-relaxed text-ink-2">
                      {project.longDescription}
                    </p>
                  </div>

                  <div>
                    <div className="kicker mb-2 text-[9px] text-ink-3">
                      Measurements
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="border border-ink/15 bg-paper p-2.5"
                        >
                          <div className="font-display text-lg leading-none">
                            {m.value}
                          </div>
                          <div className="mt-1 font-mono text-[7px] uppercase tracking-[0.12em] text-ink-3">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-6 border-t border-ink/15 pt-5 sm:grid-cols-2">
                <div>
                  <div className="kicker mb-2 text-[9px] text-ink-3">Features</div>
                  <ul className="space-y-2">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-ink-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: ACCENT[project.accent] }}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="kicker mb-2 text-[9px] text-ink-3">Stack</div>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-ink/20 bg-paper px-2.5 py-1 font-mono text-[10px] text-ink-2"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* footer */}
            <div className="flex items-center justify-between border-t border-ink/15 px-5 py-3 sm:px-7">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-3">
                Field note {project.glyph} · Filed by the author
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-clay">
                Read again
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
