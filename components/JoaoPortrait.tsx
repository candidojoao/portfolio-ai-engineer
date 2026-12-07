"use client";

export type Eye = { x: number; y: number };

/** Approved pixel portrait of João, with blink / Santos scarf variants. */
export default function JoaoPortrait({
  blink = false,
  scarf = false,
  follow,
  waving = false,
  className = "",
  alt = "Pixel portrait of João Paulo Candido",
}: {
  blink?: boolean;
  scarf?: boolean;
  follow?: Eye;
  waving?: boolean;
  className?: string;
  alt?: string;
}) {
  const src = scarf
    ? blink
      ? "/characters/joao-scarf-blink.png"
      : "/characters/joao-scarf.png"
    : blink
      ? "/characters/joao-blink.png"
      : "/characters/joao.png";
  const tx = follow ? (follow.x - 1) * 3 : 0;
  const ty = follow ? follow.y * 2 : 0;
  const rot = (follow ? (follow.x - 1) * 3.5 : 0) + (waving ? -6 : 0);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={128}
      height={123}
      draggable={false}
      className={`select-none ${className}`}
      style={{
        imageRendering: "pixelated",
        transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg)`,
        transformOrigin: "50% 80%",
        transition: "transform 150ms ease-out",
      }}
    />
  );
}
