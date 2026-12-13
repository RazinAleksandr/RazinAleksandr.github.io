/**
 * The pixel art of the world: a 3×5 font for the signs and the player's
 * sprite sheet. Everything is drawn at 1 px = 1 world pixel and scaled up by
 * the browser with `image-rendering: pixelated`.
 */

type Ctx = CanvasRenderingContext2D;

// ---------------------------------------------------------------- font ----

const GLYPHS: Record<string, string[]> = {
  A: [".#.", "#.#", "###", "#.#", "#.#"],
  B: ["##.", "#.#", "##.", "#.#", "##."],
  C: [".##", "#..", "#..", "#..", ".##"],
  D: ["##.", "#.#", "#.#", "#.#", "##."],
  E: ["###", "#..", "##.", "#..", "###"],
  F: ["###", "#..", "##.", "#..", "#.."],
  G: [".##", "#..", "#.#", "#.#", ".##"],
  H: ["#.#", "#.#", "###", "#.#", "#.#"],
  I: ["###", ".#.", ".#.", ".#.", "###"],
  J: ["..#", "..#", "..#", "#.#", ".#."],
  K: ["#.#", "#.#", "##.", "#.#", "#.#"],
  L: ["#..", "#..", "#..", "#..", "###"],
  M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"],
  N: ["#..#", "##.#", "#.##", "#..#", "#..#"],
  O: [".#.", "#.#", "#.#", "#.#", ".#."],
  P: ["##.", "#.#", "##.", "#..", "#.."],
  Q: [".#.", "#.#", "#.#", "##.", ".##"],
  R: ["##.", "#.#", "##.", "#.#", "#.#"],
  S: [".##", "#..", ".#.", "..#", "##."],
  T: ["###", ".#.", ".#.", ".#.", ".#."],
  U: ["#.#", "#.#", "#.#", "#.#", "###"],
  V: ["#.#", "#.#", "#.#", "#.#", ".#."],
  W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"],
  X: ["#.#", "#.#", ".#.", "#.#", "#.#"],
  Y: ["#.#", "#.#", ".#.", ".#.", ".#."],
  Z: ["###", "..#", ".#.", "#..", "###"],
  "0": ["###", "#.#", "#.#", "#.#", "###"],
  "1": [".#.", "##.", ".#.", ".#.", "###"],
  "2": ["##.", "..#", ".#.", "#..", "###"],
  "3": ["##.", "..#", ".#.", "..#", "##."],
  "4": ["#.#", "#.#", "###", "..#", "..#"],
  "5": ["###", "#..", "##.", "..#", "##."],
  "6": [".##", "#..", "###", "#.#", "###"],
  "7": ["###", "..#", ".#.", ".#.", ".#."],
  "8": ["###", "#.#", "###", "#.#", "###"],
  "9": ["###", "#.#", "###", "..#", "##."],
  " ": ["..", "..", "..", "..", ".."],
  ".": [".", ".", ".", ".", "#"],
  "·": [".", ".", "#", ".", "."],
  ":": [".", "#", ".", "#", "."],
  "!": ["#", "#", "#", ".", "#"],
  "-": ["...", "...", "###", "...", "..."],
  "/": ["..#", "..#", ".#.", "#..", "#.."],
  "?": ["##.", "..#", ".#.", "...", ".#."],
  ">": ["#..", ".#.", "..#", ".#.", "#.."],
  _: ["...", "...", "...", "...", "###"],
  "'": ["#", "#", ".", ".", "."],
  "#": ["#.#", "###", "#.#", "###", "#.#"],
};

/** width of a string in the pixel font, 1 px between glyphs */
export function textWidth(s: string): number {
  let w = 0;
  for (const ch of s.toUpperCase()) w += (GLYPHS[ch] ?? GLYPHS["?"])[0].length + 1;
  return Math.max(0, w - 1);
}

/** draw a string in the pixel font with its top-left corner at x, y */
export function text(ctx: Ctx, s: string, x: number, y: number, color: string) {
  ctx.fillStyle = color;
  let cx = Math.round(x);
  for (const ch of s.toUpperCase()) {
    const g = GLYPHS[ch] ?? GLYPHS["?"];
    for (let r = 0; r < 5; r++) {
      const row = g[r];
      for (let c = 0; c < row.length; c++) if (row[c] === "#") ctx.fillRect(cx + c, Math.round(y) + r, 1, 1);
    }
    cx += g[0].length + 1;
  }
}

