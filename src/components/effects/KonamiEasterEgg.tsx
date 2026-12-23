"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { playSound } from "@/hooks/use-sound";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

interface Plane {
  id: number;
  y: number;
  delay: number;
  duration: number;
  scale: number;
  spin: number;
}

/**
 * Konami-code easter egg: ↑↑↓↓←→←→ B A releases a fleet of paper planes
 * that glide across the page, each carrying the same telegram. Also exposes
 * `window.__summonPlanes()` for manual triggering.
 */
export function KonamiEasterEgg() {
  const [active, setActive] = useState(false);
  const [fleetId, setFleetId] = useState(0);
  const [planes, setPlanes] = useState<Plane[]>([]);

  const summon = useCallback(() => {
    playSound("success");
    setActive(true);
    const fleet: Plane[] = Array.from({ length: 7 }, (_, i) => ({
      id: Date.now() + i,
      y: 12 + Math.random() * 66,
      delay: i * 0.28,
      duration: 5 + Math.random() * 2.5,
      scale: 0.7 + Math.random() * 0.55,
      spin: -6 + Math.random() * 12,
    }));
    setPlanes(fleet);
    setFleetId((v) => v + 1);
    window.setTimeout(() => setActive(false), 7600);
  }, []);

  useEffect(() => {
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const expected = KONAMI[pos];
      const key = e.key;
      const match =
        key === expected ||
        (expected === "b" && key.toLowerCase() === "b") ||
        (expected === "a" && key.toLowerCase() === "a");
      if (match) {
        pos++;
        if (pos === KONAMI.length) {
          pos = 0;
          summon();
        }
      } else {
        pos = key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKey);
    (window as unknown as { __summonPlanes?: () => void }).__summonPlanes =
      summon;
    return () => {
      window.removeEventListener("keydown", onKey);
      delete (window as unknown as { __summonPlanes?: () => void })
        .__summonPlanes;
    };
  }, [summon]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={`fleet-${fleetId}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none fixed inset-0 z-[9930] overflow-hidden"
          aria-hidden="true"
        >
          {planes.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: "-12vw", y: `${p.y}vh`, rotate: p.spin }}
              animate={{
                x: "112vw",
                y: [`${p.y}vh`, `${p.y - 3.5}vh`, `${p.y}vh`],
                rotate: [p.spin, p.spin + 4, p.spin],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: "easeInOut",
                y: { duration: p.duration / 3, repeat: Infinity, repeatType: "reverse" },
                rotate: { duration: p.duration / 3, repeat: Infinity, repeatType: "reverse" },
              }}
              style={{ scale: p.scale }}
              className="absolute"
            >
              <PaperPlane />
            </motion.div>
          ))}

          {/* Telegram */}
          <motion.div
            initial={{ opacity: 0, y: 18, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: -1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-1/2 w-[min(92vw,420px)] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="corner-marks relative border border-ink/30 bg-paper-2 px-8 py-7 text-center shadow-[0_30px_70px_-30px_rgba(27,24,19,0.6)]">
              <div className="kicker text-clay">Incoming telegram</div>
              <div className="display-italic mt-3 text-3xl text-ink sm:text-4xl">
                We come in peace
              </div>
              <div className="mt-4 font-mono text-[9px] uppercase tracking-[0.22em] text-ink-3">
                ↑ ↑ ↓ ↓ ← → ← → B A
              </div>
              <div className="mx-auto mt-4 h-px w-16 bg-ink/25" />
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-ink-3">
                Filed by the paper fleet
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PaperPlane() {
  return (
    <svg
      width="72"
      height="44"
      viewBox="0 0 72 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 22 L68 4 L44 40 L34 26 Z"
        fill="#faf6ec"
        stroke="#1b1813"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M68 4 L34 26"
        stroke="#1b1813"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M34 26 L33 38 L39 31"
        fill="#f3eddf"
        stroke="#1b1813"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M2 22 L34 26" stroke="#1b1813" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}
