"use client";

import { useEffect, useState } from "react";
import { profile, sections } from "@/lib/data";
import OpenPalette from "./OpenPalette";

/** Sticky top bar: logo, section links with an active marker, palette and social links. */
export default function TopNav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.01, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-8 lg:px-10">
        <a href="#top" className="-my-2 flex min-h-10 items-center font-mono text-sm text-accent lg:text-base">
          jpc<span className="text-muted">://</span>
        </a>
        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {sections.slice(1).map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "true" : undefined}
                  className={`group flex items-center gap-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                    active === s.id ? "text-accent" : "text-muted hover:text-fg"
                  }`}
                >
                  <span className="text-[10px] opacity-60">{String(i + 1).padStart(2, "0")}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <p className="hidden font-mono text-xs text-muted lg:block">
            <a className="hover:text-accent" href={profile.github} target="_blank" rel="noopener noreferrer">github</a>
            {" · "}
            <a className="hover:text-accent" href={profile.linkedin} target="_blank" rel="noopener noreferrer">linkedin</a>
          </p>
          <OpenPalette />
        </div>
      </div>
    </header>
  );
}
