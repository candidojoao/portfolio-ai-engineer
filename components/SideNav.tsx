"use client";

import { useEffect, useState } from "react";
import { profile, sections } from "@/lib/data";
import OpenPalette from "./OpenPalette";

export default function SideNav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* mobile top bar */}
      <header className="sticky top-0 z-40 flex lg:hidden items-center justify-between border-b border-line bg-bg/95 px-4 py-3">
        <a href="#top" className="-my-2 flex min-h-10 items-center font-mono text-sm text-accent">
          jpc<span className="text-muted">://</span>
        </a>
        <OpenPalette />
      </header>

      {/* desktop sticky side */}
      <aside className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 flex-col justify-between py-16 pr-8">
        <div>
          <a href="#top" className="font-mono text-lg text-accent">
            jpc<span className="text-muted">://</span>
          </a>
          <nav aria-label="Sections" className="mt-12">
            <ul className="space-y-3">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={active === s.id ? "true" : undefined}
                    className={`group flex items-center gap-3 font-mono text-xs uppercase tracking-widest ${
                      active === s.id ? "text-accent" : "text-muted hover:text-fg"
                    }`}
                  >
                    <span className={`h-px transition-all ${active === s.id ? "w-12 bg-accent" : "w-6 bg-muted group-hover:w-12"}`} />
                    <span>{String(i).padStart(2, "0")} {s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="space-y-4">
          <OpenPalette />
          <p className="font-mono text-xs text-muted">
            <a className="hover:text-accent" href={profile.github} target="_blank" rel="noopener noreferrer">github</a>
            {" · "}
            <a className="hover:text-accent" href={profile.linkedin} target="_blank" rel="noopener noreferrer">linkedin</a>
          </p>
        </div>
      </aside>
    </>
  );
}
