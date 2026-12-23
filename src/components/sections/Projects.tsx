"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FolderOpen, PenLine } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import type { Profile } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { ProjectDialog } from "./ProjectDialog";
import { Reveal } from "@/components/effects/Reveal";
import { TiltCard } from "@/components/effects/TiltCard";

type Project = Profile["projects"][number];

const ACCENT = {
  clay: "text-clay",
  forest: "text-forest",
  ochre: "text-ochre",
} as const;

/** Chapter 10 — the project archive: empty workbench state, or featured plate + index. */
export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const projects = PROFILE.projects;
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="10"
          title="Project archive"
          subtitle={
            projects.length === 0
              ? "The workbench is clear for now — no builds published yet. First entries are in planning."
              : `${projects.length} documented ${projects.length === 1 ? "build" : "builds"} from the workshop. Each entry links to a full report with features, measurements and stack.`
          }
          accent="ochre"
          as="h1"
        />

        {projects.length === 0 ? (
          <Reveal>
            <div className="corner-marks relative border border-dashed border-ink/30 bg-paper-2 p-8 sm:p-12 md:p-14">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5">
                <div className="flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.22em] text-ink-3">
                  <PenLine className="h-3.5 w-3.5 text-ochre" />
                  <span>Empty ledger · 00 entries</span>
                </div>
                <span className="stamp bg-paper text-ochre">In progress</span>
              </div>

              <div className="mx-auto max-w-2xl py-10 text-center sm:py-12">
                <div className="mx-auto flex h-14 w-14 items-center justify-center border border-ink/25 bg-paper text-ink-3">
                  <FolderOpen className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="display-tight mt-6 text-3xl sm:text-4xl md:text-5xl">
                  No projects filed{" "}
                  <span className="display-italic text-clay">yet</span>
                </h2>
                <p className="pretty mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ink-2 sm:text-[15px]">
                  This archive is intentionally blank while I focus on core CS
                  foundations, coursework, and problem solving. Once the first
                  build is ready to stand behind, it will be documented right
                  here.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <Link href="/skills#platforms" className="btn-ink">
                    See coding stats
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/record" className="btn-outline">
                    View credentials
                  </Link>
                  <Link href="/contact" className="btn-outline">
                    Write to me
                  </Link>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-4 border-t border-ink/15 pt-6 font-mono text-[10px] sm:grid-cols-3">
                <div>
                  <dt className="uppercase tracking-[0.2em] text-ink-3">Status</dt>
                  <dd className="mt-1 text-ink">Workbench cleared</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.2em] text-ink-3">Current focus</dt>
                  <dd className="mt-1 text-ink">DSA &amp; core stack</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.2em] text-ink-3">Next entry</dt>
                  <dd className="mt-1 text-ink">First public build</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        ) : (
          <>
            {/* featured plate */}
            {featured && (
              <Reveal>
                <TiltCard max={5} scale={1.005} glare={featured.accent === "forest" ? "forest" : featured.accent === "ochre" ? "ochre" : "clay"}>
                  <button
                    type="button"
                    onClick={() => setSelected(featured)}
                    className="group grid w-full border border-ink/25 bg-paper-2 text-left md:grid-cols-[1.1fr_1fr]"
                  >
                    <div className="relative overflow-hidden border-b border-ink/15 md:border-b-0 md:border-r">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={featured.image}
                        alt={`${featured.title} preview`}
                        className="aspect-[1.5/1] w-full object-cover duotone md:h-full"
                      />
                      <div className="absolute left-3 top-3 border border-paper-2/70 bg-paper-2/90 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-ink">
                        Plate {featured.glyph}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/20 group-hover:opacity-100">
                        <span className="border border-paper-2/70 bg-paper-2/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-ink">
                          Open report
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col p-6 sm:p-8">
                      <div className="flex items-center justify-between gap-3">
                        <span className={`font-mono text-[9px] uppercase tracking-[0.22em] ${ACCENT[featured.accent]}`}>
                          {featured.codename}
                        </span>
                        <span className="stamp bg-paper text-ink-2">{featured.status}</span>
                      </div>
                      <h2 className="display-tight mt-3 text-3xl sm:text-4xl">
                        {featured.title}
                      </h2>
                      <p className={`mt-1 text-sm ${ACCENT[featured.accent]}`}>
                        {featured.tagline}
                      </p>
                      <p className="pretty mt-4 text-sm leading-relaxed text-ink-2">
                        {featured.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {featured.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-ink/20 bg-paper px-2 py-0.5 font-mono text-[9px] text-ink-2"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-6">
                        <div className="mb-1.5 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-ink-3">
                          <span>Build progress</span>
                          <span className={ACCENT[featured.accent]}>
                            {featured.progress}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-ink/10">
                          <div
                            className="h-full"
                            style={{
                              width: `${featured.progress}%`,
                              background:
                                featured.accent === "forest"
                                  ? "#1e4b38"
                                  : featured.accent === "ochre"
                                  ? "#96711f"
                                  : "#a8441c",
                            }}
                          />
                        </div>
                        <span className="mt-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-clay">
                          Read the full report
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </Reveal>
            )}

            {/* index rows */}
            {rest.length > 0 && (
              <div className="mt-8 border-t border-ink/25">
                {rest.map((p, i) => (
                  <Reveal key={p.title} delay={i * 0.06}>
                    <button
                      type="button"
                      onClick={() => setSelected(p)}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-ink/20 py-4 text-left transition-colors hover:bg-ink/[0.03] sm:grid-cols-[auto_140px_1fr_auto] sm:gap-6"
                    >
                      <span className="font-mono text-[10px] text-ink-3">
                        {p.glyph}
                      </span>
                      <span className="relative hidden h-16 w-[140px] overflow-hidden border border-ink/20 sm:block">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.image}
                          alt=""
                          className="h-full w-full object-cover duotone"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="font-display text-lg font-semibold tracking-tight">
                            {p.title}
                          </span>
                          <span className={`font-mono text-[9px] uppercase tracking-[0.14em] ${ACCENT[p.accent]}`}>
                            {p.status}
                          </span>
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-ink-2">
                          {p.tagline}
                        </span>
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="hidden font-mono text-[9px] text-ink-3 sm:block">
                          {p.progress}%
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center border border-ink/25 text-ink-2 transition-colors group-hover:border-clay group-hover:text-clay">
                          <FolderOpen className="h-4 w-4" />
                        </span>
                      </span>
                    </button>
                  </Reveal>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {projects.length > 0 && (
        <ProjectDialog project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
