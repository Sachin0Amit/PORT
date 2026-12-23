"use client";

import { CalendarDays, GraduationCap, MapPin, Languages, BookOpen } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { TiltCard } from "@/components/effects/TiltCard";

/** Chapter 02 — biography, identity card and the "currently" ledger. */
export function About() {
  return (
    <section id="about" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          title="About the author"
          subtitle="A short dossier: where I am from, where I am docked, and what I am reading."
          as="h1"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          {/* biography */}
          <Reveal>
            <article className="relative border border-ink/20 bg-paper-2 p-6 sm:p-10 paper-edge">
              <div className="absolute right-5 top-5 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-ink-3 sm:block">
                Entry № 02
              </div>
              <div className="kicker text-clay">Biography</div>
              <div className="mt-5 space-y-5">
                {PROFILE.bio.map((p, i) => (
                  <p
                    key={i}
                    className={`pretty text-[15px] leading-[1.85] text-ink/85 sm:text-base ${
                      i === 0 ? "dropcap" : ""
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "CSE undergraduate",
                  "Bihar origin",
                  "Polyglot in training",
                  "Open systems",
                  "Curiosity-driven",
                ].map((t) => (
                  <span
                    key={t}
                    className="border border-ink/20 bg-paper px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-2"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          {/* identity card + currently */}
          <div className="space-y-6">
            <Reveal delay={0.1}>
              <TiltCard max={7} scale={1.02} glare="clay">
                <div className="corner-marks relative border border-ink/25 bg-paper-2 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center border border-ink/40 bg-paper">
                      <span className="display-italic text-3xl text-clay">
                        {PROFILE.initials}
                      </span>
                      <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 border-b border-r border-ink/50" />
                    </div>
                    <div>
                      <div className="font-display text-xl font-semibold tracking-tight">
                        {PROFILE.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-ink-3">
                        {PROFILE.callsign}
                      </div>
                    </div>
                  </div>

                  <dl className="mt-6 divide-y divide-ink/12 border-t border-ink/12">
                    {[
                      { icon: MapPin, label: "Origin", value: PROFILE.origin },
                      {
                        icon: GraduationCap,
                        label: "Docked at",
                        value: "Govt. Engineering College, Sheikhpura",
                      },
                      {
                        icon: CalendarDays,
                        label: "Year",
                        value: "B.Tech CSE · 2nd year",
                      },
                      {
                        icon: Languages,
                        label: "Languages",
                        value: "English · German · Japanese (in progress)",
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-start gap-3 py-3"
                      >
                        <row.icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay" />
                        <div>
                          <dt className="font-mono text-[8px] uppercase tracking-[0.2em] text-ink-3">
                            {row.label}
                          </dt>
                          <dd className="mt-0.5 text-sm text-ink">
                            {row.value}
                          </dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                  <div className="stamp mt-5 inline-block bg-paper text-clay">
                    Verified identity
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="border border-ink/20 bg-paper-2">
                <div className="flex items-center gap-2 border-b border-ink/15 px-5 py-3">
                  <BookOpen className="h-3.5 w-3.5 text-forest" />
                  <span className="kicker text-[9px] text-ink-3">Currently</span>
                </div>
                <ul className="divide-y divide-ink/10 px-5">
                  {[
                    { k: "Learning", v: PROFILE.nowPlaying.learning },
                    { k: "Building", v: PROFILE.nowPlaying.building },
                    { k: "Reading", v: PROFILE.nowPlaying.reading },
                    { k: "Listening", v: PROFILE.nowPlaying.listening },
                    { k: "Location", v: PROFILE.nowPlaying.location },
                    { k: "Mood", v: PROFILE.nowPlaying.mood },
                  ].map((row) => (
                    <li
                      key={row.k}
                      className="flex items-baseline justify-between gap-4 py-2.5"
                    >
                      <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-3">
                        {row.k}
                      </span>
                      <span className="text-right text-xs text-ink">{row.v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
