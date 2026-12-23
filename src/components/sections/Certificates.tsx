"use client";

import { useState } from "react";
import { Award, ShieldCheck, ZoomIn } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import type { Profile } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { CertificateDialog } from "./CertificateDialog";
import { Reveal } from "@/components/effects/Reveal";
import { TiltCard } from "@/components/effects/TiltCard";

type Certificate = Profile["certificates"][number];

/** Chapter 04 — the certificate vault. */
export function Certificates() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          title="Credentials"
          subtitle="Verified completions, filed with the issuer, the trainer and a way to check."
          accent="ochre"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PROFILE.certificates.map((cert, i) => (
            <Reveal key={cert.certId} delay={i * 0.08}>
              <TiltCard max={6} scale={1.01} glare="ochre" className="h-full">
                <button
                  type="button"
                  onClick={() => setSelected(cert)}
                  className="group relative block h-full w-full border border-ink/20 bg-paper-2 p-5 text-left transition-colors hover:border-ink/45"
                >
                  <div className="relative overflow-hidden border border-ink/20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      className="aspect-[1.414/1] w-full object-cover duotone"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/25 group-hover:opacity-100">
                      <span className="flex items-center gap-2 border border-paper-2/70 bg-paper-2/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-ink">
                        <ZoomIn className="h-3 w-3" />
                        Inspect
                      </span>
                    </div>
                    {/* photo corners */}
                    <span className="absolute left-1.5 top-1.5 h-3 w-3 border-l border-t border-ink/50" />
                    <span className="absolute right-1.5 top-1.5 h-3 w-3 border-r border-t border-ink/50" />
                    <span className="absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-ink/50" />
                    <span className="absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-ink/50" />
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ochre">
                        {cert.codename}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-semibold leading-tight tracking-tight">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-ink-2">{cert.issuer}</p>
                    </div>
                    <span className="flex shrink-0 items-center gap-1 border border-forest/40 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-forest">
                      <ShieldCheck className="h-2.5 w-2.5" />
                      Verified
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-ink/12 pt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-3">
                    <span className="flex items-center gap-1.5">
                      <Award className="h-3 w-3" />
                      {cert.certId}
                    </span>
                    <span>{cert.issueDate}</span>
                  </div>
                </button>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      <CertificateDialog certificate={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
