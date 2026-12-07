export const EMAIL = "EMAIL_PLACEHOLDER";

// TODO: set the real domain after deploying (used for canonical URL, Open Graph, robots and sitemap).
export const SITE_URL = "https://example.com";

export const profile = {
  name: "João Paulo Candido",
  title: "Software Developer Intern · AI & Software Engineering",
  location: "Maringá, Brazil (UTC-3) · open to remote",
  tagline: "I take ideas off paper fast, and I build them with AI-assisted development (Claude Code).",
  github: "https://github.com/candidojoao",
  linkedin: "https://www.linkedin.com/in/joão-paulo-candido-2223a1304/",
  cv: "/cv.pdf",
};

export const about = [
  "I'm João Paulo Candido, from Maringá, Paraná. I've been hooked on computers since I was six. I'm curious and hands-on: I get ideas off the page quickly, and I use AI tools every day — Claude Code, n8n, MCP — as part of how I work. That's AI-assisted development (Claude Code), used with intent.",
  "By day I'm a Software Developer Intern at Lughy (DB1 Group), working at a junior level, and a Software Engineering student at UniCesumar (since February 2024, graduating in the second semester of 2027). I write structure and specs before I code, start with an MVP to see if an idea holds, and change course when the data isn't there. My English is advanced — I studied at a bilingual school, Saint Helena. I'm looking for junior software and AI engineering roles, including remote and international ones.",
  "Puffle Hub is the clearest picture of how I like to build: I took something I loved, inspired by a childhood game, and turned it into a gamified AI office where each character is an agent. Technical work, with a playful touch.",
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
  builtTitle?: string;
  stack: string[];
  result: string;
  href?: string;
  status?: "mvp" | "in-progress";
};

export const projects: Project[] = [
  {
    id: "3dpe",
    name: "3dPé",
    problem: "A real production platform with thousands of users, and one developer to own it end to end.",
    built:
      "Sole developer of the full-stack platform: backend, database and frontend (Node.js, Express, Knex, TypeScript, React, PostgreSQL).",
    stack: ["Node.js", "Express", "Knex", "TypeScript", "React", "PostgreSQL"],
    result: "3,000+ users.",
  },
  {
    id: "puffle-hub",
    name: "Puffle Hub",
    problem:
      "Coding agents are powerful alone, but juggling them by hand means copy-pasting context from one tool to the next.",
    built:
      "A gamified AI office that runs locally, inspired by a childhood game. Each character is an agent: Claude Code as orchestrator, Grok for code review, and Codex as a specialized agent. It has a CLI, MCP so the agents can talk to each other, and design specs.",
    stack: ["Node.js", "MCP", "CLI", "Claude Code", "Grok", "Codex"],
    result: "5k+ views on LinkedIn.",
    href: "https://github.com/candidojoao/puffle-hub",
  },
  {
    id: "iris",
    name: "Íris",
    problem: "Demand management was split across Azure DevOps and Teams, and the work of moving it along was manual.",
    built:
      "An AI agent for demand management that I co-built with a colleague at Lughy. It uses n8n and the Claude API, works with Azure DevOps, and notifies Teams.",
    stack: ["n8n", "Claude API", "Azure DevOps", "Microsoft Teams"],
    result: "Live in 4 client projects.",
  },
  {
    id: "studeo-mcp",
    name: "Studeo MCP server",
    problem:
      "UniCesumar's learning platform, Studeo, is where my coursework lives, and an AI assistant shouldn't be able to do that work for me.",
    built:
      "An MCP server that connects Claude to Studeo. I kept it read-and-download only, on purpose: it supports studying without having AI do the coursework. It's an MVP, working in Claude Code and Claude Desktop.",
    stack: ["MCP", "Claude Code", "Claude Desktop"],
    result: "MVP, read-and-download only, by design.",
    status: "mvp",
  },
  {
    id: "live-analysis",
    name: "Live-stream post-analysis",
    problem:
      "After a live, the chat is a pile of messages — and deciding what the next live should cover is still guesswork.",
    built:
      "An AI post-live analysis that reads live-stream chat (YouTube, Twitch, TikTok Shop) and produces a dashboard/CRM to help decide the next live. Event-driven microservices, starting from specs (SDD).",
    builtTitle: "Plan",
    stack: ["Event-driven microservices", "SDD"],
    result: "In progress, starting from specs.",
    status: "in-progress",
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
    org: "Lughy (DB1 Group) · junior level",
    bullets: [
      "Sole developer of 3dPé, a production platform with 3,000+ users (Node.js, Express, Knex, TypeScript, React, PostgreSQL).",
      "Co-built Íris, an AI agent for demand management (n8n + Claude API, Azure DevOps, Teams), live in 4 client projects.",
    ],
  },
  {
    when: "Feb 2024 — 2nd semester 2027",
    role: "B.Sc. Software Engineering",
    org: "UniCesumar",
    bullets: ["Started programming in C. Degree expected in the 2nd semester of 2027."],
  },
];

export const statusFeed = [
  "> status: shipping",
  "> stack: TypeScript · Node.js · n8n · Claude API · MCP",
  "> location: Maringá, Brazil (UTC-3)",
  "> currently: intern @ Lughy (DB1 Group)",
  "> looking: junior software & AI roles, remote",
];

export const tastes = [
  { label: "Santos FC", detail: "Santos FC" },
  { label: "CS2", detail: "Counter-Strike 2" },
  { label: "Rocket League", detail: "Rocket League" },
  {
    label: "Cult cinema",
    detail: "Tarantino, Nolan, Fincher, Guy Ritchie — Fight Club, Pulp Fiction, Se7en, Snatch, Kill Bill, Nolan's Batman trilogy. And Severance.",
  },
  { label: "Music", detail: "From sertanejo to Limp Bizkit" },
];
