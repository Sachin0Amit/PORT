import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Missing leaf — Sachin Kumar",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-4 py-24 sm:px-6">
      <div className="corner-marks relative w-full max-w-xl border border-ink/25 bg-paper-2 p-8 text-center sm:p-12">
        <div className="kicker text-clay">Page not found</div>
        <h1 className="display-tight mt-4 text-5xl sm:text-6xl">
          This leaf fell out
        </h1>
        <p className="pretty mx-auto mt-5 max-w-sm text-sm leading-relaxed text-ink-2">
          The page you asked for is not in this notebook. It may have been
          re-filed, renumbered, or it never existed at all. The rest of the
          record is intact.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-ink">
            Back to home
          </Link>
          <Link href="/about" className="btn-outline">
            Explore the site
          </Link>
        </div>
        <div className="mt-10 font-mono text-[9px] uppercase tracking-[0.24em] text-ink-3">
          Error 404
        </div>
      </div>
    </section>
  );
}
