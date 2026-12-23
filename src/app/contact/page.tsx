import type { Metadata } from "next";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { ParallaxBreak } from "@/components/sections/ParallaxBreak";

export const metadata: Metadata = {
  title: "Contact — Sachin Kumar",
  description:
    "Letters from people I have worked with, and a channel to write your own. Frequencies monitored around the clock.",
};

export default function ContactPage() {
  return (
    <>
      <div className="pt-16 sm:pt-20" />
      <Testimonials />
      <ParallaxBreak
        plate="D"
        title="Open a channel"
        subtitle="Frequencies monitored around the clock. Letters welcome."
      />
      <Contact />
    </>
  );
}
