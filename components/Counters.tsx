"use client";

import { useEffect, useState } from "react";
import { stats } from "@/lib/data";

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [n, setN] = useState(value);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setN(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <div className="border-l border-accent/60 pl-4">
      <div className="font-mono text-3xl font-bold text-fg sm:text-4xl" aria-label={`${value.toLocaleString("en-US")}${suffix}`}>
        <span aria-hidden>
          {n.toLocaleString("en-US")}
          <span className="text-accent">{suffix}</span>
        </span>
      </div>
      <div className="mt-1 text-sm text-muted">{label}</div>
    </div>
  );
}

export default function Counters() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {stats.map((s) => (
        <Counter key={s.label} {...s} />
      ))}
    </div>
  );
}
