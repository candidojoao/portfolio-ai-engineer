"use client";

import Image from "next/image";
import { usePrefersReducedMotion } from "@/lib/hooks";

type Props = {
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Extra classes for the wrapping frame. */
  frameClassName?: string;
};

/** Real photograph of João, framed for the Lumon/terminal look. Face stays natural; a light blue duotone appears on hover. */
export default function PhotoPortrait({
  priority = false,
  sizes = "(min-width: 1024px) 240px, (min-width: 640px) 200px, 160px",
  className = "",
  frameClassName = "",
}: Props) {
  const reduced = usePrefersReducedMotion();
  return (
    <div className={`group/photo relative overflow-hidden border border-accent/40 bg-[#05070a] ${frameClassName}`}>
      <Image
        src="/images/joao.jpg"
        alt="Photograph of João Paulo Candido, wearing a dark suit and a blue tie"
        width={720}
        height={960}
        sizes={sizes}
        priority={priority}
        className={`h-full w-full object-cover object-[center_20%] ${className}`}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(255,255,255,.07) 0 1px, transparent 1px 4px)",
        }}
      />
      {!reduced && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-accent/30 mix-blend-color opacity-0 transition-opacity duration-300 group-hover/photo:opacity-100"
        />
      )}
    </div>
  );
}
