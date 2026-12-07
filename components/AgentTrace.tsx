"use client";

import { useEffect, useRef, useState } from "react";
import { useCompact, usePrefersReducedMotion } from "@/lib/hooks";
import { AGENTS, HubOfficeScene, PEN_END, PEN_START, type HubScene } from "./HubOffice";

const steps = [
  { agent: "Claude Code", role: "orchestrates", log: "Reads the brief, splits it into tasks, and hands work to the other agents." },
  { agent: "Codex", role: "agent", log: "Picks up work as a specialized agent in the office." },
  { agent: "Grok", role: "reviews", log: "Reviews the code and sends notes back to the hub." },
  { agent: "Hub", role: "done", log: "Task closed. Result delivered back to me." },
];

type Phase =
  | { k: "walk" }
  | { k: "cmd"; who: number; step: number }
  | { k: "reply"; who: number; step: number }
  | { k: "cheer" };

const PHASES: Phase[] = [
  { k: "walk" },
  { k: "cmd", who: 0, step: 0 },
  { k: "reply", who: 0, step: 0 },
  { k: "cmd", who: 1, step: 1 },
  { k: "reply", who: 1, step: 1 },
  { k: "cmd", who: 2, step: 2 },
  { k: "reply", who: 2, step: 2 },
  { k: "cheer" },
];

