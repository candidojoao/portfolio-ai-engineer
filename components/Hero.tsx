"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import * as m from "framer-motion/m";
import { profile } from "@/lib/data";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { Scramble } from "./Scramble";
import Counters from "./Counters";
import Magnetic from "./Magnetic";
import OpenPalette from "./OpenPalette";
import LumonPanel from "./LumonPanel";

const HeroField = dynamic(() => import("./HeroField"), { ssr: false });

const CMD = "$ whoami";

function TypeLine() {
  const reduced = usePrefersReducedMotion();
  const [n, setN] = useState(CMD.length);
  useEffect(() => {
    if (reduced) return setN(CMD.length);
    setN(0);
    let i = 0;
    let iv: number;
    const t = window.setTimeout(() => {
      iv = window.setInterval(() => {
        i++;
        setN(i);
        if (i >= CMD.length) clearInterval(iv);
      }, 55);
    }, 250);
    return () => {
      clearTimeout(t);
      clearInterval(iv);
    };
  }, [reduced]);
  return (
    <p className="h-5 font-mono text-sm text-muted" aria-hidden>
      <span className="text-accent">{CMD.slice(0, Math.min(n, 1))}</span>
      {CMD.slice(1, n)}
      <span className="caret" />
    </p>
  );
}

const fade = (d: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const base = reduced ? 0 : 0.9;
  const first = profile.name.replace(/\s+\S+$/, "");
  const last = (profile.name.split(" ").pop() ?? "").toUpperCase();
  return (
    <section id="top" className="relative isolate px-4 py-14 sm:px-8 lg:px-0 lg:pb-16 lg:pt-20">
      <HeroField />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background:linear-gradient(to_bottom,rgba(6,8,12,.8)_0_65%,transparent)] lg:[background:radial-gradient(ellipse_55%_50%_at_28%_32%,rgba(6,8,12,.8),transparent_75%)]"
      />
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-10">
        <div className="min-w-0">
          <TypeLine />
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-accent">{profile.location}</p>
          <h1
            aria-label={profile.name}
            className="mt-4 font-mono text-[clamp(2.75rem,13vw,4.5rem)] font-extrabold leading-[0.92] tracking-[-0.06em] lg:text-[clamp(3rem,6vw,6rem)]"
          >
            <Scramble className="block" eager text={first} delay={reduced ? 0 : 300} duration={900} />
            <Scramble
              className="block text-transparent [-webkit-text-stroke:1.5px_#3b82ff] lg:[-webkit-text-stroke:2px_#3b82ff]"
              text={last}
              eager
              delay={reduced ? 0 : 500}
              duration={900}
            />
          </h1>
          <m.p className="rv mt-5 font-mono text-lg text-fg sm:text-xl" {...fade(base)}>
            {profile.title}
          </m.p>
          <m.p className="rv mt-4 max-w-xl text-xl text-muted" {...fade(base + 0.12)}>
            <span className="text-fg">&ldquo;{profile.tagline}&rdquo;</span>
          </m.p>
          <m.div className="rv mt-10" {...fade(base + 0.24)}>
            <Counters />
          </m.div>
          <m.div className="rv mt-8 flex flex-wrap items-center gap-3 font-mono text-sm" {...fade(base + 0.36)}>
            <Magnetic>
              <a href="#projects" className="flex min-h-10 items-center border border-accent bg-accent px-4 py-2 font-bold text-bg transition-colors hover:bg-transparent hover:text-accent">
                See the work
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.cv} className="flex min-h-10 items-center border border-line px-4 py-2 transition-colors hover:border-accent hover:text-accent">
                CV
              </a>
            </Magnetic>
            <OpenPalette className="lg:hidden" />
          </m.div>
        </div>
        <m.div className="rv min-w-0" {...fade(base + 0.2)}>
          <LumonPanel />
        </m.div>
      </div>
    </section>
  );
}
