import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { PageTurn } from "@/components/sections/PageTurn";

export const metadata: Metadata = {
  title: "Sachin Kumar",
  description:
    "Portfolio of Sachin Kumar — B.Tech CSE student at Government Engineering College, Sheikhpura. Aspiring software engineer, problem solver, and student of German and Japanese.",
  openGraph: {
    title: "Sachin Kumar",
    description:
      "Portfolio of a software engineer in training: coursework, credentials, live coding stats and letters.",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <PageTurn
        plate="00"
        next={{
          label: "Next page",
          title: "Who is writing this notebook",
          desc: "The story, the schooling and the mission — the first entry of the record.",
          href: "/about",
        }}
      />
    </>
  );
}
