/**
 * The world: a road that snakes up the map in time — 2018 at the bottom left,
 * now at the top — with a building for every place I've been. It is drawn
 * once into one canvas; the engine only ever crops it and adds noise.
 *
 * Coordinates are tiles (16 px) unless they say px.
 */
import { text, textWidth } from "./pixels";

export const TILE = 16;
export const W = 42;
export const H = 33;

export type Rect = { x: number; y: number; w: number; h: number };
export type Place = {
  id: string;
  /** where standing makes the place speak, in tiles */
  zone: Rect;
  /** shown on the minimap and in the list */
  label: string;
};

const enum T { Grass, Path, Water }

// --------------------------------------------------------------- layout ----

const ROADS: Rect[] = [
  { x: 1, y: 29, w: 38, h: 2 },   // 2018 → 2025, left to right
  { x: 37, y: 17, w: 2, h: 14 },  // up the right side
  { x: 3, y: 17, w: 36, h: 2 },   // 2025 → 2026, right to left
  { x: 3, y: 6, w: 2, h: 13 },    // up the left side
  { x: 3, y: 6, w: 29, h: 2 },    // now
];

type Building = Rect & { id: string; draw: (c: CanvasRenderingContext2D, r: Rect) => void };

const BUILDINGS: Building[] = [
  { id: "mining", x: 5, y: 24, w: 7, h: 5, draw: drawMining },
  { id: "itmo", x: 15, y: 24, w: 6, h: 5, draw: drawItmo },
  { id: "huawei", x: 25, y: 24, w: 7, h: 5, draw: drawHuawei },
  { id: "startup", x: 30, y: 12, w: 5, h: 5, draw: drawGarage },
  { id: "tradingview", x: 19, y: 12, w: 7, h: 5, draw: drawTradingView },
  { id: "eccv", x: 8, y: 12, w: 6, h: 5, draw: drawPavilion },
  { id: "insait", x: 7, y: 1, w: 9, h: 5, draw: drawInsait },
  { id: "real", x: 19, y: 1, w: 5, h: 5, draw: drawReal },
];

const POND: Rect = { x: 14, y: 20, w: 8, h: 3 };

const LABELS: Record<string, string> = {
  welcome: "Start",
  mining: "Mining University",
  itmo: "ITMO University",
  huawei: "Huawei",
  startup: "Startup",
  tradingview: "TradingView",
  eccv: "ECCV 2026",
  insait: "INSAIT",
  real: "Real",
  mailbox: "Mailbox",
  ood: "The pond",
};

const zoneFor = (b: Rect): Rect => ({ x: b.x + Math.floor(b.w / 2) - 1, y: b.y + b.h, w: 3, h: 2 });

export const PLACES: Place[] = [
  { id: "welcome", zone: { x: 1, y: 27, w: 4, h: 4 }, label: LABELS.welcome },
  ...BUILDINGS.map((b) => ({ id: b.id, zone: zoneFor(b), label: LABELS[b.id] })),
  { id: "mailbox", zone: { x: 26, y: 5, w: 4, h: 3 }, label: LABELS.mailbox },
  { id: "ood", zone: { x: 13, y: 19, w: 10, h: 5 }, label: LABELS.ood },
];

/** px, the middle of the road at its 2018 end */
export const SPAWN = { x: 2.5 * TILE, y: 30 * TILE };

// --------------------------------------------------------------- build ----

export type World = {
  canvas: HTMLCanvasElement;
  /** 1 where the player cannot stand */
  blocked: Uint8Array;
  /** the most certainty a tile can ever reach: the pond stays (nearly) noise */
  cap: Float32Array;
};

const inRect = (x: number, y: number, r: Rect) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;

