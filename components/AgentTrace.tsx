"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  { agent: "Grok", role: "orchestrates", log: "Reads the brief, splits it into tasks, delegates the build." },
  { agent: "Claude Code", role: "builds", log: "Implements the feature across the codebase, runs the tests." },
  { agent: "Codex", role: "reviews", log: "Reviews the diff, flags two edge cases, approves the fixes." },
  { agent: "Hub", role: "done", log: "Task closed. Result delivered back to me." },
];

type Status = "idle" | "running" | "done";

export default function AgentTrace() {
  const [idx, setIdx] = useState(-1); // current running step; steps.length = finished
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playing = idx >= 0 && idx < steps.length;

  useEffect(() => {
    if (!playing) return;
    timer.current = setTimeout(() => setIdx((i) => i + 1), idx === steps.length - 1 ? 900 : 1500);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [idx, playing]);

  const status = (i: number): Status => (idx > i ? "done" : idx === i ? "running" : "idle");

  return (
    <div className="border border-line bg-panel">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="font-mono text-xs text-muted">
          puffle-hub <span className="text-accent">▸</span> simulated task
        </span>
        <button
          type="button"
          onClick={() => setIdx(0)}
          disabled={playing}
          className="font-mono text-xs border border-accent px-3 py-1.5 text-accent hover:bg-accent hover:text-bg disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-accent"
        >
          {playing ? "running…" : idx >= steps.length ? "▶ replay" : "▶ play"}
        </button>
      </div>
      <ol className="divide-y divide-line" aria-live="polite">
        {steps.map((s, i) => {
          const st = status(i);
          return (
            <li
              key={s.agent}
              className={`flex gap-4 px-4 py-4 transition-colors ${st === "running" ? "bg-accent/10" : ""}`}
              data-status={st}
            >
              <span
                className={`mt-1.5 h-2.5 w-2.5 shrink-0 border ${
                  st === "running"
                    ? "pulse-run border-accent bg-accent shadow-[0_0_12px_#3b82ff]"
                    : st === "done"
                      ? "border-accent bg-accent/40"
                      : "border-muted"
                }`}
                aria-hidden
              />
              <div className="min-w-0">
                <div className={`font-mono text-sm ${st === "idle" ? "text-muted" : "text-accent"}`}>
                  {s.agent} <span className="text-muted">{s.role}</span>
                  <span className="sr-only"> — {st}</span>
                </div>
                <p className={`mt-1 text-sm ${st === "idle" ? "text-muted/60" : "text-fg"}`}>{s.log}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
