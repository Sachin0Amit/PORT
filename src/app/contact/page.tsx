import type { Metadata } from "next";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { ParallaxBreak } from "@/components/sections/ParallaxBreak";

export const metadata: Metadata = {
  title: "Contact — Sachin Kumar",
  description:
    "Notes from classmates and teammates, plus a direct line to Sachin — questions, ideas and opportunities welcome.",
};

export default function ContactPage() {
  return (
    <>
      <div className="pt-16 sm:pt-20" />
      <Testimonials />
      <ParallaxBreak
        plate="D"
        title="Say hello"
        subtitle="Write something below — it lands straight in my inbox, and I answer every one."
      />
      <Contact />
    </>
  );
}
