"use client";

import { motion } from "framer-motion";
import { Cpu, Layers, Compass } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/effects/Reveal";

const CAT_ICONS = [Cpu, Layers, Compass];
const TONES = [
  { text: "text-clay", bar: "bg-clay", border: "border-clay/40" },
  { text: "text-forest", bar: "bg-forest", border: "border-forest/40" },
  { text: "text-ochre", bar: "bg-ochre", border: "border-ochre/40" },
];

/** Chapter 07 — the technical stack as three specimen sheets. */
export function Skills() {
  return (
    <section id="skills" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="08"
          title="The working stack"
          subtitle="What I can use today, what I use daily, and what is still being installed."
          accent="clay"
          as="h1"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROFILE.skills.map((cat, ci) => {
            const Icon = CAT_ICONS[ci % CAT_ICONS.length];
            const tone = TONES[ci % TONES.length];
            return (
              <Reveal key={cat.category} delay={ci * 0.08}>
                <article className="flex h-full flex-col border border-ink/20 bg-paper-2 p-6">
                  <div className="flex items-center gap-3 border-b border-ink/15 pb-4">
                    <span
                      className={`flex h-10 w-10 items-center justify-center border ${tone.border} bg-paper ${tone.text}`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight">
                        {cat.category}
                      </h3>
                      <div className="font-mono text-[8px] uppercase tracking-[0.2em] text-ink-3">
                        Sheet 0{ci + 1} / 03
                      </div>
                    </div>
                  </div>

                  <ul className="mt-5 flex-1 space-y-4">
                    {cat.items.map((item, ii) => (
                      <li key={item.name}>
                        <div className="mb-1.5 flex items-baseline justify-between gap-3">
                          <span className="text-sm text-ink">{item.name}</span>
                          <span className={`font-mono text-[10px] ${tone.text}`}>
                            {item.level}
                            <span className="text-ink-3">/100</span>
                          </span>
                        </div>
                        <div className="relative h-2 w-full overflow-hidden border border-ink/15 bg-paper">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.level}%` }}
                            viewport={{ once: true }}
                            transition={{
                              delay: 0.15 + ii * 0.08,
                              duration: 0.9,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`relative h-full ${tone.bar}`}
                            style={{
                              backgroundImage:
                                "repeating-linear-gradient(115deg, rgba(255,255,255,0.28) 0 2px, transparent 2px 6px)",
                            }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-t border-ink/12 pt-3 font-mono text-[8px] uppercase tracking-[0.16em] text-ink-3">
                    Self-assessed · reviewed each semester
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
