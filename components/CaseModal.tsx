"use client";

import { useEffect, useRef } from "react";
import * as m from "framer-motion/m";
import type { Project } from "@/lib/data";
import { getLenis } from "@/lib/scroll";

const FOCUSABLE = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

export default function CaseModal({ p, index, onClose }: { p: Project; index: number; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const lenis = getLenis();
    lenis?.stop();
    const html = document.documentElement;
    const oldOverflow = html.style.overflow;
    if (!lenis) html.style.overflow = "hidden";
    box.current?.querySelector<HTMLElement>("[data-close]")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "Tab" && box.current) {
        const f = [...box.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (!box.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lenis?.start();
      html.style.overflow = oldOverflow;
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <>
      <m.div
        aria-hidden
        className="fixed inset-0 z-[65] bg-black/80 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <div className="pointer-events-none fixed inset-0 z-[66] grid place-items-center p-3 sm:p-6">
        <m.div
          ref={box}
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ opacity: 0, y: 8, scale: 0.98, transition: { duration: 0.14 } }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-title"
          data-lenis-prevent
          className="pointer-events-auto max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-accent/60 bg-panel p-6 shadow-[0_0_60px_rgba(59,130,255,.15)] sm:p-8"
        >
          <m.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.15 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</div>
                <h3 id="case-title" className="mt-1 font-mono text-2xl font-bold text-fg">
                  {p.name}
                  {p.status === "in-progress" && (
                    <span className="ml-2 align-middle font-mono text-xs uppercase tracking-widest text-accent">in progress</span>
                  )}
                  {p.status === "mvp" && (
                    <span className="ml-2 align-middle font-mono text-xs uppercase tracking-widest text-muted">MVP</span>
                  )}
                </h3>
              </div>
              <button
                type="button"
                data-close
                onClick={onClose}
                className="shrink-0 border border-line px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
              >
                close <span aria-hidden>Esc</span>
              </button>
            </div>
            <dl className="mt-6 space-y-5">
              {(
                [
                  ["Problem", p.problem],
                  [(p.builtTitle ?? "Built"), p.built],
                  ["Result", p.result],
                ] as const
              ).map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-xs uppercase tracking-widest text-accent">{k}</dt>
                  <dd className="mt-1 text-base leading-relaxed text-fg/90">{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
              {p.stack.map((s) => (
                <li key={s} className="border border-line px-2 py-0.5 font-mono text-xs text-muted">
                  {s}
                </li>
              ))}
            </ul>
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block border border-accent px-4 py-2 font-mono text-sm text-accent transition-colors hover:bg-accent hover:text-bg"
              >
                View the repository <span aria-hidden>↗</span>
                <span className="sr-only"> (opens GitHub)</span>
              </a>
            )}
          </m.div>
        </m.div>
      </div>
    </>
  );
}
