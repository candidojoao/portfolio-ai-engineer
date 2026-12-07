"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import * as m from "framer-motion/m";
import { AnimatePresence } from "framer-motion";
import { EMAIL, profile } from "@/lib/data";
import { Scramble } from "./Scramble";
import Magnetic from "./Magnetic";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const [note, setNote] = useState<string | null>(null);
  const timer = useRef<number>(0);

  const toast = (t: string) => {
    setNote(t);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setNote(null), 2200);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast("copied");
    } catch {
      toast(`copy failed: ${EMAIL}`);
    }
  };
  const btn = "block border border-line px-5 py-3 transition-colors hover:border-accent hover:text-accent";

  return (
    <div ref={ref}>
      <p className="font-mono text-[clamp(2.1rem,12vw,5.25rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.05em]" aria-label="Let's build something.">
        <Scramble className="block" text="LET'S BUILD" active={seen} duration={800} />
        <Scramble className="block text-accent" text="SOMETHING." active={seen} delay={200} duration={900} />
      </p>
      <p className="mt-6 max-w-lg text-lg text-muted">Looking for a junior software or AI engineering role — including remote and international. Email is the fastest way in.</p>
      <p className="mt-2 font-mono text-sm text-muted">{EMAIL}</p>

      <div className="relative mt-8 flex flex-wrap items-center gap-3 font-mono text-sm">
        <Magnetic>
          <button id="copy-email" type="button" onClick={copy} className="block border border-accent bg-accent px-5 py-3 font-bold text-bg transition-colors hover:bg-transparent hover:text-accent">
            copy email
          </button>
        </Magnetic>
        <Magnetic>
          <a className={btn} href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </Magnetic>
        <Magnetic>
          <a className={btn} href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </Magnetic>
        <Magnetic>
          <a className={btn} href={profile.cv}>CV</a>
        </Magnetic>
        <AnimatePresence>
          {note && (
            <m.span
              role="status"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="border border-accent/60 bg-[#05070a] px-3 py-1.5 text-xs text-accent"
            >
              ▸ {note}
            </m.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
