import type { Metadata } from "next";
import { Skills } from "@/components/sections/Skills";
import { Platforms } from "@/components/sections/Platforms";
import { ParallaxBreak } from "@/components/sections/ParallaxBreak";

export const metadata: Metadata = {
  title: "Skills — Sachin Kumar",
  description:
    "The working stack — languages, frameworks and tools in daily rotation — plus live signals from LeetCode, Codeforces and GitHub.",
};

export default function SkillsPage() {
  return (
    <>
      <div className="pt-16 sm:pt-20" />
      <Skills />
      <ParallaxBreak
        plate="C"
        title="Signals from the field"
        subtitle="Live readings pulled from the platforms where the work happens."
      />
      <Platforms />
    </>
  );
}
