"use client";

import { useCallback, useEffect, useState } from "react";
import { Quote, Star, ShieldCheck } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { TestimonialForm } from "./TestimonialForm";
import { Reveal } from "@/components/effects/Reveal";

interface Testimonial {
  id: string;
  author: string;
  role: string;
  relation: string;
  quote: string;
  rating: number;
  accent: string;
  verifyLink: string | null;
  createdAt: string;
}

const TONE: Record<string, { text: string; rule: string; mark: string }> = {
  clay: { text: "text-clay", rule: "bg-clay", mark: "text-clay" },
  forest: { text: "text-forest", rule: "bg-forest", mark: "text-forest" },
  ochre: { text: "text-ochre", rule: "bg-ochre", mark: "text-ochre" },
};

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Only http(s) URLs and plain emails are safe to link. */
function safeVerifyHref(link: string | null): string | null {
  if (!link) return null;
  const v = link.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return `mailto:${v}`;
  try {
    const u = new URL(v);
    if (u.protocol === "http:" || u.protocol === "https:") return u.toString();
  } catch {
    // not absolute — unsafe
  }
  return null;
}

/** Chapter 10 — letters from collaborators, live from the database. */
export function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTestimonials = useCallback(async () => {
    try {
      const res = await fetch("/api/testimonials", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setItems(data.testimonials ?? []);
    } catch {
      // silent — empty state shows
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTestimonials();
    const id = setInterval(fetchTestimonials, 30000);
    return () => clearInterval(id);
  }, [fetchTestimonials]);

  return (
    <section id="testimonials" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="11"
          title="Letters received"
          subtitle="Notes from classmates, teammates and visitors — file your own below; it joins the record exactly as written."
          accent="clay"
          as="h1"
        />

        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 border border-ink/20 bg-paper-2 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-3">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clay opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-clay" />
            </span>
            Live · {items.length} {items.length === 1 ? "letter" : "letters"} filed
          </div>
          <TestimonialForm onSubmitted={fetchTestimonials} />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-44 animate-pulse border border-ink/15 bg-paper-2" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <Reveal>
            <div className="border border-dashed border-ink/30 bg-paper-2 px-6 py-16 text-center">
              <Quote className="mx-auto h-6 w-6 text-ink-3" />
              <h3 className="display-tight mt-4 text-2xl">No letters yet</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-2">
                The record is waiting for its first note. If we have worked
                together, filed a PR, or shared a classroom — leave a line.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {items.map((t, i) => {
              const tone = TONE[t.accent] ?? TONE.clay;
              const href = safeVerifyHref(t.verifyLink);
              return (
                <Reveal key={t.id} delay={Math.min(i, 5) * 0.06}>
                  <article className="relative h-full border border-ink/20 bg-paper-2 p-6">
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[3px] ${tone.rule}`}
                    />
                    <Quote className={`h-5 w-5 ${tone.mark}`} />
                    <p className="pretty mt-4 text-[15px] leading-relaxed text-ink/90">
                      “{t.quote}”
                    </p>

                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-ink/12 pt-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate font-display text-base font-semibold">
                            {t.author}
                          </span>
                          {href && (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-forest"
                              aria-label={`Verify ${t.author}`}
                            >
                              <ShieldCheck className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-[0.14em] text-ink-3">
                          {t.role}
                          {t.relation ? ` · ${t.relation}` : ""}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="flex justify-end gap-0.5">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              className={`h-2.5 w-2.5 ${
                                n <= t.rating
                                  ? "fill-clay text-clay"
                                  : "text-ink/20"
                              }`}
                            />
                          ))}
                        </div>
                        <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-ink-3">
                          {timeAgo(t.createdAt)}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
