"use client";

import { useRef } from "react";
import { useInView, useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { experience } from "@/lib/data";
import { usePrefersReducedMotion } from "@/lib/hooks";

function Item({ e, last }: { e: (typeof experience)[number]; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const lit = useInView(ref, { once: true, margin: "0px 0px -45% 0px" });
  const reduced = usePrefersReducedMotion();
  const on = lit || reduced;
  return (
    <li ref={ref} className={`relative pl-9 sm:pl-12 ${last ? "" : "pb-12"}`}>
      <span
        aria-hidden
        className={`absolute left-0 top-1.5 h-3.5 w-3.5 -translate-x-1/2 border-2 transition-all duration-300 ${
          on ? "border-accent bg-accent shadow-[0_0_14px_3px_rgba(59,130,255,.7)]" : "border-muted bg-bg"
        }`}
      />
      <p className={`font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${on ? "text-accent" : "text-muted"}`}>{e.when}</p>
      <h3 className="mt-2 font-mono text-xl font-bold sm:text-2xl">{e.role}</h3>
      <p className="font-mono text-sm text-muted">{e.org}</p>
      <ul className="mt-3 max-w-2xl space-y-2 text-fg/90">
        {e.bullets.map((b) => (
          <li key={b} className="flex gap-3">
            <span aria-hidden className="mt-2.5 h-1 w-3 shrink-0 bg-accent/70" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={ref} className="relative ml-1.5">
      <div aria-hidden className="absolute bottom-0 left-0 top-2 w-px -translate-x-1/2 bg-line" />
      <m.div
        aria-hidden
        className="absolute bottom-0 left-0 top-2 w-px origin-top -translate-x-1/2 bg-accent shadow-[0_0_8px_rgba(59,130,255,.8)]"
        style={{ scaleY: reduced ? 1 : scaleY }}
      />
      <ol>
        {experience.map((e, i) => (
          <Item key={e.when} e={e} last={i === experience.length - 1} />
        ))}
      </ol>
    </div>
  );
}
