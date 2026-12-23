import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

import { InkMotes } from "@/components/effects/InkMotes";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { KonamiEasterEgg } from "@/components/effects/KonamiEasterEgg";
import { ShortcutsHelp } from "@/components/effects/ShortcutsHelp";
import { BackToTop } from "@/components/effects/BackToTop";
import { SoundBindings } from "@/components/effects/SoundBindings";
import { BootSignal } from "@/components/effects/BootSignal";
import { PageTransition } from "@/components/effects/PageTransition";
import { RouteShortcuts } from "@/components/effects/RouteShortcuts";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sachin Kumar",
    template: "%s",
  },
  description:
    "Portfolio of Sachin Kumar — B.Tech CSE student at Government Engineering College, Sheikhpura. Aspiring software engineer, problem solver, and student of German and Japanese.",
  keywords: [
    "Sachin Kumar",
    "Portfolio",
    "Software Engineer",
    "B.Tech CSE",
    "Government Engineering College Sheikhpura",
    "Bihar",
    "Developer",
  ],
  authors: [{ name: "Sachin Kumar" }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Sachin Kumar",
    description:
      "Portfolio of a software engineer in training: coursework, credentials, live coding stats and letters.",
    siteName: "Sachin Kumar",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sachin Kumar",
    description:
      "Portfolio of a software engineer in training: coursework, credentials, live coding stats and letters.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="paper-bg font-sans antialiased">
        {/* Marks that scripts executed. CSS uses html:not(.js) to force
            reveal content visible when JS fails or is still loading.
            If React never boots (blocked/404 chunk after a dev rebuild),
            the timer below strips .js after 6s so the SSR'd page becomes
            visible again — the site can never stay permanently blank. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
  var d = document.documentElement;
  d.classList.add("js");
  window.__bootTimer = setTimeout(function(){
    d.classList.remove("js");
    window.__bootTimer = undefined;
  }, 6000);
})();`,
          }}
        />
        <div className="relative flex min-h-screen flex-col bg-paper text-ink">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <InkMotes density={1} />
          <div className="paper-grid pointer-events-none fixed inset-0 -z-[8] opacity-50" />

          <ScrollProgress />
          <Navbar />
          <BootSignal />
          <SoundBindings />
          <KonamiEasterEgg />
          <ShortcutsHelp />
          <BackToTop />
          <RouteShortcuts />

          <PageTransition>{children}</PageTransition>

          <Footer />
        </div>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--color-paper-2)",
              border: "1px solid rgba(27,24,19,0.2)",
              color: "var(--color-ink)",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              letterSpacing: "0.02em",
              boxShadow: "0 14px 34px -20px rgba(27,24,19,0.5)",
            },
          }}
        />
      </body>
    </html>
  );
}