// -------------------------------------------------------------- player ----

/**
 * The player: blond hair, black tee, dark jeans, white sneakers — the
 * portrait, at ten pixels wide. Rows are 10 px; `.` is transparent.
 */
const PAL: Record<string, string> = {
  o: "#1d1a17", // outline
  H: "#e6c784", // hair
  h: "#bf9a58", // hair, shade
  S: "#f2cba9", // skin
  s: "#d7a283", // skin, shade
  E: "#3a4656", // eyes
  K: "#1f1f24", // tee
  k: "#3a3a44", // tee, light
  P: "#3d4a66", // jeans
  p: "#2d364c", // jeans, shade
  B: "#f4f2ee", // sneakers
};

const HEAD_FRONT = [
  "..oooooo..",
  ".oHHHHHHo.",
  "oHHHHHHHHo",
  "oHHHHHHhHo",
  "ohSSSSSSho",
  ".oSESSESo.",
  ".oSSSSSSo.",
  "..osSSso..",
];
const HEAD_BACK = [
  "..oooooo..",
  ".oHHHHHHo.",
  "oHHHHHHHHo",
  "oHHHHHHHHo",
  "ohHHHHHHho",
  ".ohHHHHho.",
  ".osSSSSso.",
  "..osSSso..",
];
const HEAD_SIDE = [
  "..ooooo...",
  ".oHHHHHo..",
  "oHHHHHHHo.",
  "oHHHHHHHHo",
  "ohHHhSSSSo",
  ".ohHSSSESo",
  "..ohSSSSo.",
  "...osSso..",
];
const BODY_FRONT = [
  ".okKKKKko.",
  "oKKKKKKKKo",
  "oSKKKKKKSo",
  "osKKKKKKso",
  ".oPPPPPPo.",
];
const BODY_SIDE = [
  "..okKKKo..",
  "..oKKKKo..",
  "..oKSKKo..",
  "..oKsKKo..",
  "..oPPPPo..",
];
const LEGS_FRONT = [
  [".oPPooPPo.", ".oBBooBBo."],
  [".oPPo.oPo.", ".oBBo..o.."],
  [".oPo.oPPo.", "..o..oBBo."],
];
const LEGS_SIDE = [
  ["..oPpPPo..", "..oBBBBo.."],
  [".oPo.oPo..", ".oBo..oBo."],
  ["..oPPPo...", "..oBBBo..."],
];

export type Facing = "down" | "up" | "left" | "right";
export const SPRITE_W = 10;
export const SPRITE_H = 15;

function rows(facing: Facing, frame: number): string[] {
  const f = frame % 3;
  if (facing === "down") return [...HEAD_FRONT, ...BODY_FRONT, ...LEGS_FRONT[f]];
  if (facing === "up") return [...HEAD_BACK, ...BODY_FRONT, ...LEGS_FRONT[f]];
  return [...HEAD_SIDE, ...BODY_SIDE, ...LEGS_SIDE[f]];
}

/** pre-rendered frames: sheet[facing][frame] */
export function buildSprites(): Record<Facing, HTMLCanvasElement[]> {
  const out = {} as Record<Facing, HTMLCanvasElement[]>;
  for (const facing of ["down", "up", "left", "right"] as Facing[]) {
    out[facing] = [0, 1, 2].map((frame) => {
      const c = document.createElement("canvas");
      c.width = SPRITE_W; c.height = SPRITE_H;
      const ctx = c.getContext("2d")!;
      const rs = rows(facing, frame);
      rs.forEach((row, y) => {
        // the side view is drawn facing right; left is its mirror
        const r = facing === "left" ? [...row].reverse().join("") : row;
        for (let x = 0; x < r.length; x++) {
          const col = PAL[r[x]];
          if (col) { ctx.fillStyle = col; ctx.fillRect(x, y, 1, 1); }
        }
      });
      return c;
    });
  }
  return out;
}
