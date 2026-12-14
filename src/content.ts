export type Category = "Web" | "Mobile" | "Backend";

export type Project = {
  id: string;
  title: string;
  summary: string;
  line: string;
  tags: readonly string[];
  category: Category;
  href?: string;
  linkLabel?: string;
  badges?: readonly string[];
  featured?: boolean;
  confidential?: boolean;
  mock?: "medical" | "mobile";
  frame: "laptop" | "phone";
};

export const profile = {
  name: "Shereen Ashraf",
  title: "Front-End Developer, React & React Native",
  location: "Fayoum, Egypt",
  email: "sherin.ashraaf.s1@gmail.com",
  linkedin: "https://linkedin.com/in/shereen-ashraf-66268b281",
  github: "https://github.com/ShereeenAshraf",
  expertex: "https://expertex.ai",
} as const;

export const roles = [
  "React Developer",
  "React Native Developer",
  "AI-assisted builder",
  "Instructor",
] as const;

export const nav = [
  { href: "#about", id: "about", label: "About" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#work", id: "work", label: "Work" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;

export const facts = [
  { value: 20, suffix: "", label: "Public repositories" },
  { value: 6, suffix: "", label: "Certificates" },
  { value: 9, suffix: "", label: "Month GameMaker track" },
] as const;

export const marquee = [
  "React",
  "React Native",
  "TypeScript",
  "Expo",
  "JavaScript",
  "Redux",
  "Zustand",
  "Figma",
  "Cursor",
  "Django",
  "Python",
  "REST APIs",
] as const;

export const experience = [
  {
    id: "expertex",
    current: true,
    dates: "2024 — Present",
    role: "Software Engineer",
    org: "Expertex",
    mark: "EX",
    summary:
      "Part of the team building Expertex AI's web platform and AI-powered mobile apps, working across front-end development with React and React Native.",
    tags: ["React", "React Native", "TypeScript", "Figma", "AI agents"],
    href: profile.expertex,
    linkLabel: "Visit Expertex",
  },
  {
    id: "techseeds",
    current: true,
    dates: "Present",
    role: "Instructor",
    org: "TechSeeds",
    mark: "TS",
    summary:
      "Teaching a nine-month game development track in GameMaker for ages 11 to 13, plus programming and AI for secondary-school students.",
    tags: ["Teaching", "GameMaker", "Programming", "AI"],
  },
] as const;

export const projects: readonly Project[] = [
  {
    id: "expertex",
    title: "Expertex AI web platform",
    summary:
      "Part of the front-end team on Expertex AI, a web platform for AI product photography and video ads. The interface is React and TypeScript. The code is private.",
    line: "Team front-end for the Expertex AI web platform.",
    tags: ["React", "TypeScript", "Figma"],
    frame: "laptop",
    category: "Web",
    href: profile.expertex,
    linkLabel: "Visit Expertex",
    badges: ["Team project", "Private code"],
    featured: true,
  },
  {
    id: "medical",
    title: "AI Medical Assistant",
    summary:
      "Contributing on the team building a React Native chat app. People upload lab results, X-rays, prescriptions, or medical reports, and an AI assistant reviews them and offers guidance.",
    line: "Confidential React Native chat app for medical documents.",
    tags: ["React Native"],
    frame: "phone",
    category: "Mobile",
    badges: ["Confidential, client project"],
    confidential: true,
    mock: "medical",
  },
  {
    id: "mobile",
    title: "AI-powered mobile app",
    summary:
      "Contributing on the team building a React Native and Expo mobile application. It is in progress.",
    line: "Confidential React Native app, still in progress.",
    tags: ["React Native", "Expo"],
    frame: "phone",
    category: "Mobile",
    badges: ["Confidential, client project", "In progress"],
    confidential: true,
    mock: "mobile",
  },
  {
    id: "rocket",
    title: "RocketBreaker",
    summary:
      "Midnight Galaxy Rocket Breaker, an arcade game built with Expo and React Native. Steer a rocket, break falling rocks, and chase a best score.",
    line: "An Expo arcade game: pilot a rocket and break rocks.",
    tags: ["React Native", "Expo"],
    frame: "phone",
    category: "Mobile",
    href: "https://github.com/ShereeenAshraf/RocketBreaker",
    linkLabel: "View code on GitHub",
  },
  {
    id: "restaurant",
    title: "Restaurant website",
    summary: "A restaurant website built with React and Bootstrap.",
    line: "A restaurant website in React and Bootstrap.",
    tags: ["React", "Bootstrap"],
    frame: "laptop",
    category: "Web",
    href: "https://github.com/ShereeenAshraf/Restrant_React",
    linkLabel: "View code on GitHub",
  },
  {
    id: "prayer",
    title: "Prayer times",
    summary: "A React app that uses an API to display Islamic prayer times.",
    line: "A React app that shows Islamic prayer times.",
    tags: ["React", "REST API"],
    frame: "laptop",
    category: "Web",
    href: "https://github.com/ShereeenAshraf/React_Prayer_Api",
    linkLabel: "View code on GitHub",
  },
  {
    id: "api",
    title: "E-commerce REST API",
    summary: "An e-commerce REST API built with Django.",
    line: "A Django REST API for an e-commerce catalogue.",
    tags: ["Python", "Django", "REST API"],
    frame: "laptop",
    category: "Backend",
    href: "https://github.com/ShereeenAshraf/Django_Ecommerce_API_Project",
    linkLabel: "View code on GitHub",
  },
  {
    id: "cafe",
    title: "Cake and coffee landing page",
    summary:
      "An animated landing page for a cake and coffee shop, built with HTML and CSS.",
    line: "An animated landing page for a cake and coffee shop.",
    tags: ["HTML", "CSS"],
    frame: "laptop",
    category: "Web",
    href: "https://github.com/ShereeenAshraf/cake-coffie_landing-page",
    linkLabel: "View code on GitHub",
  },
];

export const filters = ["All", "Web", "Mobile", "Backend"] as const;

export const skillGroups: readonly {
  title: string;
  note?: string;
  items?: readonly string[];
}[] = [
  {
    title: "Frontend",
    note: "Where most of my days go.",
    items: [
      "React",
      "React Native / Expo",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "Redux",
      "Context API",
      "Zustand",
      "REST APIs",
    ],
  },
  {
    title: "Backend",
    note: "Enough to build and read the API beside the interface.",
    items: ["Python", "Django", "SQL", "MongoDB"],
  },
  {
    title: "Tools",
    note: "Version control, devices, and design files.",
    items: [
      "Git / GitHub",
      "Android Studio",
      "Cursor",
      "Figma — working with designs, simple UI design",
    ],
  },
  {
    title: "AI-assisted development",
    note: "Working with AI agents and AI coding tools, including Cursor, to build and ship faster.",
  },
  {
    title: "Soft skills",
    note: "How I like to work with people.",
    items: [
      "Communication",
      "Teamwork",
      "Time management",
      "Leadership",
      "Creativity",
      "Problem solving",
      "Adaptability",
    ],
  },
];

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Intermediate" },
] as const;

export const strengths = [
  {
    title: "React & React Native",
    text: "Front-end engineering for responsive web and mobile apps, including Expo.",
  },
  {
    title: "Designs, implemented",
    text: "Turning designs into clean, pixel-accurate, performant interfaces.",
  },
  {
    title: "Figma & AI agents",
    text: "Working from Figma, including simple interface design, and shipping faster with Cursor and AI agents.",
  },
  {
    title: "Leadership & teaching",
    text: "Leading creative teams, and teaching programming, AI, and game development.",
  },
] as const;

export const leadership = [
  {
    role: "Team Leader",
    org: "Idea",
    detail: "Designing and Media Team",
    recognition: "Best Leader in the Community",
    years: "2022 — 2023",
  },
  {
    role: "Member",
    org: "3sheades",
    detail: "Designing and Media Team",
    recognition: "Super Member of the season",
    years: "2022 — 2023",
  },
  {
    role: "Member",
    org: "IEEE",
    detail: "Web Team",
    recognition: "Best Member",
    years: "2021 — 2023",
  },
] as const;

export const education = {
  degree: "BSc Computer Science and Artificial Intelligence",
  school: "Fayoum University",
  years: "2020 — 2024",
} as const;

export const certificates = [
  {
    name: "Web Design for Everybody: Basics of Web Development & Coding",
    issuer: "University of Michigan",
  },
  { name: "Version Control", issuer: "Meta" },
  { name: "Web Development with Django", issuer: "ITI" },
  { name: "Front End React", issuer: "ITI" },
  { name: "Employability Skills Track", issuer: "ASPIRE" },
  {
    name: "English Intermediate B1.2",
    issuer: "Università di Napoli Federico II",
  },
] as const;

export const interests = ["Code", "Design", "Learning", "Productivity", "Teaching"] as const;
