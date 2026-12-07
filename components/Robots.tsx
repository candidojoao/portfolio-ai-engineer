"use client";

import { Pixel, put } from "./pixel";

export type RobotKind = "grok" | "claude" | "codex";

const PAL = {
  s: "#3a4456", // outline
  g: "#aab4c4", // body grey
  k: "#05070a", // screen
  b: "#3b82ff", // blue
  w: "#f2f5fa", // white
  y: "#ffd23f", // Grok accent
  o: "#ff9d3a", // Claude Code accent
  e: "#3ddc97", // Codex accent
};

const BASE = [
  "................",
  "................",
  "...ssssssssss...",
  "...sggggggggs...",
  "...sgkkkkkkgs...",
  "...sgkkkkkkgs...",
  "...sgkkkkkkgs...",
  "...sggggggggs...",
  "...ssssssssss...",
  ".......ss.......",
  "..ssssssssssss..",
  "..sgggbbbbgggs..",
  "..sggggggggggs..",
  "..ssssssssssss..",
  "....ss....ss....",
  "...sss....sss...",
];

function build(kind: RobotKind) {
  let r = BASE;
  if (kind === "grok") {
    r = put(r, 0, 7, "yy");
    r = put(r, 1, 7, "ss");
    for (const y of [4, 5, 6]) r = put(r, y, 2, "b");
    for (const y of [4, 5, 6]) r = put(r, y, 13, "b");
    r = put(r, 7, 13, "b");
    r = put(r, 8, 13, "b");
    r = put(r, 9, 11, "bbb");
  } else if (kind === "claude") {
    r = put(r, 0, 4, "ooowwooo");
    r = put(r, 1, 3, "oooooooooo");
    r = put(r, 2, 2, "oooooooooooo");
    r = put(r, 9, 12, "www");
    for (const y of [10, 11, 12, 13, 14]) r = put(r, y, 14, "g");
  } else {
    r = put(r, 4, 4, "wwwwwwww");
    r = put(r, 5, 4, "w..ww..w");
    r = put(r, 6, 4, "w......w");
    r = put(r, 7, 4, "wwwwwwww");
    r = put(r, 10, 12, ".ww.");
    r = put(r, 11, 12, "weew");
    r = put(r, 12, 12, "weew");
    r = put(r, 13, 12, ".ww.");
    r = put(r, 14, 11, "w");
  }
  return r;
}
const SPRITES: Record<RobotKind, string[]> = { grok: build("grok"), claude: build("claude"), codex: build("codex") };

export const ROBOT_NAMES: Record<RobotKind, { name: string; role: string }> = {
  grok: { name: "Grok", role: "orchestrator" },
  claude: { name: "Claude Code", role: "builder" },
  codex: { name: "Codex", role: "reviewer" },
};

/** 16x16 pixel robot. Two-frame bob and a two-frame blink (eyes squash) are CSS; `talk` flickers a mouth, `cheer` raises both arms. */
export default function Robot({
  kind,
  className = "",
  talk = false,
  cheer = false,
  delay = 0,
}: {
  kind: RobotKind;
  className?: string;
  talk?: boolean;
  cheer?: boolean;
  delay?: number;
}) {
  const glow = kind === "codex" ? "#3ddc97" : "#3b82ff";
  return (
    <Pixel
      rows={SPRITES[kind]}
      pal={PAL}
      cols={16}
      className={`px-bob ${className}`}
      style={{ animationDelay: `${delay}s` }}
      extra={
        <>
          <g className="px-blink" style={{ animationDelay: `${delay * 1.7}s`, animationDuration: `${3.4 + delay}s` }}>
            <rect x={5} y={5} width={2} height={2} fill={talk ? PAL.w : PAL.b} />
            <rect x={9} y={5} width={2} height={2} fill={talk ? PAL.w : PAL.b} />
          </g>
          {talk && <rect className="px-talk" x={7} y={6} width={2} height={1} fill={glow} />}
          {cheer && (
            <>
              <rect x={1} y={8} width={1} height={3} fill={PAL.g} />
              <rect x={1} y={7} width={1} height={1} fill={PAL.w} />
              <rect x={14} y={8} width={1} height={3} fill={PAL.g} />
              <rect x={14} y={7} width={1} height={1} fill={PAL.w} />
            </>
          )}
        </>
      }
    />
  );
}