function hash(x: number, y: number, s = 0) {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function inPond(x: number, y: number) {
  // an ellipse inside POND's rectangle, so the shore is round
  const cx = POND.x + POND.w / 2, cy = POND.y + POND.h / 2;
  const dx = (x + 0.5 - cx) / (POND.w / 2), dy = (y + 0.5 - cy) / (POND.h / 2);
  return dx * dx + dy * dy <= 1.05;
}

export function buildWorld(): World {
  const terrain = new Uint8Array(W * H);
  const blocked = new Uint8Array(W * H);
  const cap = new Float32Array(W * H).fill(1);
  const reserved = new Uint8Array(W * H); // no trees here

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (ROADS.some((r) => inRect(x, y, r))) terrain[i] = T.Path;
    // the pond never resolves: a pond-shaped hole of noise in a sharp world,
    // with only a hint of blue coming through
    if (inPond(x, y)) { terrain[i] = T.Water; blocked[i] = 1; cap[i] = 0.14; }
  }

  for (const b of BUILDINGS) {
    for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) blocked[y * W + x] = 1;
    for (let y = b.y - 1; y <= b.y + b.h; y++) for (let x = b.x - 1; x <= b.x + b.w; x++) {
      if (x >= 0 && y >= 0 && x < W && y < H) reserved[y * W + x] = 1;
    }
  }
  for (const p of PLACES) for (let y = p.zone.y; y < p.zone.y + p.zone.h; y++) for (let x = p.zone.x; x < p.zone.x + p.zone.w; x++) {
    if (x >= 0 && y >= 0 && x < W && y < H) reserved[y * W + x] = 1;
  }

  // trees: a solid border, then clumps wherever nothing else wants the ground
  const trees: [number, number][] = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (terrain[i] !== T.Grass || blocked[i]) continue;
    const border = x === 0 || y === 0 || x >= W - 2 || y === H - 1;
    const nearRoad = ROADS.some((r) => inRect(x, y, { x: r.x - 1, y: r.y - 1, w: r.w + 2, h: r.h + 2 }));
    const clump = hash(x >> 1, y >> 1, 7) > 0.62 && hash(x, y, 3) > 0.35;
    if (border || (!reserved[i] && !nearRoad && clump)) { blocked[i] = 1; trees.push([x, y]); }
  }

  // signs and the mailbox are solid too
  const PROPS: [number, number][] = [[3, 27], [27, 5], [22, 22]];
  for (const [x, y] of PROPS) blocked[y * W + x] = 1;

  // ---------------------------------------------------------------- draw --
  const canvas = document.createElement("canvas");
  canvas.width = W * TILE; canvas.height = H * TILE;
  const c = canvas.getContext("2d")!;

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const t = terrain[y * W + x];
    if (t === T.Path) drawPath(c, x, y, terrain);
    else if (t === T.Water) drawWater(c, x, y);
    else drawGrass(c, x, y);
  }
  // lamps along the roads, on the grass side, every so often
  for (const [x, y] of [[9, 28], [21, 28], [34, 28], [36, 22], [27, 16], [16, 16], [5, 11], [18, 5], [25, 8]] as const) drawLamp(c, x, y);

  for (const b of BUILDINGS) {
    const r = { x: b.x * TILE, y: b.y * TILE, w: b.w * TILE, h: b.h * TILE };
    shadow(c, r);
    b.draw(c, r);
  }
  // trees last, top to bottom, so a canopy sits over the tree behind it
  trees.sort((a, b) => a[1] - b[1]);
  for (const [x, y] of trees) drawTree(c, x, y);

  drawSignpost(c, 3, 27, "WORLD MODEL");
  drawSignpost(c, 22, 22, "OOD");
  drawMailbox(c, 27, 5);

  return { canvas, blocked, cap };
}

// --------------------------------------------------------------- tiles ----

const px = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, col: string) => {
  c.fillStyle = col; c.fillRect(x, y, w, h);
};

function drawGrass(c: CanvasRenderingContext2D, tx: number, ty: number) {
  const x0 = tx * TILE, y0 = ty * TILE;
  px(c, x0, y0, TILE, TILE, "#93b874");
  for (let i = 0; i < 18; i++) {
    const x = Math.floor(hash(tx, ty, i) * TILE), y = Math.floor(hash(ty, tx, i + 40) * TILE);
    px(c, x0 + x, y0 + y, 1, 1, hash(tx, ty, i + 90) > 0.5 ? "#84aa66" : "#a3c584");
  }
  // a tuft
  if (hash(tx, ty, 5) > 0.6) {
    const x = x0 + 3 + Math.floor(hash(tx, ty, 6) * 9), y = y0 + 4 + Math.floor(hash(tx, ty, 8) * 8);
    px(c, x, y, 1, 2, "#759c58"); px(c, x + 2, y, 1, 2, "#759c58"); px(c, x + 1, y - 1, 1, 3, "#759c58");
  }
  // flowers
  if (hash(tx, ty, 11) > 0.86) {
    const cols = ["#f4f1e8", "#f2c94c", "#e8879c", "#b6a6e8"];
    const col = cols[Math.floor(hash(tx, ty, 12) * cols.length)];
    const x = x0 + 2 + Math.floor(hash(tx, ty, 13) * 11), y = y0 + 2 + Math.floor(hash(tx, ty, 14) * 11);
    px(c, x, y, 1, 1, col); px(c, x + 1, y + 1, 1, 1, col); px(c, x - 1, y + 1, 1, 1, col); px(c, x, y + 2, 1, 1, col);
    px(c, x, y + 1, 1, 1, "#e0a43a");
  }
}

