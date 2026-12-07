import { put } from "./pixel";

export const PAL = {
  g: "#c4cbd8", // headphone band
  H: "#1c2330", // hair dark
  h: "#323b4d", // hair
  f: "#d9a27e", // skin
  b: "#3b82ff",
  s: "#3a4456",
  u: "#0e131b", // hoodie
  w: "#f2f5fa",
  k: "#05070a",
};

let rows = [
  "....gggggggg....",
  "...gHHHHHHHHg...",
  "..gHhhhhhhhhHg..",
  "..bHhhhhhhhhHb..",
  "..bhhhhhhhhhhb..",
  "..bhffffffffhb..",
  "..bffffffffffb..",
  "..bffffffffffb..",
  "..bffffffffffb..",
  "..bffffffffffb..",
  "...sssffffsss...",
  "..ssuuuuuuuuss..",
  ".suuuuuuuuuuuus.",
  ".suuuuuuuuuuuus.",
  ".suuuuuuuuuuuus.",
  ".suuuuuuuuuuuus.",
  ".suuuuuuuuuuuus.",
  "..ssssssssssss..",
];
rows = put(rows, 13, 2, "bbbbbbbbbbbb"); // hoodie stripe
rows = put(rows, 11, 6, "w..w"); // drawstrings
rows = put(rows, 12, 6, "w..w");
rows = put(rows, 15, 4, "ssssssss"); // pocket
rows = put(rows, 9, 7, "ss"); // mouth
export const BASE = rows;

/** Eyes: ex 0..2 and ey 0..1 shift the pupils. */
export function Eyes({ ex = 1, ey = 0, blink = false }: { ex?: number; ey?: number; blink?: boolean }) {
  return (
    <>
      <rect x={4} y={6} width={3} height={2} fill={PAL.w} />
      <rect x={9} y={6} width={3} height={2} fill={PAL.w} />
      {blink ? (
        <>
          <rect x={4} y={6} width={3} height={2} fill={PAL.f} />
          <rect x={9} y={6} width={3} height={2} fill={PAL.f} />
          <rect x={4} y={7} width={3} height={1} fill={PAL.k} />
          <rect x={9} y={7} width={3} height={1} fill={PAL.k} />
        </>
      ) : (
        <>
          <rect x={4 + ex} y={6 + ey} width={1} height={1} fill={PAL.k} />
          <rect x={9 + ex} y={6 + ey} width={1} height={1} fill={PAL.k} />
        </>
      )}
    </>
  );
}
