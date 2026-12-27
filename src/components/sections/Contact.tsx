"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Github, Linkedin, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { TransmissionCounter } from "./TransmissionCounter";
import { Reveal } from "@/components/effects/Reveal";

/** Chapter 12 — the letter desk: postmark, channels, live counter, letter form. */
export function Contact() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    frequency: "EARTH",
    message: "",
  });
  const sentTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (sentTimer.current) clearTimeout(sentTimer.current);
    };
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("A few lines are missing", {
        description: "Name, email and message — then it is ready to send.",
      });
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "The letter didn't go through");
      }
      setSent(true);
      toast.success("Letter received", {
        description: "It's in my inbox — I'll write back within a day.",
      });
      setForm({ name: "", email: "", frequency: "EARTH", message: "" });
    } catch (err) {
      toast.error("Couldn't send", {
        description:
          err instanceof Error && err.message
            ? err.message
            : "Give it a minute and try again — or email me directly.",
      });
    } finally {
      setSending(false);
      if (sentTimer.current) clearTimeout(sentTimer.current);
      sentTimer.current = setTimeout(() => setSent(false), 4000);
    }
  };

  return (
    <section id="contact" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="12"
          title="Open a channel"
          subtitle="Every channel here lands on the same desk in Sheikhpura — and every reply is written by me, not an autoresponder."
          accent="clay"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
          {/* desk */}
          <Reveal>
            <div className="flex h-full flex-col gap-6">
              <div className="relative border border-ink/25 bg-paper-2 p-6">
                <Postmark />

                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
                  </span>
                  <span className="kicker text-[9px] text-ink-3">
                    At the desk
                  </span>
                </div>
                <h3 className="display-tight mt-4 text-3xl">
                  Sachin <span className="display-italic text-clay">Kumar</span>
                </h3>
                <p className="pretty mt-3 text-sm leading-relaxed text-ink-2">
                  Second-year CSE at Government Engineering College,
                  Sheikhpura. Internships, projects, doubts or just a hello —
                  bring them all; this desk takes everything.
                </p>
                <div className="mt-5">
                  <TransmissionCounter />
                </div>
                <div className="stamp mt-5 inline-block bg-paper text-clay">
                  Answered by hand
                </div>
              </div>

              <div className="grid gap-3">
                {PROFILE.socials
                  .filter((s) => s.href && s.href !== "#")
                  .map((s, i) => {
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
                        className="group relative flex items-center gap-3 overflow-hidden border border-ink/20 bg-paper-2 px-4 py-3 transition-colors hover:border-ink/45 hover:bg-paper"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-clay transition-transform duration-300 group-hover:scale-y-100"
                        />
                        <span className="flex h-9 w-9 items-center justify-center border border-ink/20 text-ink-2 transition-colors group-hover:border-clay group-hover:text-clay">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-ink-3">
                            {s.label}
                          </span>
                          <span className="block truncate text-sm text-ink">
                            {s.handle}
                          </span>
                        </span>
                        <span className="font-mono text-[10px] text-ink-3 transition-colors group-hover:text-clay">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </a>
                    );
                  })}
              </div>
            </div>
          </Reveal>

          {/* letter form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="relative h-full border border-ink/25 bg-paper-2 p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-ink/15 pb-3">
                <div className="flex items-center gap-2">
                  <Send className="h-4 w-4 text-clay" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-3">
                    /letters/new
                  </span>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-forest">
                  Read only by me
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="kicker text-[8px] text-ink-3">
                    Your name *
                  </span>
                  <input
                    id="sender-name"
                    className="field mt-1.5"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                    maxLength={120}
                  />
                </label>
                <label className="block">
                  <span className="kicker text-[8px] text-ink-3">
                    Return address *
                  </span>
                  <input
                    id="sender-email"
                    type="email"
                    className="field mt-1.5"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    maxLength={254}
                  />
                </label>
              </div>

              <label className="mt-4 block">
                <span className="kicker text-[8px] text-ink-3">Message *</span>
                <textarea
                  id="message-payload"
                  className="field mt-1.5 resize-none"
                  rows={6}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="What are we building?"
                  maxLength={5000}
                />
              </label>

              <button
                type="submit"
                disabled={sending}
                className="btn-ink mt-5 w-full justify-center disabled:opacity-60"
              >
                {sent ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Letter received
                  </>
                ) : sending ? (
                  <>
                    <Send className="h-4 w-4 animate-pulse" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send the letter
                  </>
                )}
              </button>

              <p className="mt-3 text-center font-mono text-[8px] uppercase tracking-[0.18em] text-ink-3">
                Your address is used for one thing only — the reply
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Rubber-stamp postmark on the desk card — ring, ink and the response promise. */
function Postmark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className="pointer-events-none absolute -right-3 -top-6 h-24 w-24 rotate-[9deg] text-clay/70 sm:-right-4"
    >
      <defs>
        <path
          id="postmark-arc"
          d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
          fill="none"
        />
      </defs>
      <circle
        cx="60"
        cy="60"
        r="53"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      <circle
        cx="60"
        cy="60"
        r="31"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <text
        fontFamily="ui-monospace, monospace"
        fontSize="10"
        letterSpacing="2.6"
        fill="currentColor"
      >
        <textPath href="#postmark-arc">SACHIN KUMAR · SHEIKHPURA ·</textPath>
      </text>
      <text
        x="60"
        y="56"
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="7.5"
        letterSpacing="1.5"
        fill="currentColor"
      >
        REPLIES
      </text>
      <text
        x="60"
        y="70"
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="13"
        fontWeight="700"
        fill="currentColor"
      >
        24 HRS
      </text>
    </svg>
  );
}
