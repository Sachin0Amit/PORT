import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Goals } from "@/components/sections/Goals";
import { ParallaxBreak } from "@/components/sections/ParallaxBreak";

export const metadata: Metadata = {
  title: "About — Sachin Kumar",
  description:
    "Who is writing this notebook: the story, the schooling from Patna to GEC Sheikhpura, and the mission ahead.",
};

export default function AboutPage() {
  return (
    <>
      <div className="pt-16 sm:pt-20" />
      <About />
      <ParallaxBreak
        plate="A"
        title="Origin · Ascent · Dock"
        subtitle="Three waypoints, each one a little further from where the story starts."
      />
      <Education />
      <Goals />
    </>
  );
}
