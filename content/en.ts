import type { Dictionary } from "./types";

// ✏️ Edit your English content here.
// Shared links (GitHub, email…) live in ./profile.ts so both languages stay in sync.
import { profile } from "./profile";

export const en: Dictionary = {
  meta: {
    title: "Ahmad Qosa — Full-stack Developer",
    description:
      "Portfolio of Ahmad Qosa, a full-stack developer building fast, thoughtful web applications.",
  },
  nav: {
    about: "About",
    skills: "Skills",
    projects: "Projects",
    journey: "Journey",
    contact: "Contact",
    switchLang: "عربي",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  ui: {
    station: "Station",
    flight: "Flight progress",
    altitude: "Altitude",
    km: "km",
    transmission: "Incoming transmission",
    planet: "Planet",
    projectsHint: "Pick a planet to explore the project",
    signal: "Channel open — awaiting your signal",
  },
  hero: {
    status: "Available for new missions",
    greeting: "Hello, universe — I'm",
    name: "Ahmad Qosa",
    role: "Full-stack Developer",
    tagline:
      "I build fast, thoughtful web applications — from the interface you touch to the servers and databases orbiting behind it.",
    ctaPrimary: "Explore my work",
    ctaSecondary: "Get in touch",
    scroll: "Scroll to launch",
  },
  about: {
    kicker: "01 · About",
    title: "Mission briefing",
    paragraphs: [
      "I'm a full-stack developer who loves turning ideas into products people enjoy using. I care about clean architecture on the backend, and smooth, accessible experiences on the frontend.",
      "Most of my work lives in the JavaScript universe — React and Next.js on the frontend, Laravel with SQL and NoSQL databases on the server — and I'm always exploring new tools to build better software, faster.",
    ],
    stats: [
      { value: "3+", label: "Years of building" },
      { value: "3+", label: "Projects completed" },
      { value: "∞", label: "Curiosity" },
    ],
  },
  skills: {
    kicker: "02 · Skills",
    title: "Instruments on board",
    groups: [
      {
        title: "Frontend",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML & CSS"],
      },
      {
        title: "Backend",
        items: ["Laravel", "REST APIs", "Auth & Security", "Prisma"],
      },
      {
        title: "Databases",
        items: ["MaryaDB", "Nosql", "MySQL", "Redis"],
      },
      {
        title: "Tools & DevOps",
        items: ["Git & GitHub", "Docker", "Vercel", "Railway", "Figma"],
      },
    ],
  },
  projects: {
    kicker: "03 · Projects",
    title: "Worlds I've built",
    liveLabel: "Live demo",
    codeLabel: "Source code",
    items: [
      {
        title: "UrbanFit API",
        description:
          "A complete e-commerce platform with product search, a cart, secure checkout and an admin dashboard for managing orders.",
        tags: ["Laravel", "MySQL", "Rast API", "Auth", "Elquant"],
        live: "https://www.urbanfit.art/User/landing",
        planet: ["#8bef77", "#0f430a"],
      },
      {
        title: "UrbanFit Store",
        description:
         "The frontend for the UrbanFit e-commerce store, built with Next.js and connected to a Laravel API.",
        tags: ["React", "Next.js", "API", "Proxi"],
        live: "https://www.urbanfit.art/User/landing",
        planet: ["#40e01f", "#18680d"],
      },
      {
        title: "Income Managment",
        description: "An app for managing monthly expenses, purchases and income.",
        tags: ["Laravel", "Blade", "Elquant", "Auth"],
        live: profile.placeholderLink,
        code: profile.github,
        planet: ["#b6f5a8", "#238f12"],
      },
      {
        title: "Telegram UI Clone",
        description:
          "A mobile app that recreates the Telegram interface, built with React Native and TypeScript.",
        tags: ["React Native", "TypeScript", "Mobile App"],
        live: "", // ✏️ Put the live demo link here (button stays hidden while empty)
        code: "", // ✏️ Put the source code link here (button stays hidden while empty)
        planet: ["#7df0c0", "#0b4a38"],
      },
    ],
  },
  journey: {
    kicker: "04 · Journey",
    title: "Flight log",
    workLabel: "Work",
    educationLabel: "Education",
    items: [
      {
        period: "2024 — Present",
        title: "Full-stack Developer",
        place: "Freelance",
        description:
          "Designing and delivering complete web applications for clients — from database design all the way to deployment.",
        kind: "work",
      },
      {
        period: "2020 — 2024",
        title: "B.Sc. in Information Technology — Web Computing",
        place: "Islamic University of Gaza",
        description:
          "Focused on software engineering, data structures, databases and web technologies.",
        kind: "education",
      },
      {
        period: "2019 — 2020",
        title: "Programming Enthusiast",
        place: "Self-taught",
        description:
          "Passionate about learning to code and always chasing my ambition — and today, thank God, I'm a graduate of the Faculty of Information Technology.",
        kind: "work",
      },
    ],
  },
  contact: {
    kicker: "05 · Contact",
    title: "Open a channel",
    text: "Have a project idea, a job opportunity, or just want to say hi? My inbox is always open — I'll get back to you as soon as I can.",
    emailLabel: "Send me an email",
    copyLabel: "Copy email",
    copiedLabel: "Copied",
    email: profile.email,
    socials: profile.socials,
  },
  footer: {
    line: "Crafted among the stars",
    built: "Built with Next.js & Three.js",
  },
};
