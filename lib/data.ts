export const EMAIL = "EMAIL_PLACEHOLDER";

// TODO: set the real domain after deploying (used for canonical URL, Open Graph, robots and sitemap).
export const SITE_URL = "https://example.com";

export const profile = {
  name: "João Paulo Candido",
  title: "AI Automation & Software Engineer",
  location: "Remote from Brazil (UTC-3)",
  tagline: "Creativity and speed, wired together with AI.",
  github: "https://github.com/candidojoao",
  linkedin: "https://www.linkedin.com/in/joão-paulo-candido-2223a1304/",
  cv: "/cv.pdf",
};

export const about = [
  "I fell for AI because it's where creativity and speed finally meet. Puffle Hub is the clearest example: I took something I loved and turned it into a gamified hub where Claude Code, Codex and Grok run as specialized agents and work for me.",
  "By day I'm a Software Developer Intern at DB1 Group and a Software Engineering student at UniCesumar. I've been hooked on computers since I was six. Logic first, AI-native, always shipping.",
  "Off the keyboard: Santos FC, CS2, Rocket League, and 90s cult cinema (Fight Club, Pulp Fiction, Snatch).",
];

export const stats = [
  { value: 3000, suffix: "+", label: "users on a production platform" },
  { value: 4, suffix: "", label: "client projects running Íris" },
  { value: 5, suffix: "k+", label: "LinkedIn views on Puffle Hub" },
];

export type Project = {
  id: string;
  name: string;
  problem: string;
  built: string;
  stack: string[];
  result: string;
  href?: string;
};

export const projects: Project[] = [
  {
    id: "puffle-hub",
    name: "Puffle Hub",
    problem:
      "Coding agents are powerful alone, but juggling them by hand means copy-pasting context from one tool to the next.",
    built:
      "A local multi-agent orchestration hub where Claude Code, Codex and Grok work as specialized agents, delegating tasks between each other, wrapped in a gamified interface.",
    stack: ["Node.js", "MCP", "Claude Code", "Codex", "Grok"],
    result: "5k+ views on LinkedIn.",
    href: "https://github.com/candidojoao/puffle-hub",
  },
  {
    id: "study-mcp",
    name: "Study MCP server",
    problem:
      "University deadlines, grades and handouts live behind a platform that an AI assistant can't see.",
    built:
      "A read-only MCP server that connects Claude to my university platform: it checks deadlines and grades, then downloads and summarizes handouts.",
    stack: ["MCP", "Claude"],
    result: "Deadlines, grades and handout summaries one prompt away. Read-only by design.",
  },
  {
    id: "iris",
    name: "Íris",
    problem:
      "Project knowledge sits in the Azure DevOps Wiki while the day-to-day work happens in work items and Teams.",
    built:
      "An assistant I co-built with a colleague at work. It pulls the relevant wiki pages into the prompt, creates work items and notifies Teams.",
    stack: ["n8n", "Claude API", "Azure DevOps Wiki", "Microsoft Teams"],
    result: "Running in 4 client projects.",
  },
  {
    id: "3dpe",
    name: "3dPé",
    problem: "A real production platform with thousands of users, and one developer to own it end to end.",
    built: "Sole developer: backend, database and frontend of the whole platform.",
    stack: ["Node.js", "Express", "Knex", "PostgreSQL", "React", "TypeScript"],
    result: "3,000+ users.",
  },
];

export const sections = [
  { id: "top", label: "Home" },
  { id: "trace", label: "Agent trace" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const techStack = [
  "TypeScript", "JavaScript", "Node.js", "Express", "React", "PostgreSQL", "Knex",
  "n8n", "Claude API", "MCP", "Claude Code", "Docker", "Azure DevOps", "Git",
];

export const experience = [
  {
    when: "Feb 2026 — now",
    role: "Software Developer Intern",
    org: "DB1 Group (Lughy)",
    bullets: [
      "Sole developer of 3dPé, a production platform with 3,000+ users (Node.js, Express, Knex, PostgreSQL, React, TypeScript).",
      "Co-built Íris, an n8n + Claude API assistant running in 4 client projects.",
    ],
  },
  {
    when: "2024 — 2027",
    role: "B.Sc. Software Engineering",
    org: "UniCesumar",
    bullets: ["Started programming in C. Graduating in the 2nd semester of 2027."],
  },
];

export const statusFeed = [
  "> status: shipping",
  "> stack: TypeScript · Node.js · n8n · Claude API · MCP",
  "> location: Brazil (UTC-3), remote",
  "> currently: Software Developer Intern @ DB1 Group",
];
