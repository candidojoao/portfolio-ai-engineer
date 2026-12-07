"use client";

import { useEffect, useRef, useState } from "react";
import * as m from "framer-motion/m";
import { usePrefersReducedMotion } from "@/lib/hooks";
import Robot, { ROBOT_NAMES, type RobotKind } from "./Robots";

const KINDS: RobotKind[] = ["grok", "claude", "codex"];
const POS = ["16.667%", "50%", "83.333%"];

const POKE = ["I split the work.", "I build it.", "I review it."];

const steps = [
  { agent: "Grok", role: "orchestrates", log: "Reads the brief, splits it into tasks, delegates the build." },
  { agent: "Claude Code", role: "builds", log: "Implements the feature across the codebase, runs the tests." },
  { agent: "Codex", role: "reviews", log: "Reviews the diff, flags two edge cases, approves the fixes." },
  { agent: "Hub", role: "done", log: "Task closed. Result delivered back to me." },
];

type Phase =
  | { k: "say"; who: number; text: string; step: number }
  | { k: "pass"; from: number; to: number }
  | { k: "cheer" };

const PHASES: Phase[] = [
  { k: "say", who: 0, text: "Splitting the brief into 3 tasks…", step: 0 },
  { k: "pass", from: 0, to: 1 },
  { k: "say", who: 1, text: "Building the feature, running tests…", step: 1 },
  { k: "pass", from: 1, to: 2 },
  { k: "say", who: 2, text: "Reviewed the diff: 2 edge cases, fixes approved.", step: 2 },
  { k: "pass", from: 2, to: 0 },
  { k: "say", who: 0, text: "Done. Delivered back to João.", step: 3 },
  { k: "cheer" },
];

