"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { stats } from "@/lib/data";
import { usePrefersReducedMotion } from "@/lib/hooks";

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = usePrefersReducedMotion();
  const [n, setN] = useState(value);

  useEffect(() => {
    if (reduced) return setN(value);
    if (!inView) return setN(0);
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 4)))); // ease-out quart
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, inView, reduced]);

  return (
    <div ref={ref} className="border-l border-accent/60 pl-3 sm:pl-4">
      <div className="font-mono text-2xl font-bold tabular-nums text-fg sm:text-4xl">
        <span className="sr-only">{`${value.toLocaleString("en-US")}${suffix}`}</span>
        <span aria-hidden>
          {n.toLocaleString("en-US")}
          <span className="text-accent">{suffix}</span>
        </span>
      </div>
      <div className="mt-1 text-xs text-muted sm:text-sm">{label}</div>
    </div>
  );
}

export default function Counters() {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-6">
      {stats.map((s) => (
        <Counter key={s.label} {...s} />
      ))}
    </div>
  );
}
