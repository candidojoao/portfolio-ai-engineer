import type Lenis from "lenis";

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

/** Scroll to an element id, using Lenis when active and native scrolling otherwise. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const bar = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
  if (lenis) lenis.scrollTo(el, { duration: 1.1, offset: -(bar + 8) });
  else el.scrollIntoView();
}
