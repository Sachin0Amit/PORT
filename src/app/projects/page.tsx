import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projects — Sachin Kumar",
  description:
    "Project archive — currently empty while core foundations and upcoming builds are in progress.",
};

export default function ProjectsPage() {
  return (
    <>
      <div className="pt-16 sm:pt-20" />
      <Projects />
    </>
  );
}