export default function AgentTrace() {
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState(-1); // -1 idle, PHASES.length = finished
  const [typed, setTyped] = useState(0);
  const CHEER = PHASES.length - 1;
  const active = phase >= 0 && phase < PHASES.length; // timers needed
  const running = phase >= 0 && phase < CHEER; // button says "running…"
  const finished = phase >= CHEER; // replay available while the cheer plays
  const t0 = useRef(0);
  const [poke, setPoke] = useState<number | null>(null);
  const [hop, setHop] = useState<{ i: number; n: number } | null>(null);
  const pokeTimer = useRef<number>(0);
  const hopTimer = useRef<number>(0);
  const hopN = useRef(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!running) return;
    const iv = window.setInterval(() => setElapsed(performance.now() - t0.current), 100);
    return () => {
      clearInterval(iv);
      setElapsed(performance.now() - t0.current);
    };
  }, [running]);

  useEffect(() => {
    if (!active) return;
    const ph = PHASES[phase];
    const timers: number[] = [];
    let iv: number | undefined;
    const next = (ms: number) => timers.push(window.setTimeout(() => setPhase((p) => p + 1), ms));
    if (ph.k === "say") {
      if (reduced) {
        setTyped(ph.text.length);
        next(1300);
      } else {
        setTyped(0);
        let n = 0;
        iv = window.setInterval(() => {
          n++;
          setTyped(n);
          if (n >= ph.text.length) {
            clearInterval(iv);
            next(700);
          }
        }, 26);
      }
    } else if (ph.k === "pass") next(reduced ? 350 : 900);
    else next(reduced ? 2000 : 2000); // cheer pose stays ~2s
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(iv);
    };
  }, [phase, active, reduced]);

  useEffect(
    () => () => {
      clearTimeout(pokeTimer.current);
      clearTimeout(hopTimer.current);
    },
    [],
  );
  const react = (i: number) => {
    if (running) return; // the task is already driving the show
    setHop({ i, n: ++hopN.current });
    clearTimeout(hopTimer.current);
    hopTimer.current = window.setTimeout(() => setHop(null), 500);
    setPoke(i);
    clearTimeout(pokeTimer.current);
    pokeTimer.current = window.setTimeout(() => setPoke(null), 2600);
  };

  const cur = active ? PHASES[phase] : null;
  let sayIdx = -1;
  for (let i = Math.min(phase, PHASES.length - 1); i >= 0; i--) if (PHASES[i].k === "say") { sayIdx = i; break; }
  const say = sayIdx >= 0 ? (PHASES[sayIdx] as Extract<Phase, { k: "say" }>) : null;
  const shown = say ? (phase === sayIdx ? say.text.slice(0, typed) : say.text) : "";
  const typing = cur?.k === "say" && typed < cur.text.length;
  const speaker = cur?.k === "say" ? cur.who : -1;
  const cheering = active && PHASES[phase].k === "cheer";
  const pokeOn = poke !== null && !running;
  const bubbleAt = pokeOn ? POS[poke] : say ? POS[say.who] : POS[0];

  const stepStatus = (i: number) => {
    const idx = PHASES.findIndex((p) => p.k === "say" && p.step === i);
    return phase > idx ? "done" : phase === idx ? "running" : "idle";
  };

  const stepsDone = phase < 0 ? 0 : finished ? steps.length : (say?.step ?? -1) + 1;

  return (
    <div className="border border-line bg-panel">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-muted">
          <span
            aria-hidden
            className={`h-2 w-2 shrink-0 ${running ? "pulse-run bg-accent shadow-[0_0_10px_#3b82ff]" : finished ? "bg-accent/50" : "bg-muted/60"}`}
          />
          <span className="truncate">
            puffle-hub <span className="text-accent">▸</span> control room
          </span>
        </span>
        <span aria-hidden className="ml-auto shrink-0 font-mono text-[10px] tabular-nums text-muted sm:text-xs">
          steps <span className="text-fg">{stepsDone}/{steps.length}</span> · <span className="text-fg">{(elapsed / 1000).toFixed(1)}s</span>
        </span>
        <button
          type="button"
          onClick={() => {
            t0.current = performance.now();
            setElapsed(0);
            setTyped(0);
            setPhase(0);
          }}
          disabled={running}
          className="min-h-10 shrink-0 border border-accent px-3 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-bg disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-accent"
        >
          {running ? "running…" : finished ? "↻ replay" : "▶ play"}
        </button>
      </div>

      <div className="scan relative px-2 pb-5 pt-6 sm:px-6">
        {/* data line */}
        <div aria-hidden className="absolute inset-x-0 top-[3.25rem] mx-2 sm:top-16 sm:mx-6">
          <div className="relative">
            <div className="absolute left-[16.667%] right-[16.667%] top-0 border-t border-dashed border-accent/40" />
            {cur?.k === "pass" && (
              <m.div
                key={phase}
                className="absolute -top-[5px] h-[10px] w-[10px] -translate-x-1/2 bg-accent shadow-[0_0_12px_3px_rgba(59,130,255,.8)]"
                initial={{ left: POS[cur.from] }}
                animate={{ left: POS[cur.to] }}
                transition={{ duration: reduced ? 0.01 : 0.8, ease: "easeInOut" }}
              />
            )}
          </div>
        </div>

        <div className="relative grid grid-cols-3">
          {KINDS.map((k, i) => {
            const active = speaker === i;
            return (
              <div key={k} className="flex flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() => react(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && react(i)}
                  aria-label={`${ROBOT_NAMES[k].name}: ${POKE[i]}`}
                  className="block"
                >
                  <m.div
                    key={hop?.i === i ? `h${hop.n}` : "idle"}
                    className="h-14 w-14 sm:h-20 sm:w-20"
                    style={{ filter: active || cheering || (pokeOn && poke === i) ? "drop-shadow(0 0 8px rgba(59,130,255,.9))" : "none" }}
                    animate={
                      cheering
                        ? { y: [0, -14, 0] }
                        : active
                          ? { y: [0, -8, 0] }
                          : hop?.i === i && !reduced
                            ? { y: [0, -12, 0] }
                            : { y: 0 }
                    }
                    transition={
                      cheering
                        ? { duration: 0.5, repeat: 3, delay: i * 0.12 }
                        : active
                          ? { duration: 0.55, repeat: Infinity }
                          : { duration: 0.3 }
                    }
                  >
                    <Robot kind={k} talk={(active && typing) || (pokeOn && poke === i)} cheer={cheering} delay={i * 0.4} className="h-full w-full" />
                  </m.div>
                </button>
                <div className={`mt-2 border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider sm:px-2 sm:text-xs ${active ? "border-accent text-accent" : "border-line text-muted"}`}>
                  {ROBOT_NAMES[k].name}
                </div>
                <div className="mt-1 font-mono text-[10px] text-muted/70 sm:text-xs">{ROBOT_NAMES[k].role}</div>
              </div>
            );
          })}
        </div>

        {/* speech bubble */}
        <div aria-hidden className="relative mt-5 min-h-[4.25rem] border border-accent/40 bg-black/50 px-3 py-3 font-mono text-xs sm:text-sm">
          <m.span
            className="absolute -top-[5px] h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-l border-t border-accent/40 bg-[#05070a]"
            animate={{ left: bubbleAt }}
            transition={{ duration: reduced ? 0 : 0.35 }}
          />
          {pokeOn ? (
            <p>
              <span className="text-accent">{ROBOT_NAMES[KINDS[poke]].name} ▸ </span>
              <span className="text-fg">{POKE[poke]}</span>
            </p>
          ) : say ? (
            <p>
              <span className="text-accent">{ROBOT_NAMES[KINDS[say.who]].name} ▸ </span>
              <span className="text-fg">{shown}</span>
              {(typing || running) && <span className="caret" />}
            </p>
          ) : (
            <p className="text-muted">
              Hub idle. Press <span className="text-accent">play</span> to send a simulated task through the three agents.
            </p>
          )}
        </div>
      </div>

      <ol className="divide-y divide-line border-t border-line" aria-live="polite" aria-label="Task log">
        {steps.map((s, i) => {
          const st = stepStatus(i);
          return (
            <li key={s.agent} className={`flex gap-3 px-4 py-3 transition-colors ${st === "running" ? "bg-accent/10" : ""}`} data-status={st}>
              <span
                className={`mt-1.5 h-2 w-2 shrink-0 border ${
                  st === "running" ? "border-accent bg-accent" : st === "done" ? "border-accent bg-accent/40" : "border-muted"
                }`}
                aria-hidden
              />
              <div className="min-w-0">
                <div className={`font-mono text-xs ${st === "idle" ? "text-muted" : "text-accent"}`}>
                  {s.agent} <span className="text-muted">{s.role}</span>
                  <span className="sr-only"> — {st}</span>
                </div>
                <p className={`mt-0.5 text-sm ${st === "idle" ? "text-muted/60" : "text-fg/90"}`}>{s.log}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
