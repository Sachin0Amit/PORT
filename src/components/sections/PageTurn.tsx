"use client";

import Link from "next/link";
import { Reveal } from "@/components/effects/Reveal";

interface PageTurnProps {
  plate: string;
  next: {
    label: string;
    title: string;
    desc: string;
    href: string;
  };
}

/**
 * Slim closing strip for a page — a single "turn the page" prompt.
 * Deliberately NOT an index: navigation lives in the top bar only.
 */
export function PageTurn({ plate, next }: PageTurnProps) {
  return (
    <section
      id="next"
      className="relative border-t border-ink/15 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-3">
            Plate {plate} · The record continues
          </p>
          <Link href={next.href} className="group mt-6 inline-block">
            <span className="kicker text-clay">{next.label}</span>
            <span className="display-tight mt-3 block text-4xl leading-[1.02] transition-colors group-hover:text-clay sm:text-5xl">
              {next.title}
            </span>
          </Link>
          <p className="pretty mx-auto mt-5 max-w-md text-sm leading-relaxed text-ink-2">
            {next.desc}
          </p>
          <Link
            href={next.href}
            className="btn-ink group mt-8"
          >
            Turn the page
            <span
              aria-hidden="true"
              className="text-[13px] leading-none tracking-[0.45em] transition-[letter-spacing] duration-300 group-hover:tracking-[0.85em]"
            >
              ···
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