export default function AgentTrace({ head, foot }: { head?: React.ReactNode; foot?: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const compact = useCompact();
  const [phase, setPhase] = useState(-1);
  const [typed, setTyped] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [penguinX, setPenguinX] = useState(PEN_START);
  const [walkFrame, setWalkFrame] = useState<0 | 1>(0);
  const [solo, setSolo] = useState<number | null>(null);
  const [soloTyped, setSoloTyped] = useState(0);
  const [soloReply, setSoloReply] = useState(false);
  const t0 = useRef(0);
  const CHEER = PHASES.length - 1;
  const active = phase >= 0 && phase < PHASES.length;
  const running = phase >= 0 && phase < CHEER;
  const finished = phase >= CHEER;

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

    if (ph.k === "walk") {
      if (reduced) {
        setPenguinX(PEN_END);
        next(400);
      } else {
        setPenguinX(PEN_START);
        const start = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / dur);
          setPenguinX(PEN_START + (PEN_END - PEN_START) * t);
          setWalkFrame(Math.floor(t * 10) % 2 === 0 ? 0 : 1);
          if (t < 1) iv = requestAnimationFrame(tick) as unknown as number;
          else {
            setWalkFrame(0);
            next(200);
          }
        };
        iv = requestAnimationFrame(tick) as unknown as number;
      }
    } else if (ph.k === "cmd") {
      const text = AGENTS[ph.who].cmd;
      if (reduced) {
        setTyped(text.length);
        next(900);
      } else {
        setTyped(0);
        let n = 0;
        iv = window.setInterval(() => {
          n++;
          setTyped(n);
          if (n >= text.length) {
            clearInterval(iv);
            next(500);
          }
        }, 32);
      }
    } else if (ph.k === "reply") {
      setTyped(AGENTS[ph.who].reply.length);
      next(reduced ? 900 : 1200);
    } else {
      next(1800);
    }
    return () => {
      timers.forEach(clearTimeout);
      if (iv) {
        clearInterval(iv);
        cancelAnimationFrame(iv);
      }
    };
  }, [phase, active, reduced]);

  // solo click sequence
  useEffect(() => {
    if (solo === null || running) return;
    const text = AGENTS[solo].cmd;
    const timers: number[] = [];
    let iv: number | undefined;
    if (reduced) {
      setSoloTyped(text.length);
      setSoloReply(true);
      timers.push(window.setTimeout(() => setSolo(null), 2000));
    } else {
      setSoloTyped(0);
      setSoloReply(false);
      let n = 0;
      iv = window.setInterval(() => {
        n++;
        setSoloTyped(n);
        if (n >= text.length) {
          clearInterval(iv);
          timers.push(
            window.setTimeout(() => {
              setSoloReply(true);
              timers.push(window.setTimeout(() => setSolo(null), 1600));
            }, 350),
          );
        }
      }, 28);
    }
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(iv);
    };
  }, [solo, running, reduced]);

  const cur = active ? PHASES[phase] : null;
  const cmdWho = cur?.k === "cmd" || cur?.k === "reply" ? cur.who : -1;
  const cmdText = cmdWho >= 0 ? AGENTS[cmdWho].cmd : "";
  const replyText = cur?.k === "reply" && cmdWho >= 0 ? AGENTS[cmdWho].reply : "";

  const scene: HubScene = (() => {
    if (solo !== null && !running) {
      return {
        penguinX: PEN_END,
        walkFrame: 0,
        hop: soloReply ? solo : null,
        bubble: soloReply ? "" : AGENTS[solo].cmd.slice(0, soloTyped),
        bubbleFrom: "penguin" as const,
        reply: soloReply ? AGENTS[solo].reply : "",
        replyFrom: soloReply ? solo : undefined,
      };
    }
    if (phase < 0) {
      return { penguinX: reduced ? PEN_END : PEN_START, walkFrame: 0, hop: null, bubble: reduced ? AGENTS[0].cmd : "" };
    }
    if (cur?.k === "walk") {
      return { penguinX, walkFrame, walking: !reduced, hop: null, bubble: "" };
    }
    if (cur?.k === "cmd") {
      return {
        penguinX: PEN_END,
        walkFrame: 0,
        hop: null,
        bubble: cmdText.slice(0, typed),
        bubbleFrom: "penguin" as const,
      };
    }
    if (cur?.k === "reply") {
      return {
        penguinX: PEN_END,
        walkFrame: 0,
        hop: cmdWho,
        bubble: "",
        reply: replyText,
        replyFrom: cmdWho,
      };
    }
    // cheer
    return { penguinX: PEN_END, walkFrame: 0, hop: Math.floor(elapsed / 250) % 3, bubble: "hub: feito." };
  })();

  const stepOf = (i: number) => {
    const idx = PHASES.findIndex((p) => (p.k === "cmd" || p.k === "reply") && p.step === i);
    return phase > idx ? "done" : PHASES[phase] && (PHASES[phase].k === "cmd" || PHASES[phase].k === "reply") && PHASES[phase].step === i ? "running" : "idle";
  };
  const stepsDone = phase < 0 ? 0 : finished ? steps.length : cur && (cur.k === "cmd" || cur.k === "reply") ? cur.step + 1 : cur?.k === "walk" ? 0 : steps.length;

  const caption = scene.reply
    ? { who: scene.replyFrom != null ? AGENTS[scene.replyFrom].name : "", text: scene.reply, accent: false }
    : scene.bubble
      ? { who: "you", text: scene.bubble, accent: true }
      : null;

  return (
    <div className="flex h-full flex-col">
      {head}
      <div className="flex items-center justify-between gap-3 border-y border-line px-4 py-2">
        <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-muted">
          <span
            aria-hidden
            className={`h-2 w-2 shrink-0 ${running ? "pulse-run bg-accent shadow-[0_0_10px_#3b82ff]" : finished ? "bg-accent/50" : "bg-muted/60"}`}
          />
          <span className="truncate">
            puffle-hub <span className="text-accent">▸</span> office
          </span>
        </span>
        <span aria-hidden className="ml-auto hidden shrink-0 font-mono text-[10px] tabular-nums text-muted sm:inline sm:text-xs">
          steps <span className="text-fg">{stepsDone}/{steps.length}</span> · <span className="text-fg">{(elapsed / 1000).toFixed(1)}s</span>
        </span>
        <button
          type="button"
          onClick={() => {
            t0.current = performance.now();
            setElapsed(0);
            setTyped(0);
            setSolo(null);
            setPenguinX(PEN_START);
            setPhase(0);
          }}
          disabled={running}
          className="min-h-9 shrink-0 border border-accent px-3 py-1 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-bg disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-accent"
        >
          {running ? "running…" : finished ? "↻ replay" : "▶ play"}
        </button>
      </div>

      <div className="bg-[#04070b]">
        <HubOfficeScene scene={scene} reduced={reduced} hideBubbles={compact} onSelect={(i) => !running && setSolo(i)} />
        {compact && (
          <p className="min-h-[2.75rem] border-t border-line px-4 py-2 font-mono text-xs" aria-hidden>
            {caption ? (
              <>
                <span className="text-muted">{caption.who}: </span>
                <span className={caption.accent ? "text-accent" : "text-fg"}>{caption.text}</span>
              </>
            ) : (
              <span className="text-muted">Tap a creature, or press play.</span>
            )}
          </p>
        )}
      </div>

      <ol className="flex flex-wrap items-center gap-x-5 gap-y-1 border-y border-line px-4 py-2 font-mono text-[11px] uppercase tracking-widest" aria-label="Steps">
        {steps.map((s, i) => {
          const st = stepOf(i);
          return (
            <li key={s.agent} className="flex items-center gap-2">
              <span
                aria-hidden
                className={`h-1.5 w-1.5 shrink-0 ${
                  st === "done" ? "bg-accent" : st === "running" ? "pulse-run bg-accent" : "border border-muted"
                }`}
              />
              <span className={st === "idle" ? "text-muted" : "text-accent"}>{s.agent}</span>
              <span className="sr-only"> {s.role}. {s.log}</span>
            </li>
          );
        })}
        <li aria-hidden className="ml-auto hidden normal-case tracking-normal text-muted lg:block">click a creature or press play</li>
      </ol>
      {foot}
    </div>
  );
}
