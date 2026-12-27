"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxBreakProps {
  title: string;
  subtitle: string;
  plate: string;
}

/** Full-bleed interlude between chapters, with a slowly drifting contour plate. */
export function ParallaxBreak({ title, subtitle, plate }: ParallaxBreakProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <section className="relative overflow-hidden border-y border-ink/20 bg-paper-3">
      <div ref={ref} className="relative">
        <motion.div
          style={{ y }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
        >
          <ContourField />
        </motion.div>

        <div className="paper-grid pointer-events-none absolute inset-0 opacity-40" />

        <motion.div
          style={{ y: yText }}
          className="relative mx-auto max-w-4xl px-6 py-24 text-center sm:py-32"
        >
          <div className="kicker text-clay">Plate {plate}</div>
          <h2 className="display-tight mt-5 text-3xl leading-[1.05] text-ink sm:text-5xl">
            {title}
          </h2>
          <p className="pretty mx-auto mt-5 max-w-xl font-sans text-sm leading-relaxed text-ink-2">
            {subtitle}
          </p>
          <div className="mt-6 flex justify-center" aria-hidden="true">
            <svg
              viewBox="0 0 64 24"
              className="h-5 w-16 text-clay"
              fill="none"
              stroke="currentColor"
            >
              <line x1="2" y1="12" x2="22" y2="12" strokeWidth="1" />
              <rect
                x="28"
                y="7"
                width="10"
                height="10"
                transform="rotate(45 33 12)"
                strokeWidth="1.2"
              />
              <line x1="42" y1="12" x2="62" y2="12" strokeWidth="1" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContourField() {
  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 1200 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="#1b1813" strokeWidth="0.7" opacity="0.22">
        {Array.from({ length: 16 }).map((_, i) => (
          <ellipse
            key={i}
            cx={600 + Math.sin(i * 0.7) * 60}
            cy={160 + Math.cos(i * 0.5) * 30}
            rx={60 + i * 34}
            ry={24 + i * 13}
            transform={`rotate(${-8 + i * 0.6} 600 160)`}
          />
        ))}
      </g>
      <g stroke="#a8441c" strokeWidth="0.9" opacity="0.5">
        <line x1="80" y1="60" x2="180" y2="60" />
        <line x1="80" y1="60" x2="80" y2="110" />
        <circle cx="1020" cy="240" r="3" fill="#a8441c" />
        <circle cx="1020" cy="240" r="9" fill="none" />
      </g>
    </svg>
  );
}
