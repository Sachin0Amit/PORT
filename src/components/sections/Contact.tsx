"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Github, Linkedin, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/effects/Reveal";

/** The contact section: a short intro card, my channels, and a direct form. */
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
      toast.error("Missing details", {
        description: "Name, email and message are required.",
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
        throw new Error(err.error || "Could not send");
      }
      setSent(true);
      toast.success("Message sent", {
        description: "Thanks for writing — I'll get back to you soon.",
      });
      setForm({ name: "", email: "", frequency: "EARTH", message: "" });
    } catch (err) {
      toast.error("Could not send", {
        description:
          err instanceof Error ? err.message : "Please try again in a minute.",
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
          title="Say hello"
          subtitle="Questions, ideas, or just want to talk shop — write to me below."
          accent="clay"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
          {/* intro card */}
          <Reveal>
            <div className="flex h-full flex-col gap-6">
              <div className="relative border border-ink/25 bg-paper-2 p-6">
                <p className="kicker text-[9px] text-ink-3">
                  Sheikhpura, Bihar
                </p>
                <h3 className="display-tight mt-4 text-3xl">
                  Sachin <span className="display-italic text-clay">Kumar</span>
                </h3>
                <p className="pretty mt-3 text-sm leading-relaxed text-ink-2">
                  I&apos;m a second-year computer science student at
                  Government Engineering College, Sheikhpura. Open to
                  collaboration, internships and good problems — or a plain
                  conversation about code.
                </p>
              </div>

              <div className="grid gap-3">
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
                        className="group flex items-center gap-3 border border-ink/20 bg-paper-2 px-4 py-3 transition-colors hover:border-ink/45 hover:bg-paper"
                      >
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
                      </a>
                    );
                  })}
              </div>
            </div>
          </Reveal>

          {/* form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="relative h-full border border-ink/25 bg-paper-2 p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-ink/15 pb-3">
                <span className="font-display text-lg font-semibold tracking-tight">
                  Write to me
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-forest">
                  Goes straight to my inbox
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
                    Your email *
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
                  placeholder="What's on your mind?"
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
                    Sent
                  </>
                ) : sending ? (
                  <>
                    <Send className="h-4 w-4 animate-pulse" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
