"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Hash, CalendarDays, UserRound, Mail, ShieldCheck, Target, Layers, Globe } from "lucide-react";
import { playSound } from "@/hooks/use-sound";
import type { Profile } from "@/lib/portfolio-data";

type Certificate = Profile["certificates"][number];

/** Full certificate record, presented as a filed document. */
export function CertificateDialog({
  certificate,
  onClose,
}: {
  certificate: Certificate | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!certificate) return;
    playSound("open");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      playSound("close");
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9920] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-ink/35 backdrop-blur-[3px]"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={certificate.title}
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 22, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden border border-ink/25 bg-paper-2 shadow-[0_40px_90px_-35px_rgba(27,24,19,0.6)]"
          >
            {/* header */}
            <div className="flex items-center justify-between gap-4 border-b border-ink/15 px-5 py-4 sm:px-7">
              <div>
                <div className="kicker text-clay">{certificate.codename}</div>
                <h3 className="display-tight mt-1 text-xl sm:text-2xl">
                  {certificate.title}
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close certificate"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink/20 text-ink-2 transition-colors hover:border-ink/45 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* body */}
            <div className="overflow-y-auto p-5 sm:p-7">
              <div className="grid gap-6 md:grid-cols-[1.25fr_1fr]">
                <div className="corner-marks relative border border-ink/20 bg-paper p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate`}
                    className="w-full border border-ink/15 object-cover"
                  />
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="kicker text-[9px] text-ink-3">Issued by</div>
                    <div className="mt-1 font-display text-lg">
                      {certificate.issuer}
                    </div>
                    <div className="font-mono text-[10px] text-ink-3">
                      {certificate.issuerTagline}
                    </div>
                  </div>

                  <dl className="divide-y divide-ink/12 border-y border-ink/12">
                    <Row icon={Hash} label="Credential ID" value={certificate.certId} mono />
                    <Row icon={CalendarDays} label="Issued" value={certificate.issueDate} />
                    <Row icon={CalendarDays} label="Duration" value={certificate.duration} />
                    <Row icon={UserRound} label="Trainer" value={certificate.trainer} />
                    {certificate.score ? (
                      <Row icon={Target} label="Exam score" value={certificate.score} mono />
                    ) : null}
                    {certificate.credits != null ? (
                      <Row icon={Layers} label="Credits" value={String(certificate.credits)} mono />
                    ) : null}
                    {certificate.examNote ? (
                      <Row icon={Globe} label="Exam" value={certificate.examNote} />
                    ) : null}
                    {certificate.verifyEmail ? (
                      <Row icon={Mail} label="Verification" value={certificate.verifyEmail} mono />
                    ) : null}
                  </dl>

                  <div className="flex items-center gap-2 text-forest">
                    <ShieldCheck className="h-4 w-4" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                      Verified credential
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-ink/15 pt-5">
                <div className="kicker mb-3 text-[9px] text-ink-3">
                  Skills covered
                </div>
                <div className="flex flex-wrap gap-2">
                  {certificate.skills.map((s) => (
                    <span
                      key={s}
                      className="border border-ink/20 bg-paper px-2.5 py-1 font-mono text-[10px] text-ink-2"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Row({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: typeof Hash;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-start gap-3 py-2.5">
      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay" />
      <div className="min-w-0">
        <dt className="font-mono text-[8px] uppercase tracking-[0.2em] text-ink-3">
          {label}
        </dt>
        <dd
          className={`mt-0.5 text-sm text-ink ${mono ? "font-mono text-[12px]" : ""}`}
        >
          {value}
        </dd>
      </div>
    </div>
  );
}