function drawPath(c: CanvasRenderingContext2D, tx: number, ty: number, terrain: Uint8Array) {
  const x0 = tx * TILE, y0 = ty * TILE;
  px(c, x0, y0, TILE, TILE, "#dcc9a0");
  for (let i = 0; i < 14; i++) {
    const x = Math.floor(hash(tx, ty, i + 200) * TILE), y = Math.floor(hash(ty, tx, i + 240) * TILE);
    px(c, x0 + x, y0 + y, 1, 1, hash(tx, ty, i + 280) > 0.5 ? "#cdb88c" : "#e7d8b5");
  }
  // a soft edge where the road meets the grass
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= W || y >= H ? T.Grass : terrain[y * W + x]);
  const edge = "#c2ad80";
  if (at(tx, ty - 1) !== T.Path) px(c, x0, y0, TILE, 1, edge);
  if (at(tx, ty + 1) !== T.Path) px(c, x0, y0 + TILE - 1, TILE, 1, edge);
  if (at(tx - 1, ty) !== T.Path) px(c, x0, y0, 1, TILE, edge);
  if (at(tx + 1, ty) !== T.Path) px(c, x0 + TILE - 1, y0, 1, TILE, edge);
}

function drawWater(c: CanvasRenderingContext2D, tx: number, ty: number) {
  const x0 = tx * TILE, y0 = ty * TILE;
  px(c, x0, y0, TILE, TILE, "#6f9fd0");
  for (let i = 0; i < 4; i++) {
    const x = Math.floor(hash(tx, ty, i + 300) * 11), y = Math.floor(hash(ty, tx, i + 330) * 14);
    px(c, x0 + x, y0 + y, 4, 1, "#a6c8ea");
  }
}

function drawTree(c: CanvasRenderingContext2D, tx: number, ty: number) {
  const x0 = tx * TILE, y0 = ty * TILE;
  const v = hash(tx, ty, 21);
  const dark = v > 0.5 ? "#3f6e3d" : "#456f37", mid = v > 0.5 ? "#55884a" : "#5e8c43", lite = "#76a95d";
  px(c, x0 + 3, y0 + 13, 10, 3, "rgba(30,40,20,.22)"); // shadow
  px(c, x0 + 7, y0 + 9, 2, 6, "#6d4a2e");
  // canopy: a stepped circle, 14 wide, rising 6 px into the tile above
  const rows = [[4, 8], [2, 12], [1, 14], [1, 14], [1, 14], [1, 14], [2, 12], [2, 12], [3, 10], [5, 6]];
  rows.forEach(([o, w], i) => px(c, x0 + o, y0 - 6 + i, w, 1, i < 3 ? mid : dark));
  rows.slice(0, 6).forEach(([o, w], i) => px(c, x0 + o + 1, y0 - 6 + i, Math.max(0, w - 6), 1, i < 2 ? lite : mid));
  px(c, x0 + 4, y0 - 3, 2, 1, lite);
}

function drawLamp(c: CanvasRenderingContext2D, tx: number, ty: number) {
  const x = tx * TILE + 7, y = ty * TILE;
  px(c, x - 1, y + 14, 4, 2, "rgba(30,40,20,.25)");
  px(c, x, y + 2, 2, 13, "#3b3f46");
  px(c, x - 2, y, 6, 3, "#3b3f46");
  px(c, x - 1, y + 1, 4, 1, "#ffe08a");
}

function shadow(c: CanvasRenderingContext2D, r: Rect) {
  px(c, r.x + 3, r.y + r.h - 2, r.w, 4, "rgba(30,40,20,.22)");
}

