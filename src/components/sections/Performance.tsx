"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { PROFILE } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/effects/Reveal";

function useCountUp(target: number, active: boolean, duration = 1600) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased * 10) / 10);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return value;
}

const MARKS = [
  { label: "Programme", value: "B.Tech — Computer Science & Engineering" },
  { label: "Examination", value: "Semester 02 of 08 — latest recorded" },
  { label: "Two-term average", value: "8.0 / 10" },
  { label: "Credit load", value: "Full — no carry-overs" },
  { label: "Result", value: "Promoted to Semester 03" },
  { label: "Next target", value: "SGPA 9.0+" },
] as const;

/** Ruler marks 0…10 with two readings: the latest term inked, the previous ghosted. */
function InkRuler({
  current,
  previous,
  target,
  active,
}: {
  current: number;
  previous: number;
  target: number;
  active: boolean;
}) {
  const cur = Math.round(current * 10);
  const prev = Math.round(previous * 10);
  const tgt = Math.round(target * 10);
  const DUR = "duration-[1600ms]";
  return (
    <div className="border border-ink/20 bg-paper p-5">
      <div className="flex items-baseline justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-ink-3">
        <span>Marked against a scale of ten</span>
        <span className="text-clay">Target {target.toFixed(1)}</span>
      </div>
      <div className="relative mt-9">
        {/* tick ruler */}
        <div className="flex h-8 items-end">
          {Array.from({ length: 41 }, (_, i) => {
            const major = i % 5 === 0;
            return (
              <span
                key={i}
                aria-hidden="true"
                className={`w-full flex-1 border-l ${
                  i / 4 <= current ? "border-ink/70" : "border-ink/25"
                } ${major ? "h-8" : i % 2 === 0 ? "h-4" : "h-2"}`}
              />
            );
          })}
        </div>
        {/* ink fill up to the latest term */}
        <div className="absolute inset-x-0 bottom-0 h-8">
          <div
            className={`h-full bg-clay/25 transition-[width] ease-out ${DUR}`}
            style={{ width: active ? `${cur}%` : "0%" }}
          />
        </div>
        {/* previous term — ghosted dashed reading, labelled inside the ruler */}
        <div
          aria-hidden="true"
          className={`absolute bottom-0 top-0 border-l border-dashed border-ink/45 transition-[left] ease-out ${DUR}`}
          style={{ left: active ? `${prev}%` : "0%" }}
        >
          <span className="absolute top-1/2 left-1 -translate-y-1/2 bg-paper/85 px-1 font-mono text-[8px] text-ink-3">
            S1 {previous.toFixed(1)}
          </span>
        </div>
        {/* current term — inked reading line, labelled below */}
        <div
          className={`absolute bottom-0 top-0 w-px bg-ink transition-[left] ease-out ${DUR}`}
          style={{ left: active ? `${cur}%` : "0%" }}
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-clay" />
          <span className="absolute -bottom-5 left-1/2 -translate-x-2/3 whitespace-nowrap font-mono text-[8px] text-clay">
            S2 {current.toFixed(1)}
          </span>
        </div>
        {/* target notch */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 top-0 w-0 border-l border-dashed border-ochre"
          style={{ left: `${tgt}%` }}
        >
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 font-mono text-[9px] text-ochre">
            {target.toFixed(1)}
          </span>
        </div>
      </div>
      {/* scale numbers */}
      <div className="mt-7 flex justify-between font-mono text-[9px] text-ink-3">
        {[0, 2, 4, 6, 8, 10].map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
      <p className="mt-5 border-t border-ink/15 pt-3 font-mono text-[10px] leading-relaxed text-ink-2">
        {PROFILE.performance.note}
      </p>
    </div>
  );
}

/** Circular wax seal carrying the two-term average. */
function AverageSeal({ average }: { average: number }) {
  return (
    <div className="relative mx-auto h-36 w-36 rotate-[-8deg] sm:h-40 sm:w-40">
      <svg viewBox="0 0 160 160" className="h-full w-full" role="img" aria-label="Two-term average seal">
        <defs>
          <path
            id="seal-arc"
            d="M 80 80 m -58 0 a 58 58 0 1 1 116 0 a 58 58 0 1 1 -116 0"
          />
        </defs>
        <circle cx="80" cy="80" r="76" fill="#a8441c" opacity="0.08" />
        <circle cx="80" cy="80" r="72" fill="none" stroke="#a8441c" strokeWidth="1.6" />
        <circle cx="80" cy="80" r="46" fill="none" stroke="#a8441c" strokeWidth="1.2" strokeDasharray="3 3" />
        <text
          fontFamily="var(--font-mono), monospace"
          fontSize="11"
          letterSpacing="3.2"
          fill="#a8441c"
        >
          <textPath href="#seal-arc" startOffset="2%">
            TWO-TERM AVERAGE · B.TECH CSE ·
          </textPath>
        </text>
        <text
          x="80"
          y="74"
          textAnchor="middle"
          fontFamily="var(--font-display), Georgia, serif"
          fontStyle="italic"
          fontSize="26"
          fill="#a8441c"
        >
          {average.toFixed(1)}
        </text>
        <text
          x="80"
          y="92"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="7"
          letterSpacing="2"
          fill="#a8441c"
        >
          OUT OF 10
        </text>
        <text
          x="80"
          y="108"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="6"
          letterSpacing="1.5"
          fill="#a8441c"
          opacity="0.8"
        >
          GEC SHEIKHPURA
        </text>
      </svg>
    </div>
  );
}

/** One semester mark, big and count-up animated. */
function SemesterMark({
  label,
  sgpa,
  active,
  emphasize,
  note,
  delay = 0,
}: {
  label: string;
  sgpa: number;
  active: boolean;
  emphasize?: boolean;
  note: string;
  delay?: number;
}) {
  const count = useCountUp(sgpa, active);
  return (
    <div className="text-center">
      <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-ink-3">
        {label}
      </div>
      <div
        className={`display-tight mt-2 text-7xl leading-none sm:text-8xl ${
          emphasize ? "text-clay" : "text-ink/75"
        }`}
      >
        {delay ? (active ? count.toFixed(1) : "0.0") : count.toFixed(1)}
      </div>
      <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-ink-3">
        out of 10.0
      </div>
      <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-3/80">
        {note}
      </div>
    </div>
  );
}

/** Chapter — the semester results presented as a school report card. */
export function Performance() {
  const sems = PROFILE.performance.semesters;
  const first = sems[0];
  const latest = sems[sems.length - 1];
  const target = PROFILE.performance.targetSgpa;
  const average = Math.round(((first.sgpa + latest.sgpa) / 2) * 10) / 10;
  const delta = Math.round((latest.sgpa - first.sgpa) * 10) / 10;
  const deltaText = `${delta > 0 ? "+" : delta < 0 ? "−" : "±"}${Math.abs(delta).toFixed(1)}`;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="performance" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          title="The report card"
          subtitle="Semesters one and two, transcribed the old-fashioned way — ruled lines, red ink and a seal."
          accent="clay"
          as="h1"
        />

        <Reveal>
          <div
            ref={ref}
            className="grid gap-0 overflow-hidden border border-ink/25 bg-paper-2 lg:grid-cols-[1.35fr_0.65fr]"
          >
            {/* ── the mark sheet ─────────────────────────────── */}
            <div className="relative border-b border-ink/20 p-6 sm:p-10 lg:border-b-0 lg:border-r">
              {/* letterhead */}
              <div className="text-center">
                <div className="kicker text-clay">Government Engineering College, Sheikhpura</div>
                <h3 className="display-tight mt-3 text-3xl sm:text-4xl">
                  Statement of Marks
                </h3>
                <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-ink-3">
                  B.Tech (CSE) · Semesters 01–02 · 2024 — 2026
                </div>
                <div className="mx-auto mt-5 flex items-center gap-3">
                  <span className="h-px flex-1 bg-ink/20" />
                  <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-ink-3">
                    Academic copy
                  </span>
                  <span className="h-px flex-1 bg-ink/20" />
                </div>
              </div>

              {/* the big marks — one per semester */}
              <div className="mt-8 flex flex-wrap items-end justify-center gap-x-12 gap-y-8 sm:mt-10">
                <SemesterMark
                  label={first.label}
                  sgpa={first.sgpa}
                  note={first.note}
                  active={inView}
                />
                <div className="hidden w-px self-stretch bg-ink/15 sm:block" />
                <SemesterMark
                  label={latest.label}
                  sgpa={latest.sgpa}
                  note={latest.note}
                  active={inView}
                  emphasize
                  delay={1}
                />
              </div>

              {/* delta chip between terms */}
              <div className="mt-6 flex justify-center">
                <span className="flex items-center gap-2 border border-ochre/50 bg-ochre/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-ochre">
                  <span aria-hidden="true">Δ</span>
                  {deltaText} vs {first.label}
                  <span className="text-ink-3">· sights on {target.toFixed(1)}</span>
                </span>
              </div>

              {/* ruled rows */}
              <dl className="mt-10 divide-y divide-ink/12 border-y border-ink/15">
                {MARKS.map((row, i) => (
                  <div
                    key={row.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
                      <span className="mr-3 text-clay">{String(i + 1).padStart(2, "0")}</span>
                      {row.label}
                    </dt>
                    <dd className="text-right text-sm text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>

              {/* corner punch holes */}
              <div className="absolute left-3 top-1/2 hidden -translate-y-1/2 flex-col gap-8 sm:flex">
                <span className="h-2 w-2 rounded-full border border-ink/30 bg-paper" />
                <span className="h-2 w-2 rounded-full border border-ink/30 bg-paper" />
              </div>
            </div>

            {/* ── margin column: seal + ruler ────────────────── */}
            <div className="flex flex-col gap-8 bg-paper-3/40 p-6 sm:p-8">
              <AverageSeal average={average} />
              <InkRuler
                current={latest.sgpa}
                previous={first.sgpa}
                target={target}
                active={inView}
              />
              <p className="pretty -mt-1 text-xs leading-relaxed text-ink-2">
                Marks are a snapshot, not the story — but two terms in, the
                ledger still reads a steady eight, and the pen stays aimed at
                nine.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
