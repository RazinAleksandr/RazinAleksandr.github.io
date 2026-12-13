/**
 * A toy world model you can walk around in.
 *
 * The world itself is a hand-drawn map (map.ts). What makes it feel like a
 * world model is how it is shown: every tile carries a certainty c ∈ [0, 1],
 * and each pixel is drawn as a sample of the forward diffusion process at the
 * matching noise level,
 *
 *     x_t = sqrt(a_bar) · x_0 + sqrt(1 − a_bar) · ε,    ε ~ N(0, I),
 *
 * with a_bar from the same cosine schedule the portrait uses. Certainty rises
 * where the player is looking — a little ahead of where they face, the way a
 * model predicts what comes next — and decays back to a blurry memory once
 * they leave. Tiles never seen stay pure noise; the pond never resolves.
 */
import { buildWorld, PLACES, SPAWN, TILE, W, H, type Place } from "./map";
import { buildSprites, SPRITE_H, SPRITE_W, type Facing } from "./pixels";

export const VW = 288;
export const VH = 176;

export type Stats = {
  frame: number;
  action: string;
  observed: number;   // fraction of the map seen at least once
  visited: string[];  // place ids
  truth: boolean;
};

type Options = {
  canvas: HTMLCanvasElement;
  reduced: boolean;
  onPlace: (place: Place | null) => void;
  onStats: (s: Stats) => void;
  onAction: (place: Place) => void;
};

// how a tile's certainty moves
const R_IN = 3.8;       // tiles: fully observed inside this radius
const R_OUT = 7.4;      // tiles: unobserved beyond this one
const LOOKAHEAD = 1.4;  // tiles the view centre leads the player by
const GROW = 3.4;       // 1/s: how fast an observed tile resolves
const DECAY = 0.07;     // 1/s: how fast a tile you've left fades
const MEMORY = 0.52;    // what a tile you've seen fades down to
const SPEED = 86;       // px/s
const RUN = 1.8;

