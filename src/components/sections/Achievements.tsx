"use client";

import { useEffect, useState } from "react";
import {
  Gauge,
  GraduationCap,
  Languages,
  GitBranch,
  Cpu,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import type { Profile } from "@/lib/portfolio-data";
import type { PlatformResponse } from "@/lib/platform-types";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { TiltCard } from "@/components/effects/TiltCard";

type Achievement = Profile["achievements"][number];

const ICONS: Record<string, typeof Gauge> = {
  gauge: Gauge,
  graduation: GraduationCap,
  languages: Languages,
  git: GitBranch,
  cpu: Cpu,
  map: MapPin,
};

type Accent = "clay" | "forest" | "ochre";

const TONE: Record<Accent, { text: string; border: string; bg: string }> = {
  clay: { text: "text-clay", border: "border-clay/40", bg: "bg-clay/8" },
  forest: { text: "text-forest", border: "border-forest/40", bg: "bg-forest/8" },
  ochre: { text: "text-ochre", border: "border-ochre/40", bg: "bg-ochre/8" },
};

/**
 * Live solved counts from the same uplink feed as the Uplink section.
 * Keeps the "problem solver" stamp honest when the APIs respond.
 */
function useLiveSolves() {
  const [solves, setSolves] = useState<{
    leetcode: number | null;
    codeforces: number | null;
  }>({ leetcode: null, codeforces: null });

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("/api/platforms", { cache: "no-store" });
        if (!res.ok) return;
        const json = (await res.json()) as { platforms?: PlatformResponse[] };
        if (cancelled || !Array.isArray(json.platforms)) return;
        let leetcode: number | null = null;
        let codeforces: number | null = null;
        for (const p of json.platforms) {
          if (p.status !== "live" || !p.stats) continue;
          if (p.platform === "leetcode" && "totalSolved" in p.stats) {
            leetcode = p.stats.totalSolved;
          }
          if (p.platform === "codeforces" && "problemsSolved" in p.stats) {
            codeforces = p.stats.problemsSolved;
          }
        }
        if (leetcode != null || codeforces != null) setSolves({ leetcode, codeforces });
      } catch {
        // silent — the stamp keeps its printed value
      }
    };
    load();
    const id = setInterval(load, 10 * 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return solves;
}

/** Chapter 06 — achievement stamps. */
export function Achievements() {
  const live = useLiveSolves();

  return (
    <section id="achievements" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="07"
          title="Insignia"
          subtitle="Six stamps for the record. Some are printed, one updates itself from the live coding feeds."
          accent="forest"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILE.achievements.map((a, i) => {
            const Icon = ICONS[a.icon] ?? Gauge;
            const tone = TONE[(a.accent as Accent) ?? "clay"];
            const liveValue =
              a.title === "Problem solver" &&
              (live.leetcode != null || live.codeforces != null)
                ? `${(live.leetcode ?? 0) + (live.codeforces ?? 0)}+`
                : a.value;
            return (
              <Reveal key={a.title} delay={i * 0.06}>
                <TiltCard max={5} scale={1.01} glare={a.accent === "forest" ? "forest" : a.accent === "ochre" ? "ochre" : "clay"}>
                  <article
                    className={`relative flex h-full flex-col border border-ink/20 bg-paper-2 p-5 ${tone.bg}`}
                  >
                    {/* perforation */}
                    <div className="pointer-events-none absolute inset-1.5 border border-dashed border-ink/15" />

                    <div className="relative flex items-start justify-between">
                      <span
                        className={`flex h-10 w-10 items-center justify-center border ${tone.border} bg-paper ${tone.text}`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-ink-3">
                        № {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="relative mt-4 font-display text-4xl leading-none tracking-tight">
                      {liveValue}
                      {a.title === "Problem solver" &&
                        (live.leetcode != null || live.codeforces != null) && (
                          <span className="ml-1 inline-block align-middle font-mono text-[8px] uppercase tracking-[0.12em] text-forest">
                            live
                          </span>
                        )}
                    </div>
                    <h3 className="relative mt-2 font-display text-base font-semibold tracking-tight">
                      {a.title}
                    </h3>
                    <p className="relative mt-1 text-xs leading-relaxed text-ink-2">
                      {a.detail}
                    </p>

                    {a.links && (
                      <div className="relative mt-auto flex flex-wrap gap-2 pt-4">
                        {a.links.map((l) => (
                          <a
                            key={l.label}
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-baseline gap-1 border border-ink/20 bg-paper px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-ink-2 transition-colors hover:border-ink/45 hover:text-ink`}
                          >
                            {l.label}
                            <span
                              className="font-display text-[10px] normal-case tracking-normal text-clay"
                              aria-hidden="true"
                            >
                              †
                            </span>
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