function sign(c: CanvasRenderingContext2D, cx: number, y: number, label: string, bg = "#f5f0e4", fg = "#23211e") {
  const w = textWidth(label) + 6;
  const x = Math.round(cx - w / 2);
  px(c, x - 1, y - 1, w + 2, 9, "#2a2622");
  px(c, x, y, w, 7, bg);
  text(c, label, x + 3, y + 1, fg);
}

function door(c: CanvasRenderingContext2D, r: Rect, col = "#6b4a33") {
  const dx = r.x + r.w / 2 - 6, dy = r.y + r.h - 17;
  px(c, dx - 1, dy - 1, 14, 18, "#2a2622");
  px(c, dx, dy, 12, 17, col);
  px(c, dx + 9, dy + 9, 1, 2, "#f2d48a");
  px(c, dx + 1, dy + 1, 10, 1, "rgba(255,255,255,.15)");
}

function windows(c: CanvasRenderingContext2D, r: Rect, y: number, h: number, glass: string, frame: string, skipDoor = true) {
  for (let x = r.x + 6; x + 10 <= r.x + r.w - 4; x += 16) {
    if (skipDoor && Math.abs(x + 5 - (r.x + r.w / 2)) < 12) continue;
    px(c, x - 1, y - 1, 12, h + 2, frame);
    px(c, x, y, 10, h, glass);
    px(c, x, y, 4, 1, "rgba(255,255,255,.55)");
    px(c, x + 4, y, 1, h, frame);
  }
}

function roof(c: CanvasRenderingContext2D, r: Rect, h: number, col: string, dark: string, lines = true) {
  px(c, r.x - 2, r.y + 2, r.w + 4, h, col);
  if (lines) for (let y = r.y + 6; y < r.y + 2 + h - 2; y += 4) px(c, r.x - 2, y, r.w + 4, 1, dark);
  px(c, r.x - 2, r.y + 2 + h - 2, r.w + 4, 2, dark);
  px(c, r.x - 3, r.y + 1, r.w + 6, 1, "#2a2622");
}

// ----------------------------------------------------------- buildings ----

function drawMining(c: CanvasRenderingContext2D, r: Rect) {
  // a classical front: pediment, columns, copper-green roof — St Petersburg
  px(c, r.x, r.y + 22, r.w, r.h - 22, "#e8dcc2");
  roof(c, r, 16, "#6c9a86", "#557e6c");
  // pediment
  const mid = r.x + r.w / 2;
  for (let i = 0; i < 9; i++) px(c, mid - 4 - i * 4, r.y + 13 + i, 8 + i * 8, 1, i === 0 ? "#2a2622" : "#efe5cf");
  px(c, r.x, r.y + 22, r.w, 2, "#b9aa8a");
  sign(c, mid, r.y + 26, "MINING U");
  for (let x = r.x + 6; x < r.x + r.w - 4; x += 12) {
    if (Math.abs(x + 2 - mid) < 10) continue;
    px(c, x, r.y + 36, 5, r.h - 38, "#f6efdf");
    px(c, x + 4, r.y + 36, 1, r.h - 38, "#c9b994");
  }
  px(c, r.x, r.y + r.h - 3, r.w, 3, "#b9aa8a");
  door(c, r, "#5a4632");
}

function drawItmo(c: CanvasRenderingContext2D, r: Rect) {
  px(c, r.x, r.y + 20, r.w, r.h - 20, "#e4e7ee");
  roof(c, r, 18, "#4c63c9", "#3b4fa8");
  sign(c, r.x + r.w / 2, r.y + 24, "ITMO");
  windows(c, r, r.y + 36, 9, "#a9c5e6", "#59647d", false);
  windows(c, r, r.y + 52, 9, "#a9c5e6", "#59647d");
  door(c, r, "#3b4fa8");
}

function drawHuawei(c: CanvasRenderingContext2D, r: Rect) {
  px(c, r.x, r.y + 20, r.w, r.h - 20, "#f3f1ed");
  roof(c, r, 18, "#cf3a33", "#a82c26");
  sign(c, r.x + r.w / 2, r.y + 24, "HUAWEI", "#f5f0e4", "#a82c26");
  windows(c, r, r.y + 36, 9, "#b9cfe0", "#6d6a66", false);
  windows(c, r, r.y + 52, 9, "#b9cfe0", "#6d6a66");
  door(c, r, "#5b5a58");
}

