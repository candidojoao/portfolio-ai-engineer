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
import JMascot from "./JMascot";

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
  const base = reduced ? 0 : 1.45;
  return (
    <section id="top" className="relative isolate px-4 py-16 sm:px-8 lg:px-0 lg:py-24">
      <HeroField />
      <JMascot />
      <TypeLine />
      <p className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-accent">{profile.location}</p>
      <h1 className="mt-4 font-mono text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
        <Scramble text={profile.name} delay={reduced ? 0 : 650} duration={900} />
      </h1>
      <m.p className="rv mt-3 font-mono text-lg text-fg sm:text-xl" {...fade(base)}>
        {profile.title}
      </m.p>
      <m.p className="rv mt-6 max-w-xl text-xl text-muted" {...fade(base + 0.12)}>
        <span className="text-fg">&ldquo;{profile.tagline}&rdquo;</span>
      </m.p>
      <m.div className="rv mt-12" {...fade(base + 0.24)}>
        <Counters />
      </m.div>
      <m.div className="rv mt-10 flex flex-wrap items-center gap-3 font-mono text-sm" {...fade(base + 0.36)}>
        <Magnetic>
          <a href="#projects" className="block border border-accent bg-accent px-4 py-2 font-bold text-bg transition-colors hover:bg-transparent hover:text-accent">
            See the work
          </a>
        </Magnetic>
        <Magnetic>
          <a href={profile.cv} className="block border border-line px-4 py-2 transition-colors hover:border-accent hover:text-accent">
            CV
          </a>
        </Magnetic>
        <OpenPalette className="lg:hidden" />
      </m.div>
    </section>
  );
}
