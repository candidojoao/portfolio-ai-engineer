// Single source of truth for the pixel João sprite. Pure data, no client code (also used by OG image + favicon).

export const PAL: Record<string, string> = {
  H: "#2e1c10", // hair, short darker sides
  h: "#4a2f1f", // hair top
  l: "#6b4630", // hair highlight (quiff)
  f: "#e8c2a3", // skin
  d: "#cf9f80", // skin shade (jaw, neck, nose, ears)
  e: "#3a2314", // eyebrows
  w: "#f2f5fa", // shirt / eye white
  p: "#4a2c17", // pupil (brown)
  m: "#47280f", // mustache
  M: "#2f1a0a", // mustache shade
  q: "#b9795f", // mouth
  j: "#3a3f48", // jacket
  J: "#2a2e35", // jacket shade / lapel
  c: "#cfd6e2", // shirt shade
  b: "#1f4fd8", // tie
  t: "#3b82ff", // tie highlight
  B: "#16389c", // tie dark
  k: "#05070a",
};

/** Overwrite part of a row; '.' in `s` leaves the underlying pixel alone. */
export function put(rows: string[], y: number, x: number, s: string): string[] {
  const r = rows.slice();
  const line = r[y].split("");
  [...s].forEach((ch, i) => {
    if (ch !== ".") line[x + i] = ch;
  });
  r[y] = line.join("");
  return r;
}

/** Large sprite, 24 x 30. Eyes are NOT baked in (see EYES). */
export const BASE: string[] = [
  ".........hhhhhhhh.......", // 0
  ".......hhhhllllllhhh....", // 1
  "......hhhhhllllllhhhhh..", // 2
  ".....Hhhhhhhhhhhhhhhhh..", // 3
  ".....HHhhhhhhhhhhHH.....", // 4
  ".....HHhhhhhhhhhhHH.....", // 5
  ".....HHffhhhhhhhhHH.....", // 6
  ".....HHffffffhhhhHH.....", // 7
  ".....HHfffffffffhHH.....", // 8
  ".....HffeeeffeeeffH.....", // 9
  ".....dffffffffffffd.....", // 10 eyes go here (x 8..10, 13..15)
  ".....dffffffffffffd.....", // 11
  ".....dffffffffffffd.....", // 12
  "......ffffffdfffff......", // 13
  "......fffffddfffff......", // 14
  "......ffmmmmmmmmff......", // 15 mustache
  "......fmmmmMMmmmmf......", // 16 mustache
  ".......fffqqqqfff.......", // 17 mouth
  "........dffffffd........", // 18
  ".........dddddd.........", // 19
  "...JjjjjwwddddwwjjjjJ...", // 20
  "..JjjjJJwwtbbBwwJJjjjJ..", // 21
  ".JjjjjjJJwwtbwwJJjjjjjJ.", // 22
  ".JjjjjjjJJwtbwJJjjjjjjJ.", // 23
  ".JjjjjjjJJtbbBJJjjjjjjJ.", // 24
  ".JjjjjjjjJtbbBJjjjjjjjJ.", // 25
  ".JjjjjjjjJtbbBJjjjjjjjJ.", // 26
  ".JjjjjjjjJtbbBJjjjjjjjJ.", // 27
  ".JjjjjjjjJjtbjJjjjjjjjJ.", // 28
  ".JjjjjjjjjjjjjjjjjjjjjJ.", // 29
].map((r) => r.padEnd(24, ".").slice(0, 24));

export const COLS = 24;
export const EYE_L = { x: 8, y: 10 };
export const EYE_R = { x: 13, y: 10 };

/** Bake eyes into rows (static uses: OG image, favicon, badge). */
export function bakeEyes(rows: string[], l: { x: number; y: number }, r: { x: number; y: number }, ex = 1, ey = 0): string[] {
  let o = rows;
  for (const e of [l, r]) {
    o = put(o, e.y, e.x, "www");
    o = put(o, e.y + 1, e.x, "www");
    o = put(o, e.y + ey, e.x + ex, "p");
  }
  return o;
}

export const BIG_STATIC = bakeEyes(BASE, EYE_L, EYE_R);

/** Small sprite, 16 x 18, for 48px and favicon uses. Eyes baked in. */
export const SMALL: string[] = [
  ".....hhhhhh.....", // 0
  "....hhllllhhh...", // 1
  "...hhhhhhhhhhh..", // 2
  "...HhhhhhhhhH...", // 3
  "...HHhhhhhhHH...", // 4
  "...HhhhhhhhhH...", // 5
  "...HfeeffeefH...", // 6
  "...HfwpffpwfH...", // 7
  "...HfffddfffH...", // 8
  "...HfmmmmmmfH...", // 9
  "....mmmmmmmm....", // 10
  ".....ffqqff.....", // 11
  "......ffff......", // 12
  ".....wwddww.....", // 13
  "..jjjJwbbwJjjj..", // 14
  "..jjjjjtbjjjjj..", // 15
  ".jjjjjjtbjjjjjj.", // 16
  ".jjjjjjbbjjjjjj.", // 17
].map((r) => r.padEnd(16, ".").slice(0, 16));
export const SMALL_COLS = 16;
