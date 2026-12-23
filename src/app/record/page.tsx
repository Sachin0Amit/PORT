import type { Metadata } from "next";
import { Performance } from "@/components/sections/Performance";
import { Certificates } from "@/components/sections/Certificates";
import { Achievements } from "@/components/sections/Achievements";
import { ParallaxBreak } from "@/components/sections/ParallaxBreak";

export const metadata: Metadata = {
  title: "Record — Sachin Kumar",
  description:
    "The academic record: semester report cards, certificate vault and achievement insignia.",
};

export default function RecordPage() {
  return (
    <>
      <div className="pt-16 sm:pt-20" />
      <Performance />
      <Certificates />
      <ParallaxBreak
        plate="B"
        title="Proof, stamped and filed"
        subtitle="Achievements worth the ink they are printed with."
      />
      <Achievements />
    </>
  );
}
