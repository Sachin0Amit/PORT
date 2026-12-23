"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, Languages } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/effects/Reveal";

/** Chapter 11 — future missions, filed as briefs with progress. */
export function Goals() {
  return (
    <section id="goals" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          title="Missions ahead"
          subtitle="Three objectives for the next few orbits. Progress bars are honest, not aspirational."
          accent="forest"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROFILE.goals.map((goal, i) => {
            const isLang = goal.codename.includes("02") || goal.codename.includes("03");
            const Icon = isLang ? Languages : Briefcase;
            const tone = isLang ? "text-ochre" : "text-clay";
            const bar = isLang ? "bg-ochre" : "bg-clay";
            return (
              <Reveal key={goal.title} delay={i * 0.08}>
                <article className="group relative h-full border border-ink/20 bg-paper-2">
                  {/* folder tab */}
                  <div className="flex items-center justify-between border-b border-ink/15 bg-paper px-5 py-2.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink-3">
                      {goal.codename}
                    </span>
                    <span className="stamp bg-paper text-ink-2">{goal.eta}</span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center border border-ink/25 bg-paper ${tone}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="display-italic text-5xl text-ink/10">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="display-tight mt-5 text-2xl">{goal.title}</h3>
                    <p className="pretty mt-3 text-sm leading-relaxed text-ink-2">
                      {goal.description}
                    </p>

                    <div className="mt-6">
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-ink-3">
                        <span>Progress</span>
                        <span className={tone}>{goal.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-ink/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${goal.progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.15 }}
                          className={`h-full ${bar}`}
                        />
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-ink/12 pt-3 font-mono text-[8px] uppercase tracking-[0.16em] text-ink-3">
                      <span>Filed · ongoing</span>
                      <ArrowUpRight className="h-3 w-3 text-ink-3 transition-colors group-hover:text-clay" />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
