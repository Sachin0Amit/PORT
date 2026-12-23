"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, PenLine } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

/**
 * Cover page: oversized serif masthead, schematic plate, stat ledger.
 * Entrance animations are pure CSS (animate-fade-up / animate-plate-in)
 * so the first screen paints correctly even before JavaScript runs —
 * framer-motion is only used for the scroll parallax transforms.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yArt = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pb-16 pt-28 sm:px-6"
    >
      {/* margin note */}
      <div className="pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 -rotate-90 items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-3 2xl:flex">
        <span className="h-px w-10 bg-ink/30" />
        Software engineer in training · B.Tech CSE
        <span className="h-px w-10 bg-ink/30" />
      </div>

      <motion.div
        style={{ y: yText, opacity }}
        className="relative mx-auto w-full max-w-6xl"
      >
        {/* top folio line */}
        <div className="flex items-center justify-between gap-4 border-b border-ink/25 pb-3 font-mono text-[9px] uppercase tracking-[0.24em] text-ink-3">
          <span className="min-w-0 truncate">The Engineering Years</span>
          <span className="hidden md:inline">Bihar, India · 25.6° N, 85.1° E</span>
          <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-clay">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clay opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-clay" />
            </span>
            {PROFILE.status}
          </span>
        </div>

        <div className="mt-10 grid items-end gap-10 lg:mt-14 lg:grid-cols-[1.35fr_1fr]">
          {/* masthead */}
          <div>
            <p className="kicker animate-fade-up text-clay" style={{ animationDelay: "0.05s" }}>
              <PenLine className="mr-2 inline-block h-3 w-3" />
              {PROFILE.callsign} · {PROFILE.role}
            </p>

            <h1 className="display-tight mt-5 text-[17vw] leading-[0.86] sm:text-[13vw] lg:text-[9.5rem]">
              <span
                className="block animate-fade-up"
                style={{ animationDelay: "0.12s", animationDuration: "0.9s" }}
              >
                Sachin
              </span>
              <span
                className="display-italic block animate-fade-up text-clay"
                style={{ animationDelay: "0.2s", animationDuration: "0.9s" }}
              >
                Kumar
              </span>
            </h1>

            <p
              className="pretty animate-fade-up mt-7 max-w-lg text-[15px] leading-relaxed text-ink-2 sm:text-base"
              style={{ animationDelay: "0.32s" }}
            >
              {PROFILE.tagline} This portfolio is the record: coursework,
              credentials, live coding stats, upcoming builds, and the
              occasional letter from the people I learn with.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "0.42s" }}
            >
              <Link href="/about" className="btn-ink">
                Begin the record
                <ArrowDown className="h-3.5 w-3.5" />
              </Link>
              <Link href="/contact" className="btn-outline">
                Write to me
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* schematic plate */}
          <motion.div
            style={{ y: yArt }}
            className="animate-plate-in relative mx-auto hidden w-full max-w-[380px] lg:block"
          >
            <div className="relative border border-ink/25 bg-paper-2/70 p-5 paper-edge">
              <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.2em] text-ink-3">
                <span>Fig. 01 — Orbital schematic</span>
                <span>Scale 1:1</span>
              </div>
              <div className="relative mt-3 aspect-square overflow-hidden">
                <Schematic />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-ink/15 pt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-ink-3">
                <span>Page 01 / 06</span>
                <span>Rev. 2026</span>
              </div>
            </div>

            {/* stamps */}
            <div className="stamp absolute -right-6 -top-6 bg-paper-2 text-clay">
              Open to work
            </div>
            <div
              className="stamp absolute -bottom-6 -left-6 bg-paper-2 text-forest"
              style={{ transform: "rotate(3deg)" }}
            >
              Est. Bihar
            </div>
          </motion.div>
        </div>

        {/* stat ledger */}
        <div
          className="animate-fade-up mt-14 grid grid-cols-2 border-t border-ink/25 sm:grid-cols-4"
          style={{ animationDelay: "0.5s" }}
        >
          {PROFILE.stats.map((s, i) => (
            <div
              key={s.label}
              className={`border-ink/20 py-4 ${
                i !== 0 ? "sm:border-l sm:pl-6" : ""
              } ${i % 2 === 1 ? "border-l pl-4" : "pr-4"} ${
                i < 2 ? "border-b sm:border-b-0" : ""
              }`}
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-3">
                {s.label}
              </div>
              <div className="mt-1 font-display text-3xl font-medium leading-none tracking-tight">
                {s.value}
                <span className="ml-1 font-mono text-[10px] tracking-normal text-ink-3">
                  {s.unit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* scroll cue */}
      <a
        href="#next"
        className="animate-fade-up absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[9px] uppercase tracking-[0.26em] text-ink-3"
        style={{ animationDelay: "0.9s" }}
      >
        <span>Read on</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-ink/30 p-1">
          <ArrowDown className="h-3 w-3 text-clay" />
        </span>
      </a>
    </section>
  );
}

/** Hand-drawn engineering schematic rendered as SVG. */
function Schematic() {
  const TICK_ANGLES = Array.from({ length: 72 }, (_, i) => (i * 5 * Math.PI) / 180);
  const r2 = (n: number) => Number(n.toFixed(2));
  return (
    <svg viewBox="0 0 320 320" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#1b1813" strokeWidth="0.5" opacity="0.25" />
        </pattern>
      </defs>
      <g transform="translate(160 160)">
        {/* outer protractor ring */}
        <circle r="128" fill="none" stroke="#1b1813" strokeWidth="1" opacity="0.55" />
        <circle r="118" fill="none" stroke="#1b1813" strokeWidth="0.6" opacity="0.35" strokeDasharray="2 5" />
        {TICK_ANGLES.map((a, i) => {
          const r1 = 128;
          const rr = i % 6 === 0 ? 138 : 133;
          return (
            <line
              key={i}
              x1={r2(Math.cos(a) * r1)}
              y1={r2(Math.sin(a) * r1)}
              x2={r2(Math.cos(a) * rr)}
              y2={r2(Math.sin(a) * rr)}
              stroke="#1b1813"
              strokeWidth={i % 6 === 0 ? 1 : 0.6}
              opacity={i % 6 === 0 ? 0.8 : 0.4}
            />
          );
        })}
        {/* crosshair */}
        <line x1="-150" y1="0" x2="150" y2="0" stroke="#1b1813" strokeWidth="0.7" opacity="0.35" strokeDasharray="8 4 2 4" />
        <line x1="0" y1="-150" x2="0" y2="150" stroke="#1b1813" strokeWidth="0.7" opacity="0.35" strokeDasharray="8 4 2 4" />
        {/* inner circles */}
        <circle r="86" fill="url(#hatch)" stroke="#1b1813" strokeWidth="1" opacity="0.8" />
        <circle r="62" fill="#f3eddf" stroke="#1b1813" strokeWidth="1.2" />
        <circle r="30" fill="none" stroke="#a8441c" strokeWidth="1.2" />
        <circle r="8" fill="#a8441c" opacity="0.9" />
        {/* orbit nodes */}
        {[0, 72, 144, 216, 288].map((deg, i) => {
          const a = (deg * Math.PI) / 180;
          const x = Number((Math.cos(a) * 62).toFixed(2));
          const y = Number((Math.sin(a) * 62).toFixed(2));
          const x2 = Number((x * 1.55).toFixed(2));
          const y2 = Number((y * 1.55).toFixed(2));
          return (
            <g key={deg}>
              <circle cx={x} cy={y} r={i === 0 ? 5 : 3.4} fill={i === 0 ? "#a8441c" : "#f3eddf"} stroke="#1b1813" strokeWidth="1" />
              <line x1={x} y1={y} x2={x2} y2={y2} stroke="#1b1813" strokeWidth="0.6" opacity="0.45" />
            </g>
          );
        })}
        {/* dimension arrows */}
        <g opacity="0.7">
          <line x1="-128" y1="152" x2="128" y2="152" stroke="#1b1813" strokeWidth="0.7" />
          <path d="M-128 152 l6 -3 v6 z" fill="#1b1813" />
          <path d="M128 152 l-6 -3 v6 z" fill="#1b1813" />
          <text x="0" y="146" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="8" fill="#57503f" letterSpacing="2">
            Ø 256
          </text>
        </g>
        {/* annotations */}
        <text x="-150" y="-142" fontFamily="ui-monospace, monospace" fontSize="7" fill="#57503f" letterSpacing="1.5">
          A—A
        </text>
        <text x="96" y="-118" fontFamily="ui-monospace, monospace" fontSize="7" fill="#57503f" letterSpacing="1.5">
          R62
        </text>
        <text x="-46" y="96" fontFamily="ui-monospace, monospace" fontSize="7" fill="#57503f" letterSpacing="1.5">
          CORE
        </text>
        <path d="M30 30 L58 58" stroke="#57503f" strokeWidth="0.6" />
        <circle cx="30" cy="30" r="1.6" fill="#57503f" />
      </g>
    </svg>
  );
}
