"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { projects, type Project } from "@/lib/data";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";
import AgentTrace from "./AgentTrace";
import StudeoDesk from "./StudeoDesk";
import { IrisVisual, LiveVisual } from "./ProjectVisuals";

const loadModal = () => import("./CaseModal");
const CaseModal = dynamic(loadModal, { ssr: false });

function Visual({ p }: { p: Project }) {
  if (p.id === "puffle-hub") return <AgentTrace />;
  if (p.id === "studeo-mcp") return <StudeoDesk />;
  if (p.id === "iris") return <IrisVisual />;
  if (p.id === "live-analysis") return <LiveVisual />;
  return null;
}

function indexFromHash() {
  if (typeof window === "undefined") return 0;
  const h = window.location.hash.replace(/^#/, "");
  const i = projects.findIndex((p) => p.id === h || `project-${p.id}` === h);
  return i >= 0 ? i : 0;
}

export default function Projects() {
  const reduced = usePrefersReducedMotion();
  const fine = useFinePointer();
  const [sel, setSel] = useState(0);
  const [open, setOpen] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const apply = () => setSel(indexFromHash());
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const go = (i: number, opts?: { focus?: boolean; hash?: boolean }) => {
    const n = (i + projects.length) % projects.length;
    setSel(n);
    if (opts?.focus) tabs.current[n]?.focus();
    if (opts?.hash) history.replaceState(null, "", `#project-${projects[n].id}`);
  };

  const onTabsKey = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = {
      ArrowDown: sel + 1,
      ArrowRight: sel + 1,
      ArrowUp: sel - 1,
      ArrowLeft: sel - 1,
      Home: 0,
      End: projects.length - 1,
    };
    if (map[e.key] === undefined) return;
    e.preventDefault();
    go(map[e.key], { focus: true, hash: true });
  };

  const p = projects[sel];

  return (
    <>
      <div className="grid h-full min-h-0 gap-4 lg:grid-cols-[minmax(15rem,3fr)_minmax(0,7fr)] lg:gap-6">
        <div
          role="tablist"
          aria-label="Projects"
          onKeyDown={onTabsKey}
          className="tabs-scroll -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {projects.map((item, i) => {
            const on = i === sel;
            return (
              <button
                key={item.id}
                id={`project-${item.id}`}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="project-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => go(i, { hash: true })}
                onPointerEnter={(e) => {
                  if (fine && e.pointerType === "mouse") go(i);
                }}
                className={`snap-start shrink-0 border px-3 py-2.5 text-left transition-colors lg:w-full lg:border-x-0 lg:border-t-0 lg:border-b lg:border-line lg:px-4 lg:py-4 ${
                  on
                    ? "border-accent bg-panel text-fg lg:border-b-line lg:bg-transparent"
                    : "border-line bg-transparent text-muted hover:text-fg"
                }`}
              >
                <span className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className={`mt-2 hidden h-px w-5 shrink-0 transition-all lg:block ${on ? "w-8 bg-accent" : "bg-muted/60"}`}
                  />
                  <span className={`mt-0.5 font-mono text-[11px] tabular-nums ${on ? "text-accent" : "text-muted"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`min-w-0 flex-1 font-mono text-sm font-bold leading-tight lg:text-base ${on ? "text-fg" : ""}`}>
                    {item.name}
                  </span>
                  <span className="shrink-0 pt-0.5 font-mono text-[10px] uppercase tracking-widest text-muted">{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="project-panel"
          role="tabpanel"
          aria-labelledby={`project-${p.id}`}
          className="flex min-h-0 flex-col border border-line bg-panel lg:h-full"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={p.id}
              className="flex min-h-0 flex-1 flex-col"
              initial={reduced ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, x: -12 }}
              transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex min-h-0 w-full flex-1 flex-col justify-center overflow-hidden bg-[#04070b]">
                <Visual p={p} />
              </div>
              <div className="shrink-0 border-t border-line px-4 py-3 sm:px-5 sm:py-4">
                <h3 className="font-mono text-base font-bold text-fg sm:text-lg">
                  {p.name}
                  {p.status === "in-progress" && (
                    <span className="ml-2 align-middle font-mono text-[10px] uppercase tracking-widest text-accent">in progress</span>
                  )}
                  {p.status === "mvp" && (
                    <span className="ml-2 align-middle font-mono text-[10px] uppercase tracking-widest text-muted">MVP</span>
                  )}
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-fg/80">{p.blurb}</p>
                <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
                    {p.tags.slice(0, 3).map((t) => (
                      <li key={t} className="border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="flex items-center gap-4 font-mono text-xs">
                    {p.href && (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-accent"
                      >
                        repo <span aria-hidden>↗</span>
                        <span className="sr-only"> (opens GitHub repository)</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        loadModal();
                        setOpen(true);
                      }}
                      onPointerEnter={loadModal}
                      onFocus={loadModal}
                      aria-haspopup="dialog"
                      className="pixel-btn inline-flex min-h-10 items-center gap-2 border border-accent bg-accent px-3 py-1.5 font-mono text-xs font-bold text-bg shadow-[3px_3px_0_#16325f] transition-[transform,box-shadow,background-color,color] duration-150 hover:-translate-y-0.5 hover:bg-[#6aa4ff] hover:shadow-[4px_4px_0_#16325f] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#16325f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      details <span aria-hidden>▸</span>
                    </button>
                  </span>
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {open && <CaseModal p={p} index={sel} onClose={close} />}
      </AnimatePresence>
    </>
  );
}
