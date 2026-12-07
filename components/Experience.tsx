"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { experience, techStack } from "@/lib/data";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { Reveal } from "./Reveal";

function Item({ e }: { e: (typeof experience)[number] }) {
  const ref = useRef<HTMLLIElement>(null);
  const lit = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduced = usePrefersReducedMotion();
  const on = lit || reduced;
  return (
    <li ref={ref} className="relative border-l border-line pl-6 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-6">
      <span
        aria-hidden
        className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 border-2 transition-all duration-300 lg:left-0 lg:top-0 lg:-translate-y-1/2 ${
          on ? "border-accent bg-accent shadow-[0_0_14px_3px_rgba(59,130,255,.7)]" : "border-muted bg-bg"
        }`}
      />
      <p className={`font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${on ? "text-accent" : "text-muted"}`}>{e.when}</p>
      <h3 className="mt-2 font-mono text-lg font-bold sm:text-xl">{e.role}</h3>
      <p className="font-mono text-sm text-muted">{e.org}</p>
      <ul className="mt-3 space-y-1.5 text-sm text-fg/90">
        {e.bullets.map((b) => (
          <li key={b} className="flex gap-3">
            <span aria-hidden className="mt-2 h-1 w-3 shrink-0 bg-accent/70" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Experience() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-14">
      <ol className="grid gap-8 lg:grid-cols-2 lg:gap-10">
        {experience.map((e) => (
          <Item key={e.when} e={e} />
        ))}
      </ol>
      <Reveal className="lg:border-l lg:border-line lg:pl-10">
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Daily stack</h3>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Daily stack">
          {techStack.map((t) => (
            <li key={t} className="border border-line px-2 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-fg">
              {t}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