function drawGarage(c: CanvasRenderingContext2D, r: Rect) {
  px(c, r.x, r.y + 18, r.w, r.h - 18, "#b8694a");
  for (let y = r.y + 22; y < r.y + r.h; y += 5) for (let x = r.x + ((y >> 2) % 2) * 4; x < r.x + r.w; x += 8) px(c, x, y, 1, 4, "#9c573c");
  for (let y = r.y + 22; y < r.y + r.h; y += 5) px(c, r.x, y, r.w, 1, "#9c573c");
  roof(c, r, 16, "#5b5f66", "#474a50");
  sign(c, r.x + r.w / 2, r.y + 21, "STARTUP");
  // the roll-up door
  const dx = r.x + 14, dw = r.w - 28, dy = r.y + 36;
  px(c, dx - 1, dy - 1, dw + 2, r.h - 36 + 1, "#2a2622");
  px(c, dx, dy, dw, r.h - 36, "#c7c9cc");
  for (let y = dy + 3; y < r.y + r.h; y += 4) px(c, dx, y, dw, 1, "#a2a5aa");
  // and the tag on it
  px(c, dx + dw - 22, dy + 6, 30, 9, "#2a2622");
  px(c, dx + dw - 21, dy + 7, 28, 7, "#ff7a2f");
  text(c, "SOLD", dx + dw - 15, dy + 8, "#2a2622");
}

function drawTradingView(c: CanvasRenderingContext2D, r: Rect) {
  px(c, r.x, r.y + 20, r.w, r.h - 20, "#262a33");
  roof(c, r, 18, "#151820", "#0d0f14", false);
  // a billboard on the roof with a chart on it
  const bx = r.x + 10, bw = r.w - 20, by = r.y - 14;
  px(c, bx + 8, by + 18, 2, 6, "#3a3f4a"); px(c, bx + bw - 10, by + 18, 2, 6, "#3a3f4a");
  px(c, bx - 1, by - 1, bw + 2, 20, "#0d0f14");
  px(c, bx, by, bw, 18, "#131722");
  let y = by + 10;
  for (let x = bx + 3, i = 0; x < bx + bw - 3; x += 4, i++) {
    const up = hash(i, 3, 91) > 0.42;
    const h = 2 + Math.floor(hash(i, 5, 17) * 5);
    y = Math.max(by + 3, Math.min(by + 14 - h, y + (up ? -2 : 2)));
    px(c, x + 1, y - 1, 1, h + 2, up ? "#26a69a" : "#ef5350");
    px(c, x, y, 3, h, up ? "#26a69a" : "#ef5350");
  }
  px(c, bx + 2, by + 6, bw - 4, 1, "rgba(255,200,90,.7)"); // a level the copilot drew
  sign(c, r.x + r.w / 2, r.y + 24, "TRADINGVIEW", "#f5f0e4", "#131722");
  windows(c, r, r.y + 38, 14, "#7fb6d9", "#0d0f14");
  door(c, r, "#3d4351");
}

function drawPavilion(c: CanvasRenderingContext2D, r: Rect) {
  // a conference tent with a striped canopy and two posters in front
  const top = r.y + 8;
  for (let x = r.x - 2; x < r.x + r.w + 2; x += 8) {
    px(c, x, top, 4, 16, "#2f56e6"); px(c, x + 4, top, 4, 16, "#f5f3ee");
  }
  for (let x = r.x - 2; x < r.x + r.w + 2; x += 8) { px(c, x, top + 16, 4, 3, "#2f56e6"); px(c, x + 4, top + 16, 4, 2, "#f5f3ee"); }
  px(c, r.x - 3, top - 1, r.w + 6, 1, "#2a2622");
  px(c, r.x - 1, r.y - 2, 1, 10, "#2a2622"); px(c, r.x, r.y - 2, 6, 4, "#ff7a2f"); // flag
  px(c, r.x + r.w, r.y - 2, 1, 10, "#2a2622"); px(c, r.x + r.w - 6, r.y - 2, 6, 4, "#ff7a2f");
  px(c, r.x, top + 19, r.w, r.h - 27, "#efe9da");
  px(c, r.x, top + 19, 2, r.h - 27, "#d5ccb6"); px(c, r.x + r.w - 2, top + 19, 2, r.h - 27, "#d5ccb6");
  sign(c, r.x + r.w / 2, top + 23, "ECCV 2026");
  // posters: a latent, an arrow, a bee-yellow decode
  const py = top + 36;
  for (const [ox, col] of [[10, "#c8a7b4"], [r.w - 30, "#f2c94c"]] as const) {
    px(c, r.x + ox - 1, py - 1, 22, 18, "#2a2622");
    px(c, r.x + ox, py, 20, 16, "#fbfaf6");
    px(c, r.x + ox + 3, py + 3, 14, 8, col);
    px(c, r.x + ox + 3, py + 12, 14, 1, "#8a857c");
    px(c, r.x + ox + 9, py + 16, 2, 6, "#5a4a3a");
  }
  text(c, "LUA", r.x + r.w / 2 - 5, py + 6, "#2f56e6");
}

