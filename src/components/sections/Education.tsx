"use client";

import { MapPin } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { TiltCard } from "@/components/effects/TiltCard";

/** Chapter 03 — the educational trajectory as a ruled ledger. */
export function Education() {
  return (
    <section id="education" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          title="The journey so far"
          subtitle="Three waypoints, each one a little further from the origin. Filed newest last, as in a proper log."
          accent="forest"
        />

        <div className="relative">
          {/* spine */}
          <div className="absolute bottom-2 left-[27px] top-2 hidden w-px bg-ink/25 sm:block" />

          <div className="space-y-10 sm:space-y-14">
            {PROFILE.education.map((edu, i) => {
              const offset = i === 1 ? "sm:ml-[12%]" : i === 2 ? "sm:ml-[24%]" : "";
              return (
                <Reveal key={edu.title} delay={i * 0.08}>
                  <div className={`relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8 ${offset}`}>
                    {/* node + folio */}
                    <div className="relative flex shrink-0 items-center gap-4 sm:w-56 sm:flex-col sm:items-start sm:gap-3">
                      <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center border border-ink/40 bg-paper font-mono text-[10px] tracking-[0.1em] text-ink">
                        {edu.glyph}
                        <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-clay" />
                      </span>
                      <div className="sm:pl-1">
                        <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-clay">
                          {edu.phase}
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] text-ink-3">
                          {edu.years}
                        </div>
                      </div>
                    </div>

                    {/* card */}
                    <TiltCard max={6} scale={1.01} glare="forest" className="sm:flex-1">
                      <article className="group relative border border-ink/20 bg-paper-2 p-5 transition-colors hover:border-ink/40 sm:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <h3 className="display-tight text-2xl sm:text-3xl">
                            {edu.title}
                          </h3>
                          <span className="stamp bg-paper text-forest">
                            {edu.period}
                          </span>
                        </div>
                        <div className="mt-2 font-display text-base text-clay">
                          {edu.place}
                        </div>
                        <div className="mt-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
                          <MapPin className="h-3 w-3" />
                          {edu.location}
                        </div>
                        <p className="pretty mt-4 text-sm leading-relaxed text-ink-2">
                          {edu.detail}
                        </p>
                        {/* punched holes */}
                        <div className="absolute left-2 top-1/2 hidden -translate-y-1/2 flex-col gap-6 sm:flex">
                          <span className="h-1.5 w-1.5 rounded-full border border-ink/30 bg-paper" />
                          <span className="h-1.5 w-1.5 rounded-full border border-ink/30 bg-paper" />
                          <span className="h-1.5 w-1.5 rounded-full border border-ink/30 bg-paper" />
                        </div>
                      </article>
                    </TiltCard>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
