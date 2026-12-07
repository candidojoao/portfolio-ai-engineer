import { BASE, COLS, EYE_L, EYE_R, PAL, SMALL, SMALL_COLS, BIG_STATIC } from "@/lib/jSprite";

export { BASE, COLS, PAL, SMALL, SMALL_COLS, BIG_STATIC };

/** Eyes: ex 0..2 and ey 0..1 shift the (brown) pupils inside the whites. */
export function Eyes({ ex = 1, ey = 0, blink = false }: { ex?: number; ey?: number; blink?: boolean }) {
  return (
    <>
      {[EYE_L, EYE_R].map((e) => (
        <g key={e.x}>
          <rect x={e.x} y={e.y} width={3} height={2} fill={PAL.w} />
          {blink ? (
            <>
              <rect x={e.x} y={e.y} width={3} height={2} fill={PAL.f} />
              <rect x={e.x} y={e.y + 1} width={3} height={1} fill={PAL.e} />
            </>
          ) : (
            <rect x={e.x + ex} y={e.y + ey} width={1} height={1} fill={PAL.p} />
          )}
        </g>
      ))}
    </>
  );
}

/** Mouth overlay: open = tiny 'talking' frame (1px change), smile = cheer. */
export function Mouth({ open = false, smile = false }: { open?: boolean; smile?: boolean }) {
  if (smile) return <rect x={10} y={17} width={4} height={1} fill={PAL.w} />;
  if (open) return <rect x={11} y={17} width={2} height={1} fill={PAL.M} />;
  return null;
}
