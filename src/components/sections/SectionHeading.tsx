"use client";

import { Reveal } from "@/components/effects/Reveal";

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  accent?: "clay" | "forest" | "ochre";
  as?: "h1" | "h2";
}

const ACCENT = {
  clay: "text-clay",
  forest: "text-forest",
  ochre: "text-ochre",
} as const;

/** Editorial chapter heading: kicker, serif title, folio number, rule. */
export function SectionHeading({
  index,
  title,
  subtitle,
  accent = "clay",
  as = "h2",
}: SectionHeadingProps) {
  const num = index.padStart(2, "0");
  const Heading = as;
  return (
    <Reveal>
      <header className="mb-12 sm:mb-16">
        <div className="flex items-end justify-between gap-6 border-b border-ink/25 pb-5">
          <div className="min-w-0">
            <div className={`kicker ${ACCENT[accent]}`}>Chapter {num}</div>
            <Heading className="display-tight mt-3 text-4xl sm:text-5xl md:text-6xl">
              {title}
            </Heading>
          </div>
          <span
            aria-hidden="true"
            className="display-tight shrink-0 select-none text-5xl text-ink/12 sm:text-7xl md:text-8xl"
          >
            {num}
          </span>
        </div>
        {subtitle && (
          <p className="pretty mt-4 max-w-xl font-sans text-sm leading-relaxed text-ink-2">
            {subtitle}
          </p>
        )}
      </header>
    </Reveal>
  );
}