export function createWorld(opt: Options) {
  const { canvas, reduced } = opt;
  canvas.width = VW; canvas.height = VH;
  const view = canvas.getContext("2d", { alpha: false })!;
  const clean = document.createElement("canvas");
  clean.width = VW; clean.height = VH;
  const cctx = clean.getContext("2d", { willReadFrequently: true, alpha: false })!;
  view.imageSmoothingEnabled = false; cctx.imageSmoothingEnabled = false;

  const world = buildWorld();
  const sprites = buildSprites();
  const out = view.createImageData(VW, VH);
  for (let i = 3; i < out.data.length; i += 4) out.data[i] = 255;

  // ------------------------------------------------------------ noise ----
  const S = 0.008;
  const f = (s: number) => Math.cos(((s + S) / (1 + S)) * Math.PI / 2) ** 2;
  const F0 = f(0);
  // c → (signal, noise) weights, 256 steps
  const LA = new Float32Array(256), LB = new Float32Array(256);
  for (let k = 0; k < 256; k++) {
    const ab = Math.max(0, Math.min(1, f(1 - k / 255) / F0));
    LA[k] = Math.sqrt(ab); LB[k] = Math.sqrt(1 - ab) * 127.5;
  }
  const G = new Float32Array(8192);
  for (let i = 0; i < G.length; i++) {
    const u = (i + 1) / (G.length + 1);
    const v = ((i * 2654435761) % G.length) / G.length;
    G[i] = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  let seed = 0x9e3779b9 >>> 0;
  const rnd = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >>> 17; seed ^= seed << 5; seed >>>= 0; return seed; };
  // with reduced motion the grain is pinned to the world instead of redrawn
  const pinned = (x: number, y: number, ch: number) => {
    let h = Math.imul(x * 73856093 ^ y * 19349663 ^ ch * 83492791, 2654435761);
    h ^= h >>> 15;
    return h >>> 0;
  };

  // -------------------------------------------------------- certainty ----
  const cert = new Float32Array(W * H);
  const seen = new Uint8Array(W * H);
  let seenCount = 0;
  let seeable = 0;
  for (let i = 0; i < W * H; i++) if (world.cap[i] > 0.75) seeable++;  // the pond never counts

  // ----------------------------------------------------------- player ----
  const p = { x: SPAWN.x, y: SPAWN.y, facing: "right" as Facing, step: 0, moving: false };
  const keys = new Set<string>();
  let pad: [number, number] = [0, 0];
  let target: { x: number; y: number } | null = null;
  let stuckFor = 0;
  let truth = false;
  let place: Place | null = null;
  const visited = new Set<string>();
  let frame = 0;
  let lastAction = "·";
  let camX = 0, camY = 0;

  const solid = (x: number, y: number) => {
    const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
    if (tx < 0 || ty < 0 || tx >= W || ty >= H) return true;
    return world.blocked[ty * W + tx] === 1;
  };
  // the feet: 8 × 5 px
  const fits = (x: number, y: number) =>
    !solid(x - 4, y - 4) && !solid(x + 3, y - 4) && !solid(x - 4, y) && !solid(x + 3, y);

  function direction(): [number, number] {
    let dx = 0, dy = 0;
    if (keys.has("ArrowLeft") || keys.has("KeyA")) dx -= 1;
    if (keys.has("ArrowRight") || keys.has("KeyD")) dx += 1;
    if (keys.has("ArrowUp") || keys.has("KeyW")) dy -= 1;
    if (keys.has("ArrowDown") || keys.has("KeyS")) dy += 1;
    dx += pad[0]; dy += pad[1];
    if (dx || dy) { target = null; return [Math.sign(dx), Math.sign(dy)]; }
    if (target) {
      const tx = target.x - p.x, ty = target.y - p.y;
      const d = Math.hypot(tx, ty);
      if (d < 3) { target = null; return [0, 0]; }
      return [tx / d, ty / d];
    }
    return [0, 0];
  }

  function update(dt: number) {
    let [dx, dy] = direction();
    const len = Math.hypot(dx, dy);
    p.moving = len > 0;
    if (p.moving) {
      dx /= len; dy /= len;
      const v = SPEED * (keys.has("ShiftLeft") || keys.has("ShiftRight") ? RUN : 1) * dt;
      const x0 = p.x, y0 = p.y;
      if (fits(p.x + dx * v, p.y)) p.x += dx * v;
      if (fits(p.x, p.y + dy * v)) p.y += dy * v;
      if (Math.abs(dx) > Math.abs(dy)) p.facing = dx > 0 ? "right" : "left";
      else p.facing = dy > 0 ? "down" : "up";
      p.step += dt;
      lastAction = { right: "→", left: "←", up: "↑", down: "↓" }[p.facing];
      // a walk towards a point that a wall is in the way of gives up
      if (target) {
        stuckFor = Math.hypot(p.x - x0, p.y - y0) < v * 0.2 ? stuckFor + dt : 0;
        if (stuckFor > 0.25) { target = null; stuckFor = 0; }
      }
    } else {
      p.step = 0;
      lastAction = "·";
    }

    // where the model is looking: a little ahead of the player
    const look = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1] }[p.facing];
    const lead = p.moving ? LOOKAHEAD : LOOKAHEAD * 0.4;
    // and a little up: the doors face the road, so what is worth reading —
    // the signs — is above you
    const cx = p.x / TILE + look[0] * lead, cy = (p.y - 6) / TILE - 0.9 + look[1] * lead;
    const kGrow = 1 - Math.exp(-dt * GROW);
    for (let ty = 0; ty < H; ty++) for (let tx = 0; tx < W; tx++) {
      const i = ty * W + tx;
      const d = Math.hypot(tx + 0.5 - cx, ty + 0.5 - cy);
      let t = (R_OUT - d) / (R_OUT - R_IN);
      t = t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
      t *= world.cap[i];
      const c = cert[i];
      if (t > c) cert[i] = c + (t - c) * kGrow;
      else {
        const floor = Math.max(t, seen[i] ? MEMORY * world.cap[i] : 0);
        cert[i] = Math.max(floor, c - DECAY * dt);
      }
      if (!seen[i] && cert[i] > 0.75) { seen[i] = 1; seenCount++; }
    }

    // which door are we at?
    const ftx = Math.floor(p.x / TILE), fty = Math.floor((p.y - 2) / TILE);
    const here = PLACES.find((pl) => ftx >= pl.zone.x && ftx < pl.zone.x + pl.zone.w && fty >= pl.zone.y && fty < pl.zone.y + pl.zone.h) ?? null;
    if (here !== place) {
      place = here;
      if (here) visited.add(here.id);
      opt.onPlace(here);
    }
  }

  function render() {
    // camera: centred on the player, allowed a little way past the edge,
    // where there is nothing but noise
    const M = 28;
    camX = Math.round(Math.max(-M, Math.min(W * TILE - VW + M, p.x - VW / 2)));
    // framed a little high: the buildings stand above the road
    camY = Math.round(Math.max(-M, Math.min(H * TILE - VH + M, p.y - 26 - VH / 2)));

    cctx.fillStyle = "#808080";
    cctx.fillRect(0, 0, VW, VH);
    cctx.drawImage(world.canvas, -camX, -camY);

    // the player, drawn into the scene so it comes out of the noise with it
    const frameIdx = p.moving ? [1, 0, 2, 0][Math.floor(p.step / 0.11) % 4] : 0;
    const sx = Math.round(p.x - SPRITE_W / 2 - camX), sy = Math.round(p.y - SPRITE_H + 1 - camY);
    cctx.fillStyle = "rgba(25,30,20,.28)";
    cctx.fillRect(sx + 1, sy + SPRITE_H - 1, SPRITE_W - 2, 2);
    cctx.drawImage(sprites[p.facing][frameIdx], sx, sy);

    const src = cctx.getImageData(0, 0, VW, VH).data;
    const dst = out.data;
    if (truth) {
      dst.set(src);
    } else {
      // bilinear certainty, sampled at tile centres
      for (let y = 0; y < VH; y++) {
        const v = (camY + y) / TILE - 0.5;
        const j0 = Math.floor(v), fv = v - j0;
        for (let x = 0; x < VW; x++) {
          const u = (camX + x) / TILE - 0.5;
          const i0 = Math.floor(u), fu = u - i0;
          const c00 = at(i0, j0), c10 = at(i0 + 1, j0), c01 = at(i0, j0 + 1), c11 = at(i0 + 1, j0 + 1);
          const c = (c00 * (1 - fu) + c10 * fu) * (1 - fv) + (c01 * (1 - fu) + c11 * fu) * fv;
          const k = (c * 255) | 0;
          const a = LA[k], b = LB[k];
          const o = (y * VW + x) * 4;
          if (b < 0.5) { dst[o] = src[o]; dst[o + 1] = src[o + 1]; dst[o + 2] = src[o + 2]; continue; }
          if (reduced) {
            const wx = camX + x, wy = camY + y;
            dst[o] = a * (src[o] - 127.5) + b * G[pinned(wx, wy, 0) & 8191] + 127.5;
            dst[o + 1] = a * (src[o + 1] - 127.5) + b * G[pinned(wx, wy, 1) & 8191] + 127.5;
            dst[o + 2] = a * (src[o + 2] - 127.5) + b * G[pinned(wx, wy, 2) & 8191] + 127.5;
          } else {
            dst[o] = a * (src[o] - 127.5) + b * G[rnd() & 8191] + 127.5;
            dst[o + 1] = a * (src[o + 1] - 127.5) + b * G[rnd() & 8191] + 127.5;
            dst[o + 2] = a * (src[o + 2] - 127.5) + b * G[rnd() & 8191] + 127.5;
          }
        }
      }
    }
    view.putImageData(out, 0, 0);

    // a speech mark over the player at a door: crisp, the model knows itself
    if (place) {
      const bx = sx + SPRITE_W / 2 - 3, by = sy - 10 + (Math.floor(performance.now() / 300) % 2);
      view.fillStyle = "#1d1a17"; view.fillRect(bx - 1, by - 1, 8, 9);
      view.fillStyle = "#ff7a2f"; view.fillRect(bx, by, 6, 7);
      view.fillStyle = "#1d1a17"; view.fillRect(bx + 2, by + 1, 2, 3); view.fillRect(bx + 2, by + 5, 2, 1);
    }
  }

  function at(i: number, j: number) {
    if (i < 0 || j < 0 || i >= W || j >= H) return 0;
    return cert[j * W + i];
  }

  // ------------------------------------------------------------- loop ----
  let raf = 0, last = 0, running = false, statT = 0;
  function tick(now: number) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    frame++;
    statT += dt;
    if (statT > 0.1) {
      statT = 0;
      opt.onStats({ frame, action: lastAction, observed: seenCount / seeable, visited: [...visited], truth });
    }
    raf = requestAnimationFrame(tick);
  }

  // ------------------------------------------------------------ input ----
  const MOVE = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "KeyW", "KeyA", "KeyS", "KeyD", "ShiftLeft", "ShiftRight"]);
  const onKey = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (MOVE.has(e.code)) {
      e.preventDefault();
      if (e.type === "keydown") keys.add(e.code); else keys.delete(e.code);
      return;
    }
    if (e.type !== "keydown") return;
    // a focused link or button keeps its own Enter
    const focused = document.activeElement as HTMLElement | null;
    if ((e.code === "Enter" || e.code === "Space") && focused && focused !== canvas && /^(A|BUTTON)$/.test(focused.tagName)) return;
    if ((e.code === "KeyE" || e.code === "Enter" || e.code === "Space") && place) { e.preventDefault(); opt.onAction(place); }
    if (e.code === "KeyG") { truth = !truth; }
  };
  const blur = () => { keys.clear(); pad = [0, 0]; };

  const toWorld = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return { x: camX + ((e.clientX - r.left) / r.width) * VW, y: camY + ((e.clientY - r.top) / r.height) * VH + 4 };
  };
  let steering = false;
  const down = (e: PointerEvent) => { steering = true; target = toWorld(e); stuckFor = 0; canvas.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => { if (steering) target = toWorld(e); };
  const up = () => { steering = false; };

  // for the dev server's own checks: where the player is, what is solid
  if (import.meta.env.DEV) {
    (window as unknown as { __wm: unknown }).__wm = { p, blocked: world.blocked, W, H, TILE, places: PLACES };
  }

  return {
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      window.addEventListener("keydown", onKey);
      window.addEventListener("keyup", onKey);
      window.addEventListener("blur", blur);
      canvas.addEventListener("pointerdown", down);
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", up);
      canvas.addEventListener("pointercancel", up);
      raf = requestAnimationFrame(tick);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
      blur();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      window.removeEventListener("blur", blur);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    },
    /** the on-screen pad: −1, 0 or 1 on each axis */
    setPad(dx: number, dy: number) { pad = [dx, dy]; },
    toggleTruth() { truth = !truth; return truth; },
    get place() { return place; },
  };
}

export type WorldHandle = ReturnType<typeof createWorld>;