function drawInsait(c: CanvasRenderingContext2D, r: Rect) {
  px(c, r.x, r.y + 14, r.w, r.h - 14, "#f2f3f5");
  roof(c, r, 12, "#3a3f48", "#2c3038", false);
  // a red band, like the AI in the wordmark
  px(c, r.x, r.y + 26, r.w, 3, "#e0393e");
  sign(c, r.x + r.w / 2, r.y + 17, "INSAIT", "#ffffff", "#1d2026");
  // a glass front
  for (let y = r.y + 32; y < r.y + r.h - 18; y += 12) windows(c, r, y, 8, "#9cc6e6", "#4b5260", false);
  windows(c, r, r.y + r.h - 16, 10, "#9cc6e6", "#4b5260");
  door(c, r, "#4b5260");
  // a NOW banner over the corner
  px(c, r.x + r.w - 30, r.y + 2, 28, 9, "#2a2622");
  px(c, r.x + r.w - 29, r.y + 3, 26, 7, "#ff7a2f");
  text(c, "NOW", r.x + r.w - 22, r.y + 4, "#2a2622");
}

function drawReal(c: CanvasRenderingContext2D, r: Rect) {
  // a dark workshop with a screen: the map, chips blue, amber, green
  px(c, r.x, r.y + 18, r.w, r.h - 18, "#2b2d33");
  roof(c, r, 16, "#17181c", "#0f1013", false);
  sign(c, r.x + r.w / 2, r.y + 21, "REAL", "#f5f0e4", "#17181c");
  const sx = r.x + 6, sy = r.y + 32, sw = r.w - 12;
  px(c, sx - 1, sy - 1, sw + 2, 16, "#0f1013");
  px(c, sx, sy, sw, 14, "#1c1e24");
  const chips = ["#4c8dff", "#f2b134", "#3fbf6f", "#4c8dff", "#3fbf6f", "#f2b134"];
  chips.forEach((col, i) => px(c, sx + 3 + (i % 3) * 18, sy + 3 + Math.floor(i / 3) * 6, 14, 3, col));
  door(c, r, "#3f424b");
}

function drawSignpost(c: CanvasRenderingContext2D, tx: number, ty: number, label: string) {
  const cx = tx * TILE + 8, y = ty * TILE;
  px(c, cx - 1, y + 4, 3, 12, "#6d4a2e");
  px(c, cx - 1, y + 14, 6, 2, "rgba(30,40,20,.25)");
  sign(c, cx, y, label, "#f1e3c2", "#3a2c1d");
}

function drawMailbox(c: CanvasRenderingContext2D, tx: number, ty: number) {
  const x = tx * TILE + 3, y = ty * TILE + 1;
  px(c, x + 3, y + 14, 8, 2, "rgba(30,40,20,.25)");
  px(c, x + 4, y + 8, 2, 7, "#6d4a2e");
  px(c, x - 1, y - 1, 12, 10, "#2a2622");
  px(c, x, y, 10, 8, "#e04a3a");
  px(c, x, y, 10, 2, "#f26b5a");
  px(c, x + 2, y + 4, 6, 1, "#2a2622");
  px(c, x + 10, y - 4, 1, 6, "#2a2622"); px(c, x + 11, y - 4, 3, 3, "#f2c94c");
}
