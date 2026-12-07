"use client";

import type { Project } from "@/lib/data";

export default function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <article
      className="lit border border-line bg-panel p-5 sm:p-6"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <div className="relative">
        <div className="font-mono text-xs text-muted">CASE {String(index + 1).padStart(2, "0")}</div>
        <h3 className="mt-1 font-mono text-xl font-bold text-fg">
          {p.href ? (
            <a href={p.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent after:absolute after:inset-0 after:content-['']">
              {p.name} <span className="text-accent" aria-hidden>↗</span>
              <span className="sr-only"> (opens GitHub repository)</span>
            </a>
          ) : (
            p.name
          )}
        </h3>
        <dl className="mt-4 space-y-3 text-sm">
          {(
            [
              ["Problem", p.problem],
              ["Built", p.built],
              ["Result", p.result],
            ] as const
          ).map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-xs uppercase tracking-widest text-accent">{k}</dt>
              <dd className="mt-0.5 text-fg/90">{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
          {p.stack.map((s) => (
            <li key={s} className="border border-line px-2 py-0.5 font-mono text-xs text-muted">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
