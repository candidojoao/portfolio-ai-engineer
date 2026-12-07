"use client";

import * as m from "framer-motion/m";
import { useMotionValue, useSpring } from "framer-motion";
import type { Project } from "@/lib/data";
import { usePrefersReducedMotion } from "@/lib/hooks";

export default function ProjectCard({
  p,
  index,
  onOpen,
  onPreload,
}: {
  p: Project;
  index: number;
  onOpen: () => void;
  onPreload: () => void;
}) {
  const reduced = usePrefersReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <m.article
      layoutId={`card-${p.id}`}
      className="lit gb border border-line bg-panel p-5 sm:p-6"
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerEnter={onPreload}
      onPointerMove={(e) => {
        const el = e.currentTarget as HTMLElement;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        if (!reduced && e.pointerType === "mouse") {
          ry.set((px - 0.5) * 8); // max 4deg
          rx.set(-(py - 0.5) * 8);
        }
      }}
      onPointerLeave={reset}
    >
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
          <span>CASE {String(index + 1).padStart(2, "0")}</span>
          {p.status === "in-progress" && (
            <span className="border border-accent/60 px-1.5 py-0.5 uppercase tracking-widest text-accent">in progress</span>
          )}
          {p.status === "mvp" && (
            <span className="border border-line px-1.5 py-0.5 uppercase tracking-widest text-muted">MVP</span>
          )}
        </div>
        <h3 className="mt-1 font-mono text-xl font-bold text-fg">
          <button
            type="button"
            onClick={() => {
              reset();
              onOpen();
            }}
            onFocus={onPreload}
            aria-haspopup="dialog"
            className="text-left transition-colors hover:text-accent after:absolute after:inset-0 after:content-['']"
          >
            {p.name}
            <span className="sr-only"> (open case study)</span>
          </button>
        </h3>
        <dl className="mt-4 space-y-3 text-sm">
          {(
            [
              ["Problem", p.problem],
              [(p.builtTitle ?? "Built"), p.built],
              ["Result", p.result],
            ] as const
          ).map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-xs uppercase tracking-widest text-accent">{k}</dt>
              <dd className="mt-0.5 text-fg/90">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
          <ul className="flex flex-wrap gap-2" aria-label="Stack">
            {p.stack.map((s) => (
              <li key={s} className="border border-line px-2 py-0.5 font-mono text-xs text-muted">
                {s}
              </li>
            ))}
          </ul>
          <span className="flex items-center gap-4 font-mono text-xs">
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 -my-3 inline-block py-3 text-muted hover:text-accent"
              >
                repo <span aria-hidden>↗</span>
                <span className="sr-only"> (opens GitHub repository)</span>
              </a>
            )}
            <span aria-hidden className="text-accent">
              open ▸
            </span>
          </span>
        </div>
      </div>
    </m.article>
  );
}
