import type { Metadata } from "next";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { ParallaxBreak } from "@/components/sections/ParallaxBreak";

export const metadata: Metadata = {
  title: "Contact — Sachin Kumar",
  description:
    "Notes from people I have worked with, and a desk to write your own letter. Every one reaches the same inbox and gets a reply within a day.",
};

export default function ContactPage() {
  return (
    <>
      <div className="pt-16 sm:pt-20" />
      <Testimonials />
      <ParallaxBreak
        plate="D"
        title="The letter desk"
        subtitle="No autoresponder on the other side — one student, one inbox, every letter read."
      />
      <Contact />
    </>
  );
}
