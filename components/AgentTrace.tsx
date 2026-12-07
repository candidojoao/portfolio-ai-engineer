"use client";

import { useEffect, useRef, useState } from "react";
import { useCompact, usePrefersReducedMotion } from "@/lib/hooks";
import { AGENTS, HubOfficeScene, PEN_END, PEN_START, type HubScene } from "./HubOffice";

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

export default function AgentTrace() {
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

  const caption = scene.reply
    ? { who: scene.replyFrom != null ? AGENTS[scene.replyFrom].name : "", text: scene.reply, accent: false }
    : scene.bubble
      ? { who: "you", text: scene.bubble, accent: true }
      : null;

  return (
    <div className="relative flex h-full w-full flex-col">
      <div className="min-h-0 flex-1 bg-[#04070b]">
        <HubOfficeScene scene={scene} reduced={reduced} hideBubbles={compact} onSelect={(i) => !running && setSolo(i)} />
        {compact && (
          <p className="min-h-[2.5rem] border-t border-line px-4 py-2 font-mono text-xs" aria-hidden>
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
        aria-label={running ? "Animation running" : finished ? "Replay office animation" : "Play office animation"}
        className="absolute right-3 top-3 z-10 min-h-9 border border-accent bg-[#04070b]/80 px-3 py-1 font-mono text-xs text-accent backdrop-blur-sm transition-colors hover:bg-accent hover:text-bg disabled:opacity-40 disabled:hover:bg-[#04070b]/80 disabled:hover:text-accent"
      >
        {running ? "running…" : finished ? "↻ replay" : "▶ play"}
      </button>
      <span className="sr-only">Click a creature to send it a command, or press play to run the loop.</span>
    </div>
  );
}
