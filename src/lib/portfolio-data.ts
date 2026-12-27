/**
 * Central portfolio data for Sachin Kumar.
 * Every fact carried over from the original portfolio; presentation
 * rewritten for the editorial field-journal design.
 */

export interface ProjectItem {
  title: string;
  codename: string;
  tagline: string;
  description: string;
  stack: string[];
  status: string;
  progress: number;
  accent: "clay" | "forest" | "ochre";
  glyph: string;
  longDescription: string;
  features: string[];
  metrics: { label: string; value: string }[];
  image: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  issuerTagline: string;
  certId: string;
  issueDate: string;
  duration: string;
  trainer: string;
  verifyEmail?: string;
  image: string;
  skills: string[];
  accent: "clay" | "forest" | "ochre";
  codename: string;
  /** Exam score, when the certificate records one (e.g. "95.00%"). */
  score?: string;
  /** Credit weight of the training, when the certificate records one. */
  credits?: number;
  /** How the exam was administered, when noted on the certificate. */
  examNote?: string;
}

export const PROFILE = {
  name: "Sachin Kumar",
  firstName: "Sachin",
  lastName: "Kumar",
  initials: "SK",
  role: "Software engineer in training",
  callsign: "CSE · YEAR TWO",
  origin: "Bihar, India",
  originCodename: "25.6° N · 85.1° E",
  tagline:
    "An engineering student from Bihar, learning to build software that holds up in the real world.",
  status: "OPEN TO WORK",
  bio: [
    "I am Sachin Kumar, a computer science undergraduate at Government Engineering College, Sheikhpura. I grew up in Bihar, and most of what I know about building software I learned by taking things apart, reading more than I needed to, and rewriting until the logic held.",
    "Right now I am in my second year of a B.Tech in Computer Science, carrying an 8.1 SGPA from the first semester and a 7.9 from the second. My long game is to become a senior software engineer, and along the way to pick up German and Japanese — two languages that reward precision, which is the same discipline I want in my code.",
  ],
  education: [
    {
      phase: "FOUNDATION",
      title: "10th Standard",
      place: "New Era High School, Patna",
      location: "Patna, Bihar",
      period: "Origin",
      detail:
        "First contact with structured knowledge. Mathematics and science ignited the curiosity that would later power my engineering journey.",
      glyph: "01",
      years: "Matriculation",
    },
    {
      phase: "TRAJECTORY",
      title: "12th Standard",
      place: "Manas Bhumi Senior Secondary School",
      location: "Nalanda, Bihar",
      period: "Intermediate",
      detail:
        "Sharpened analytical cores in the land of ancient Nalanda University. Physics and mathematics calibrated the launch vector toward computer science.",
      glyph: "02",
      years: "Intermediate",
    },
    {
      phase: "CURRENT ORBIT",
      title: "B.Tech in CSE — 2nd Year",
      place: "Government Engineering College, Sheikhpura",
      location: "Sheikhpura, Bihar",
      period: "Present",
      detail:
        "Orbiting the Computer Science & Engineering curriculum. Two semesters logged — an 8.1 SGPA, then a 7.9 — trajectory stable, sights set higher.",
      glyph: "03",
      years: "2024 — present",
    },
  ],
  performance: {
    programme: "B.Tech — Computer Science & Engineering",
    note: "Two terms on the books. Engines nominal; the 9.0 orbit remains the target.",
    targetSgpa: 9,
    semesters: [
      { label: "Semester 01", sgpa: 8.1, note: "Distinction band — first attempt" },
      { label: "Semester 02", sgpa: 7.9, note: "Cleared in first attempt" },
    ],
  },
  skills: [
    {
      category: "Core engineering",
      items: [
        { name: "C / C++", level: 72 },
        { name: "Python", level: 65 },
        { name: "Data structures", level: 68 },
        { name: "OOP", level: 70 },
      ],
    },
    {
      category: "Web & tools",
      items: [
        { name: "HTML / CSS", level: 78 },
        { name: "JavaScript", level: 60 },
        { name: "Git", level: 55 },
        { name: "Linux", level: 50 },
      ],
    },
    {
      category: "In transit",
      items: [
        { name: "React / Next.js", level: 45 },
        { name: "Databases", level: 40 },
        { name: "Problem solving", level: 75 },
        { name: "Algorithms", level: 62 },
      ],
    },
  ],
  goals: [
    {
      title: "Become a software engineer",
      codename: "MISSION 01",
      description:
        "Evolve into a production-grade software engineer capable of architecting systems that scale across continents and, one day, star systems.",
      progress: 38,
      eta: "In progress",
    },
    {
      title: "Learn German",
      codename: "MISSION 02",
      description:
        "Tune my neural net to the German linguistic frequency — the language of engineers, philosophers, and precision machinery.",
      progress: 12,
      eta: "Acquiring",
    },
    {
      title: "Learn Japanese",
      codename: "MISSION 03",
      description:
        "Sync with the Japanese linguistic protocol — the tongue of craft, minimalism, and relentless improvement (kaizen).",
      progress: 8,
      eta: "Acquiring",
    },
  ],
  stats: [
    { label: "SGPA", value: "8.0", unit: "avg / 10" },
    { label: "Year", value: "2nd", unit: "B.Tech" },
    { label: "Languages", value: "3", unit: "target" },
    { label: "Origin", value: "Bihar", unit: "India" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Sachin0Amit", handle: "@Sachin0Amit" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sachin-kumar-351014166/",
      handle: "in/sachin-kumar-351014166",
    },
    {
      label: "Email",
      href: "mailto:sachinamit7144097@gmail.com",
      handle: "sachinamit7144097@gmail.com",
    },
  ],
  projects: [] as ProjectItem[],
  achievements: [
    {
      title: "SGPA ledger",
      value: "8.1 · 7.9",
      detail: "Semesters 01–02, CSE",
      icon: "gauge",
      accent: "clay",
    },
    {
      title: "CSE sophomore",
      value: "Y2",
      detail: "Govt. Engineering College, Sheikhpura",
      icon: "graduation",
      accent: "forest",
    },
    {
      title: "Polyglot cadet",
      value: "3",
      detail: "Target: EN · DE · JP",
      icon: "languages",
      accent: "ochre",
    },
    {
      title: "Open-source initiate",
      value: "∞",
      detail: "First PRs shipped",
      icon: "git",
      accent: "clay",
    },
    {
      title: "Problem solver",
      value: "200+",
      detail: "DSA problems cleared",
      icon: "cpu",
      accent: "forest",
      links: [
        { label: "LeetCode", href: "https://leetcode.com/u/sachin0amit" },
        { label: "Codeforces", href: "https://codeforces.com/profile/DragoSachin" },
      ],
    },
    {
      title: "Bihar origin",
      value: "IND",
      detail: "Sector: Earth · East",
      icon: "map",
      accent: "ochre",
    },
  ],
  nowPlaying: {
    learning: "Data structures & algorithms",
    building: "This portfolio",
    reading: "Clean Code — Robert C. Martin",
    listening: "Synthwave / lo-fi space ambient",
    location: "Sheikhpura, Bihar",
    mood: "Hyper-focused",
  },
  certificates: [
    {
      title: "Full Stack Web Development Program",
      issuer: "TechBairn",
      issuerTagline: "Let's accelerate the future",
      certId: "TB2601020030",
      issueDate: "24 Aug 2026",
      duration: "11 Jan 2026 – 23 Jun 2026",
      trainer: "Mr. Rakesh Deka",
      verifyEmail: "info@techbairn.com",
      image: "/assets/cert-techbairn-fullstack.jpg",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "REST APIs",
        "Git",
        "Deployment",
      ],
      accent: "clay",
      codename: "CREDENTIAL 01",
    },
    {
      title: "Java Training",
      issuer: "EduPyramids — SINE, IIT Bombay",
      issuerTagline:
        "Skill development programme, organised at Government Engineering College, Sheikhpura",
      certId: "4583871XLV",
      issueDate: "17 Dec 2026",
      duration: "Training + proctored online exam",
      trainer: "Anand Raj — organiser · Ankit Kumar — invigilator",
      image: "/assets/cert-java-edupyramids.jpg",
      skills: ["Java", "Object-oriented programming"],
      accent: "forest",
      codename: "CREDENTIAL 02",
      score: "95.00%",
      credits: 4,
      examNote: "Online exam conducted remotely from IIT Bombay",
    },
    {
      title: "HTML Training",
      issuer: "EduPyramids — SINE, IIT Bombay",
      issuerTagline:
        "Skill development programme, organised at Government Engineering College, Sheikhpura",
      certId: "4583871HD2",
      issueDate: "17 Dec 2026",
      duration: "Training + proctored online exam",
      trainer: "Anand Raj — organiser · Ankit Kumar — invigilator",
      image: "/assets/cert-html-edupyramids.jpg",
      skills: ["HTML", "Semantic markup"],
      accent: "clay",
      codename: "CREDENTIAL 03",
      score: "87.50%",
      credits: 1,
      examNote: "Online exam conducted remotely from IIT Bombay",
    },
    {
      title: "CSS Training",
      issuer: "EduPyramids — SINE, IIT Bombay",
      issuerTagline:
        "Skill development programme, organised at Government Engineering College, Sheikhpura",
      certId: "4583871QFV",
      issueDate: "17 Dec 2026",
      duration: "Training + proctored online exam",
      trainer: "Anand Raj — organiser · Ankit Kumar — invigilator",
      image: "/assets/cert-css-edupyramids.jpg",
      skills: ["CSS", "Responsive styling"],
      accent: "ochre",
      codename: "CREDENTIAL 04",
      score: "97.50%",
      credits: 2,
      examNote: "Online exam conducted remotely from IIT Bombay",
    },
  ] as CertificateItem[],
};

export type Profile = typeof PROFILE;
