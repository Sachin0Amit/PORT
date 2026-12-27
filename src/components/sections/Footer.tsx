"use client";

import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import { Reveal } from "@/components/effects/Reveal";

/** Colophon: masthead, chapter index, channels, printing notes. */
export function Footer() {
  return (
    <footer className="relative border-t border-ink/25 bg-paper-3">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-ink/50 bg-paper-2">
                <span className="display-italic text-xl text-clay">S</span>
              </span>
              <div>
                <div className="font-display text-lg font-semibold tracking-tight">
                  Sachin Kumar
                </div>
              </div>
            </div>
            <p className="pretty mt-5 max-w-sm text-sm leading-relaxed text-ink-2">
              Written, designed and built by hand in{" "}
              <span className="text-clay">{PROFILE.origin}</span>.
            </p>
            <div className="stamp mt-5 inline-block bg-paper-2 text-clay">
              Open to work
            </div>
          </div>

          <Reveal delay={0.05}>
            <div>
              <div className="kicker mb-4 text-[9px] text-ink-3">Pages</div>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
                {[
                  ["Home", "/"],
                  ["About", "/about"],
                  ["Education", "/about#education"],
                  ["Report card", "/record#performance"],
                  ["Certificates", "/record#certificates"],
                  ["Achievements", "/record#achievements"],
                  ["Skills", "/skills"],
                  ["Coding stats", "/skills#platforms"],
                  ["Projects", "/projects"],
                  ["Testimonials", "/contact#testimonials"],
                  ["Contact", "/contact"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="font-mono text-[11px] text-ink-2 transition-colors hover:text-clay"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <div className="kicker mb-4 text-[9px] text-ink-3">Channels</div>
              <div className="flex gap-2">
                {PROFILE.socials
                  .filter((s) => s.href && s.href !== "#")
                  .map((s) => {
                    const Icon =
                      s.label === "GitHub"
                        ? Github
                        : s.label === "LinkedIn"
                        ? Linkedin
                        : Mail;
                    const external = s.href.startsWith("http");
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        aria-label={s.label}
                        className="flex h-9 w-9 items-center justify-center border border-ink/25 text-ink-2 transition-colors hover:border-clay hover:text-clay"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
              </div>
              <div className="mt-6 border border-ink/20 bg-paper-2 p-4">
                <div className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-3">
                  Printing notes
                </div>
                <p className="mt-2 font-mono text-[10px] leading-relaxed text-ink-2">
                  v2.1 · 6 pages · multi-page edition
                  <br />
                  Typeset by hand · no templates
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink/15 pt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-3 sm:flex-row">
          <span>© {new Date().getFullYear()} Sachin Kumar</span>
          <span>
            Written in Bihar · Read anywhere ·{" "}
            <Link href="/" className="text-clay hover:underline">
              Back to the cover
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
