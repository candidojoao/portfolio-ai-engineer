import { EMAIL, about, profile, projects } from "./data";

export type TermState = { cwd: "~" | "~/projects" };
export type TermResult = {
  lines: string[];
  clear?: boolean;
  cwd?: TermState["cwd"];
  open?: string;
  exit?: boolean;
  event?: { type: "cheer"; say: string } | { type: "refine" } | { type: "wave" } | { type: "scarf" };
};

export const COMMANDS = ["help", "whoami", "ls", "cd", "cat", "cv", "contact", "clear", "refine", "gg", "defuse", "rl", "santos", "exit"];

const rootFiles = ["about.txt", "projects/"];

function entries(cwd: TermState["cwd"]): string[] {
  return cwd === "~" ? rootFiles : projects.map((p) => `${p.id}.txt`);
}

export function complete(input: string, state: TermState): string {
  const parts = input.split(/\s+/);
  const last = parts[parts.length - 1];
  let pool: string[];
  if (parts.length === 1) pool = COMMANDS;
  else if (parts[0] === "cd") pool = ["projects", ".."];
  else if (parts[0] === "cat") pool = entries(state.cwd).filter((e) => !e.endsWith("/"));
  else return input;
  const hits = pool.filter((c) => c.startsWith(last));
  if (hits.length === 1) return [...parts.slice(0, -1), hits[0]].join(" ") + (parts.length === 1 ? " " : "");
  return input;
}

export function prompt(state: TermState) {
  return `candido@portfolio:${state.cwd}$`;
}

export function run(raw: string, state: TermState): TermResult {
  const [cmd, ...args] = raw.trim().split(/\s+/);
  if (!cmd) return { lines: [] };
  switch (cmd) {
    case "help":
      return {
        lines: [
          "help           list commands",
          "whoami         who is this",
          "ls             list files",
          "cd <dir>       change directory (projects, ..)",
          "cat <file>     read a file (about.txt)",
          "cv             open the CV",
          "contact        email and links",
          "clear          clear the screen",
          "exit           leave the terminal",
          "",
          "fun:",
          "gg | defuse    a CS2 moment",
          "rl             a Rocket League moment",
          "santos         the other love",
          "refine         ...",
        ],
      };
    case "whoami":
      return {
        lines: [profile.name, `${profile.title} · ${profile.location}`, `"${profile.tagline}"`],
        event: { type: "wave" },
      };
    case "santos":
      return { lines: ["Santos FC. Peixe, since forever."], event: { type: "scarf" } };
    case "ls":
      return { lines: [entries(state.cwd).join("   ")] };
    case "cd": {
      const t = (args[0] ?? "").replace(/\/$/, "");
      if (t === "projects" && state.cwd === "~") return { lines: [], cwd: "~/projects" };
      if (t === ".." || t === "~" || t === "") return { lines: [], cwd: "~" };
      return { lines: [`cd: ${args[0]}: No such directory`] };
    }
    case "cat": {
      const f = args[0];
      if (!f) return { lines: ["cat: missing file"] };
      if (f === "about.txt" && state.cwd === "~") return { lines: about.flatMap((p) => [p, ""]).slice(0, -1) };
      const p = state.cwd === "~/projects" ? projects.find((x) => `${x.id}.txt` === f) : undefined;
      if (p)
        return {
          lines: [
            p.name,
            `problem  ${p.problem}`,
            `built    ${p.built}`,
            `stack    ${p.stack.join(", ")}`,
            `result   ${p.result}`,
          ],
        };
      return { lines: [`cat: ${f}: No such file`] };
    }
    case "cv":
      return { lines: ["Opening cv.pdf ..."], open: profile.cv };
    case "contact":
      return {
        lines: [`email     ${EMAIL}`, `github    ${profile.github}`, `linkedin  ${profile.linkedin}`],
      };
    case "clear":
      return { lines: [], clear: true };
    case "exit":
      return { lines: [], exit: true };
    case "gg":
    case "defuse":
      return {
        lines: [
          "   .-------------------------.",
          "   | [] [] [] [] [] [] [] [] |",
          "   |        0 : 0 1          |",
          "   | ======================= |",
          "   '-------------------------'",
          "",
          "Bomb has been defused.",
          "Counter-Terrorists win.",
        ],
        event: { type: "cheer", say: "Bomb has been defused. GG!" },
      };
    case "rl":
      return {
        lines: ["      _.---._", "    .'  o  o '.     <- ball", "    '._  __  _.'", "       '----'", "", "What a save!"],
        event: { type: "cheer", say: "What a save!" },
      };
    case "refine":
      return {
        event: { type: "refine" },
        lines: [
          "Opening macrodata file ... ",
          "",
          " 7 3 9 4 1 8 2 6      4 0 5 7 3 9 1 2",
          " 2 8 5 1 7 3 9 4      8 6 2 5 1 4 7 3",
          "",
          "Four numbers feel wrong. You bin them. 100% refined.",
          "",
          "The work is mysterious and important.",
          "Please enjoy each refinement equally.",
        ],
      };
    default:
      return { lines: [`${cmd}: command not found. Try 'help'.`] };
  }
}
