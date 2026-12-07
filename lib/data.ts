export const EMAIL = "joaopcandidocosta@gmail.com";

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
  "From Maringá, Paraná. Hooked on computers since I was six. I get ideas off the page fast and use Claude Code, n8n and MCP every day: AI-assisted development (Claude Code), used with intent.",
  "Intern at Lughy (DB1 Group) at a junior level, and a Software Engineering student at UniCesumar, graduating in the second semester of 2027. I write specs before code and start with an MVP. English: advanced (bilingual school, Saint Helena).",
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
  summary: string;
  tags: string[];
  label: string;
  blurb: string;
  result: string;
  href?: string;
  status?: "mvp" | "in-progress";
};

export const projects: Project[] = [
  {
    id: "puffle-hub",
    name: "Puffle Hub",
    problem:
      "Coding agents are powerful alone, but juggling them by hand means copy-pasting context from one tool to the next.",
    built:
      "A gamified AI office that runs locally, inspired by a childhood game. Each character is an agent: Claude Code as orchestrator, Grok for code review, and Codex as a specialized agent. It has a CLI, MCP so the agents can talk to each other, and design specs.",
    stack: ["Node.js", "MCP", "CLI", "Claude Code", "Grok", "Codex"],
    summary: "A gamified AI office inspired by a childhood game. Claude Code orchestrates, Grok reviews code, Codex works as a specialized agent.",
    tags: ["Node.js","MCP","CLI"],
    label: "AI office",
    blurb: "A gamified AI office inspired by a childhood game.",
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
    summary: "AI agent for demand management, co-built at Lughy. Live in 4 client projects.",
    tags: ["n8n","Claude API","Azure DevOps","Teams"],
    label: "AI agent",
    blurb: "An AI agent for demand management, co-built at Lughy and live in 4 client projects.",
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
    summary: "MCP server that connects Claude to Studeo. Read-and-download only, on purpose.",
    tags: ["MCP","Claude Code","Claude Desktop"],
    label: "MCP",
    blurb: "An MCP server that connects Claude to Studeo — read-and-download only, on purpose.",
    result: "MVP, read-and-download only, by design.",
    href: "https://github.com/candidojoao/mcp-studeo",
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
    summary: "AI post-live analysis of live-stream chat, turned into a dashboard to plan the next live.",
    tags: ["Event-driven","SDD"],
    label: "in progress",
    blurb: "AI analysis of live-stream chat, turned into a dashboard to plan the next live.",
    result: "In progress, starting from specs.",
    status: "in-progress",
  },
];

export const sections = [
  { id: "top", label: "Home" },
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
      "Sole developer of a production client platform with 3,000+ users, from backend to frontend (Node.js, TypeScript, React, PostgreSQL).",
      "Co-built Íris, an AI agent live in 4 client projects.",
    ],
  },
  {
    when: "Feb 2024 — 2nd semester 2027",
    role: "B.Sc. Software Engineering",
    org: "UniCesumar",
    bullets: ["Started programming in C."],
  },
];

export const statusFeed = [
  "> status: shipping",
  "> currently: intern @ Lughy (DB1 Group)",
  "> looking: junior software & AI roles, remote",
];

export const tastes = [
  { label: "Santos FC", detail: "Santos FC" },
  { label: "CS2", detail: "Counter-Strike 2" },
  { label: "Rocket League", detail: "Rocket League" },
  { label: "Severance", detail: "Severance" },
  { label: "Music", detail: "Rock and metal" },
];
