"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks";

const GLYPHS = "0123456789#%&$@!?<>/\\|=+*";

type Phase = "pre" | "run" | "done";

/** Text that resolves from random glyphs into the real string. */
export function Scramble({
  text,
  active = true,
  delay = 0,
  duration = 900,
  glitch = false,
  eager = false,
  className = "",
}: {
  text: string;
  active?: boolean;
  delay?: number;
  duration?: number;
  glitch?: boolean;
  /** Keep the real text visible before the scramble starts (for above-the-fold text: better LCP). */
  eager?: boolean;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState<Phase>("pre");
  const [out, setOut] = useState(text);
  const started = useRef(false);

  useEffect(() => {
    if (reduced) {
      setPhase("done");
      setOut(text);
      return;
    }
    if (!active || started.current) return;
    started.current = true;
    let raf = 0;
    const to = window.setTimeout(() => {
      setPhase("run");
      const t0 = performance.now();
      const at = [...text].map((_, i) => (i / text.length) * duration * 0.65 + Math.random() * duration * 0.3);
      let last = 0;
      const tick = (now: number) => {
        const el = now - t0;
        if (now - last > 32) {
          last = now;
          setOut([...text].map((c, i) => (c === " " || el >= at[i] ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(""));
        }
        if (el < duration) raf = requestAnimationFrame(tick);
        else {
          setOut(text);
          setPhase("done");
        }
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(to);
      cancelAnimationFrame(raf);
      started.current = false;
    };
  }, [active, delay, duration, reduced, text]);

  return (
    <span
      className={`${className} ${phase === "pre" && !eager ? "scr-pre" : ""} ${glitch && phase === "run" ? "glitch" : ""}`}
      data-text={out}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>{out}</span>
    </span>
  );
}

/** Section header: "01 ——————" hairline divider with the index, then a scrambling title. */
export function ScrambleTitle({ n, label, children, className }: { n: string; label?: string; children: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  return (
    <div ref={ref} className={className ?? "mb-8"}>
      <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.3em]">
        <span className="text-accent">{n}</span>
        <span aria-hidden className="h-px flex-1 bg-line" />
        {label && <span className="hidden text-muted sm:inline">{label}</span>}
      </div>
      <h2 className="mt-4 font-mono text-2xl font-bold uppercase tracking-tight sm:text-3xl">
        <Scramble text={children} active={seen} duration={650} glitch />
      </h2>
    </div>
  );
}
