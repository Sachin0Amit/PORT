"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Send, ShieldCheck, Star, X } from "lucide-react";
import { toast } from "sonner";
import { playSound } from "@/hooks/use-sound";

const ACCENTS = [
  { value: "clay", label: "Clay", color: "#a8441c" },
  { value: "forest", label: "Forest", color: "#1e4b38" },
  { value: "ochre", label: "Ochre", color: "#96711f" },
] as const;

/** Letter of recommendation: name, role, relation, verification, stars, quote. */
export function TestimonialForm({ onSubmitted }: { onSubmitted: () => void }) {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [rating, setRating] = useState(5);
  const [accent, setAccent] = useState<(typeof ACCENTS)[number]["value"]>("clay");
  const [form, setForm] = useState({
    author: "",
    role: "",
    relation: "",
    quote: "",
    verifyLink: "",
  });

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.author || !form.role || !form.quote) {
      toast.error("Letter incomplete", {
        description: "Name, role and your testimonial are required.",
      });
      return;
    }
    if (form.quote.trim().length < 10) {
      toast.error("Letter too short", {
        description: "Please write at least 10 characters.",
      });
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, rating, accent }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "The note didn't go through");
      }
      playSound("success");
      toast.success("Letter filed", {
        description: "Your note has been added to the record.",
      });
      setForm({ author: "", role: "", relation: "", quote: "", verifyLink: "" });
      setRating(5);
      setAccent("clay");
      setOpen(false);
      onSubmitted();
    } catch (err) {
      toast.error("Could not file the letter", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          playSound("open");
          setOpen(true);
        }}
        className="btn-ink"
      >
        <Send className="h-3.5 w-3.5" />
        Leave a note
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9920] flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-ink/35 backdrop-blur-[3px]"
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Leave a testimonial"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden border border-ink/25 bg-paper-2 shadow-[0_40px_90px_-35px_rgba(27,24,19,0.6)]"
            >
              <div className="flex items-center justify-between border-b border-ink/15 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center border border-forest/40 text-forest">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-display text-base font-semibold">
                      File a letter
                    </div>
                    <div className="font-mono text-[8px] uppercase tracking-[0.2em] text-ink-3">
                      Tell the record who you are
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-8 w-8 items-center justify-center border border-ink/20 text-ink-2 transition-colors hover:border-ink/45 hover:text-ink"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form
                onSubmit={onSubmit}
                className="overflow-y-auto p-5"
              >
                <div className="mb-4 border border-ink/15 bg-paper p-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-forest" />
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-3">
                      Identity check
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-ink-2">
                    A verification link (LinkedIn, GitHub or email) helps readers
                    trust your note. It is optional and never shown publicly.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="kicker text-[8px] text-ink-3">Name *</span>
                    <input
                      className="field mt-1.5"
                      value={form.author}
                      onChange={(e) => setForm({ ...form, author: e.target.value })}
                      placeholder="Your name"
                      maxLength={120}
                    />
                  </label>
                  <label className="block">
                    <span className="kicker text-[8px] text-ink-3">Role *</span>
                    <input
                      className="field mt-1.5"
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      placeholder="What you do"
                      maxLength={120}
                    />
                  </label>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="kicker text-[8px] text-ink-3">
                      Relation
                    </span>
                    <input
                      className="field mt-1.5"
                      value={form.relation}
                      onChange={(e) => setForm({ ...form, relation: e.target.value })}
                      placeholder="e.g. Classmate"
                      maxLength={120}
                    />
                  </label>
                  <label className="block">
                    <span className="kicker text-[8px] text-ink-3">
                      Verification
                    </span>
                    <input
                      className="field mt-1.5"
                      value={form.verifyLink}
                      onChange={(e) =>
                        setForm({ ...form, verifyLink: e.target.value })
                      }
                      placeholder="https:// or email"
                      maxLength={300}
                    />
                  </label>
                </div>

                <label className="mt-4 block">
                  <span className="kicker text-[8px] text-ink-3">
                    Your note *
                  </span>
                  <textarea
                    className="field mt-1.5 resize-none"
                    rows={4}
                    value={form.quote}
                    onChange={(e) => setForm({ ...form, quote: e.target.value })}
                    placeholder="What should the record say?"
                    maxLength={600}
                  />
                  <span className="mt-1 block text-right font-mono text-[9px] text-ink-3">
                    {form.quote.length} / 600
                  </span>
                </label>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-4">
                  <div>
                    <div className="kicker mb-1.5 text-[8px] text-ink-3">Rating</div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setRating(n)}
                          aria-label={`${n} stars`}
                          className="p-0.5"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              n <= rating
                                ? "fill-clay text-clay"
                                : "text-ink/25"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="kicker mb-1.5 text-[8px] text-ink-3">
                      Ink colour
                    </div>
                    <div className="flex gap-1.5">
                      {ACCENTS.map((a) => (
                        <button
                          key={a.value}
                          type="button"
                          onClick={() => setAccent(a.value)}
                          aria-label={`Ink ${a.label}`}
                          className={`h-5 w-5 border ${
                            accent === a.value
                              ? "border-ink"
                              : "border-transparent"
                          }`}
                          style={{ background: a.color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="btn-ink mt-5 w-full justify-center disabled:opacity-60"
                >
                  {sending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Filing…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      File the letter
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
