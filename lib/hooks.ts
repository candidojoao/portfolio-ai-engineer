"use client";

import { useSyncExternalStore } from "react";

function mq(query: string) {
  return {
    subscribe(cb: () => void) {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    get: () => window.matchMedia(query).matches,
  };
}
const reduced = mq("(prefers-reduced-motion: reduce)");
const compact = mq("(max-width: 639px)");
const fine = mq("(hover: hover) and (pointer: fine)");

/** Hydration-safe: false on the server and first client render. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(reduced.subscribe, reduced.get, () => false);
}
export function useFinePointer() {
  return useSyncExternalStore(fine.subscribe, fine.get, () => false);
}
export function useCompact() {
  return useSyncExternalStore(compact.subscribe, compact.get, () => false);
}
