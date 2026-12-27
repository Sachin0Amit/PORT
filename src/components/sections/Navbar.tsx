"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

export const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Record", href: "/record" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

/**
 * Permanent horizontal top navigation bar.
 *
 * The six page links are ALWAYS visible in a single horizontal row —
 * at every viewport width. There is no hamburger, no dropdown, no
 * collapse: compact type below `sm`, full type at `lg` and up.
 * The bar itself is `fixed top-0` with a solid paper background, so it
 * stays pinned and visible while the page scrolls.
 */
export function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-[9700] border-b border-ink/15 bg-paper/95 shadow-[0_8px_30px_-24px_rgba(27,24,19,0.55)] backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="relative z-[9800] mx-auto flex h-16 max-w-7xl items-center gap-2 px-3 sm:gap-3 sm:px-6"
      >
        {/* Brand — logo mark always; name from `sm` */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2 sm:gap-3"
          aria-label="Sachin Kumar — home"
        >
          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center border border-ink/50 bg-paper-2 sm:h-9 sm:w-9">
            <span className="display-italic text-base leading-none text-clay sm:text-lg">
              S
            </span>
            <span className="absolute -bottom-px -right-px h-2 w-2 border-b border-r border-ink/40" />
          </span>
          <span className="hidden min-w-0 leading-tight sm:block">
            <span className="block whitespace-nowrap font-display text-[15px] font-semibold tracking-tight">
              Sachin Kumar
            </span>
          </span>
        </Link>

        {/* Page links — permanently visible horizontal row at every width.
            Ultra-compact under `sm`, standard from `lg`. */}
        <ul className="ml-auto flex min-w-0 items-center gap-0 sm:gap-0.5 lg:gap-1">
          {LINKS.map((l) => (
            <li key={l.href} className="min-w-0">
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`relative block whitespace-nowrap px-1 text-[11px] font-medium leading-8 transition-colors sm:px-2 sm:text-[12.5px] sm:leading-7 lg:px-3 lg:text-sm ${
                  isActive(l.href)
                    ? "text-clay"
                    : "text-ink-2 hover:text-ink"
                }`}
              >
                {l.label}
                <span
                  className={`absolute inset-x-0.5 bottom-0.5 h-0.5 origin-center rounded-full bg-clay transition-transform duration-300 sm:inset-x-2 lg:inset-x-3 ${
                    isActive(l.href) ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side utilities — desktop only, never displaces the links */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          {PROFILE.socials
            .filter((s) => ["GitHub", "LinkedIn"].includes(s.label))
            .map((s) => {
              const Icon = s.label === "GitHub" ? Github : Linkedin;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center border border-ink/20 text-ink-2 transition-colors hover:border-clay hover:text-clay"
                  aria-label={`${s.label} profile`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
        </div>
      </nav>
    </header>
  );
}
