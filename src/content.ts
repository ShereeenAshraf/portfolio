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
  secondHref?: string;
  secondLabel?: string;
  badges?: readonly string[];
  featured?: boolean;
  confidential?: boolean;
  mock?: "chat" | "store";
  panel?: "api";
  label: string;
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
  { href: "#work", id: "work", label: "Work" },
  { href: "#skills", id: "skills", label: "Expertise" },
  { href: "#experience", id: "experience", label: "Journey" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;

export const facts = [
  { value: 20, suffix: "", label: "Public repositories" },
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
    summary: "Part of the team building the Expertex AI web platform and mobile app.",
    tags: ["React", "React Native", "TypeScript", "Figma", "Cursor"],
    href: profile.expertex,
    linkLabel: "Visit Expertex",
  },
  {
    id: "techseeds",
    current: true,
    dates: "Present",
    role: "Game Development Instructor",
    org: "TechSeeds",
    mark: "TS",
    summary: "Teaching game development in GameMaker to kids.",
    tags: ["GameMaker", "Teaching"],
  },
] as const;

export const projects: readonly Project[] = [
  {
    id: "expertex",
    title: "Expertex AI",
    summary: "Team front-end work on the Expertex AI web platform for AI product photography and video ads.",
    line: "Team front-end work on the Expertex AI web platform for AI product photography and video ads.",
    label: "Web platform · Team project",
    tags: ["React", "TypeScript", "Figma"],
    frame: "laptop",
    category: "Web",
    href: profile.expertex,
    linkLabel: "Live demo",
    badges: ["Private code"],
    featured: true,
  },
  {
    id: "chat",
    title: "AI Chat Assistant",
    summary: "Team work on a confidential conversational AI chat app for mobile.",
    line: "Conversational AI chat experience for mobile.",
    label: "Mobile · AI",
    tags: ["React Native", "TypeScript", "AI"],
    frame: "phone",
    category: "Mobile",
    badges: ["Confidential", "Team project"],
    confidential: true,
    mock: "chat",
  },
  {
    id: "store",
    title: "Fashion Store App",
    summary: "Team work on a confidential clothing shop for mobile.",
    line: "Mobile shopping experience for a fashion brand.",
    label: "Mobile · E-commerce",
    tags: ["React Native", "TypeScript"],
    frame: "phone",
    category: "Mobile",
    badges: ["Confidential", "Team project"],
    confidential: true,
    mock: "store",
  },
  {
    id: "glowing",
    title: "Glowing Skincare",
    summary:
      "A responsive skincare storefront with a hero banner, collections, product grids, offers and a blog, plus a mobile menu, sticky header and scroll-reveal effects.",
    line: "A responsive skincare storefront with a hero banner, collections, product grids, offers and a blog, plus a mobile menu, sticky header and scroll-reveal effects.",
    label: "Web · Front-end",
    tags: ["HTML", "CSS", "JavaScript"],
    frame: "laptop",
    category: "Web",
    href: "https://shereeenashraf.github.io/Glowing_website/",
    linkLabel: "Live demo",
    secondHref: "https://github.com/ShereeenAshraf/Glowing_website",
    secondLabel: "GitHub",
  },
  {
    id: "boutique",
    title: "Boutique E-Commerce",
    summary:
      "A Django online store for women's fashion, with a product catalog, a cookie-based cart for guests, AJAX cart updates and a checkout that saves the shipping address.",
    line: "A Django online store for women's fashion, with a product catalog, a cookie-based cart for guests, AJAX cart updates and a checkout that saves the shipping address.",
    label: "Full-stack · Django",
    tags: ["Django", "Python", "JavaScript", "Bootstrap"],
    frame: "laptop",
    category: "Web",
    href: "https://github.com/ShereeenAshraf/Ecommerce-websit",
    linkLabel: "GitHub",
  },
  {
    id: "feane",
    title: "Feane Restaurant",
    summary: "A Django restaurant website with a database-driven menu filtered by category and a table booking form.",
    line: "A Django restaurant website with a database-driven menu filtered by category and a table booking form.",
    label: "Web app · Django",
    tags: ["Django", "Python", "Bootstrap", "jQuery"],
    frame: "laptop",
    category: "Web",
    href: "https://github.com/ShereeenAshraf/Fast_food_websit_django",
    linkLabel: "GitHub",
  },
  {
    id: "rocket",
    title: "Rocket Breaker",
    summary: "An Expo game: swipe a rocket, fire a neon beam, and break falling rocks.",
    line: "An Expo game: swipe a rocket, fire a neon beam, and break falling rocks.",
    label: "Game",
    tags: ["React Native", "Expo", "TypeScript"],
    frame: "phone",
    category: "Mobile",
    href: "https://github.com/ShereeenAshraf/RocketBreaker",
    linkLabel: "GitHub",
  },
  {
    id: "restaurant",
    title: "Restaurant Experience",
    summary: "A React and Bootstrap page of dishes, with photos, prep times, and prices.",
    line: "A React and Bootstrap page of dishes, with photos, prep times, and prices.",
    label: "Web app",
    tags: ["React", "Bootstrap"],
    frame: "laptop",
    category: "Web",
    href: "https://github.com/ShereeenAshraf/Restrant_React",
    linkLabel: "GitHub",
  },
  {
    id: "prayer",
    title: "Prayer Times",
    summary: "The times are loaded from the Aladhan API.",
    line: "A React page of Fajr, Dhuhr, Asr, Maghrib, and Isha times for Egyptian cities.",
    label: "Web app",
    tags: ["React"],
    frame: "laptop",
    category: "Web",
    href: "https://github.com/ShereeenAshraf/React_Prayer_Api",
    linkLabel: "GitHub",
  },
  {
    id: "api",
    title: "E-commerce API",
    summary: "The repo has no storefront. It covers product reviews, orders, and accounts.",
    line: "A Django REST API for products, reviews, orders, and user accounts.",
    label: "Backend API",
    tags: ["Python", "Django", "Django REST framework"],
    frame: "laptop",
    category: "Backend",
    panel: "api",
    href: "https://github.com/ShereeenAshraf/Django_Ecommerce_API_Project",
    linkLabel: "GitHub",
  },
  {
    id: "cafe",
    title: "Cake & Coffee",
    summary: "The hero images move with the pointer.",
    line: "An animated HTML landing page for a cake and coffee shop, with a hero, products, and contact.",
    label: "Landing page",
    tags: ["HTML", "CSS", "JavaScript", "GSAP"],
    frame: "laptop",
    category: "Web",
    href: "https://github.com/ShereeenAshraf/cake-coffie_landing-page",
    linkLabel: "GitHub",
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
