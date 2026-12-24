'use client';

import { useEffect, useRef, useState } from 'react';

/* The painting: a few point vortices push each other around (the same rule as in a real fluid), and short brush strokes
   are laid along the flow. Colour follows spin: red where it turns one way, blue where it turns the other, quiet where
   it is calm. New strokes cover old ones, so it repaints itself slowly and never flickers. */
type Palette = { calm: string[]; text: string[]; warm: string[]; cool: string[]; base: string };
const SPIN: Palette = { calm: ['#ffffff', '#e8ecf6', '#d3dcf4', '#f6e4df', '#eef0f4'], text: ['#ffffff', '#f7f8fb', '#eff2f8', '#fbf4f2'], warm: ['#ff2e1f', '#ff5a3d', '#ff8f73', '#d3140c', '#ffc2b0'], cool: ['#0a35ff', '#2f5bff', '#6d8dff', '#0320b8', '#b5c5ff'], base: '#f3f5fa' };
const SPIN_NIGHT: Palette = { calm: ['#101a3f', '#16245a', '#1c2f74', '#26408f', '#33205a'], text: ['#090c18', '#0b1022', '#0e142c', '#0a0e1f'], warm: ['#ff2e1f', '#ff5a3d', '#ff8f73', '#d3140c', '#ffd0c2'], cool: ['#1f47ff', '#4a70ff', '#86a1ff', '#1230c4', '#c6d2ff'], base: '#0a0e1f' };
type Vortex = { x: number; y: number; x0: number; y0: number; s: number; r: number };

/** Paints into `cv` and returns the controls. `still` paints everything at once and never moves. */
function paint(cv: HTMLCanvasElement, still: boolean) {
  const g = cv.getContext('2d'); if (!g) return null;
  let W = 0, H = 0, V: Vortex[] = [], seed = 7, running = !still, raf = 0, last = 0, pal = SPIN_NIGHT, todo: [number, number, boolean][] = [];
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = <T,>(a: T[]) => a[(rnd() * a.length) | 0];
  const vortices = () => {
    const m = Math.min(W, H);
    const at = W < 700 ? [[.70, .74, 1, .30], [.18, .90, -1, .24], [.96, .52, -1, .17], [.40, .60, .7, .13]] : [[.72, .40, 1, .30], [.93, .80, -1, .27], [.50, .86, -1, .20], [.96, .12, .8, .17], [.60, .06, -1, .15]];
    V = at.map(([x, y, s, r]) => ({ x: x * W, y: y * H, x0: x * W, y0: y * H, s, r: r * m }));
  };
  const vel = (x: number, y: number) => {
    let u = 26, v = Math.sin(x / 260) * 9 + Math.cos(y / 190) * 5, w = 0;
    for (const p of V) {
      const dx = x - p.x, dy = y - p.y, d2 = dx * dx + dy * dy, r2 = p.r * p.r, e = Math.exp(-d2 / r2);
      const k = p.s * 150 * p.r * (1 - e) / (d2 + r2 * .04); u += -dy * k; v += dx * k; w += p.s * Math.exp(-d2 / (r2 * .72));
    }
    return [u, v, w];
  };
  /* 0..1: how much of the headline's quiet zone a point lies in */
  const quiet = (x: number, y: number) => W < 700
    ? Math.max(0, Math.min(1, (H * .60 - y) / (H * .10)))
    : Math.max(0, Math.min(1, (W * (.69 + .05 * Math.sin(y / 90)) - x) / (W * .17)));
  const stroke = (x: number, y: number, big: boolean) => {
    const w = vel(x, y)[2], q = quiet(x, y), a = Math.abs(w) + (rnd() - .5) * .34; let set = pal.calm;
    if (rnd() < q) set = pal.text; else if (a > .42) set = w > 0 ? pal.warm : pal.cool;
    const c = pick(set), n = big ? 9 : 6, wd = (big ? 15 : 8.5) * (.6 + rnd() * .7) * (W < 700 ? .72 : 1);
    const pts = [[x, y]]; let px = x, py = y;
    for (let i = 0; i < n; i++) { const [u, v] = vel(px, py), l = Math.hypot(u, v) || 1, st = wd * .72; px += u / l * st; py += v / l * st; pts.push([px, py]); }
    const hairs = 4;
    for (let h = 0; h < hairs; h++) {
      const o = (h - (hairs - 1) / 2) * wd / hairs;
      g.strokeStyle = h === 1 && rnd() < .5 ? pick(set) : c; g.globalAlpha = .8 + rnd() * .2; g.lineWidth = wd / hairs * 1.5; g.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const b = pts[Math.min(i + 1, pts.length - 1)], t = pts[Math.max(i - 1, 0)], tx = b[0] - t[0], ty = b[1] - t[1], tl = Math.hypot(tx, ty) || 1;
        const X = pts[i][0] - ty / tl * o, Y = pts[i][1] + tx / tl * o; if (i) g.lineTo(X, Y); else g.moveTo(X, Y);
      }
      g.stroke();
    }
    g.globalAlpha = 1;
  };
  /* The first coat goes on in small batches, so the page stays quick while it is painted. */
  const coat = (count: number) => { for (const [x, y, big] of todo.splice(0, count)) stroke(x, y, big); };
  const full = () => {
    const r = cv.getBoundingClientRect(); W = r.width; H = r.height; if (!W || !H) return;
    const dpr = Math.min(devicePixelRatio || 1, 2); cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.lineCap = 'round'; g.lineJoin = 'round';
    pal = document.documentElement.classList.contains('dark') ? SPIN_NIGHT : SPIN; seed = 7;
    g.fillStyle = pal.base; g.fillRect(0, 0, W, H); vortices(); todo = [];
    const s = W < 700 ? 17 : 23;
    for (const big of [true, false]) {
      const c: [number, number, boolean][] = [];
      for (let y = -s; y < H + s; y += s) for (let x = -s; x < W + s; x += s) c.push([x + (rnd() - .5) * s * 1.4, y + (rnd() - .5) * s * 1.4, big]);
      for (let i = c.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [c[i], c[j]] = [c[j], c[i]]; }
      todo.push(...c);
    }
    if (still) coat(todo.length); else go();
  };
  const tick = (t: number) => {
    raf = 0;
    if (todo.length) { coat(260); go(); return; }
    if (!running) return;
    const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    const mv = V.map(a => {
      let u = 0, v = 0;
      for (const b of V) if (a !== b) { const dx = a.x - b.x, dy = a.y - b.y, k = b.s * b.r * 26 / (dx * dx + dy * dy + b.r * b.r * .3); u += -dy * k; v += dx * k; }
      return [u + (a.x0 - a.x) * .05, v + (a.y0 - a.y) * .05];
    });
    V.forEach((p, i) => { p.x += mv[i][0] * dt; p.y += mv[i][1] * dt; });
    for (let i = 0; i < (W < 700 ? 10 : 22); i++) stroke(rnd() * W, rnd() * H, false);
    go();
  };
  const go = () => { if ((running || todo.length) && !raf) raf = requestAnimationFrame(tick); };
  full();
  let timer = 0;
  const onResize = () => { clearTimeout(timer); timer = window.setTimeout(() => { if (Math.abs(cv.getBoundingClientRect().width - W) > 2) full(); }, 160); };
  addEventListener('resize', onResize);
  let dark = document.documentElement.classList.contains('dark');
  const theme = new MutationObserver(() => { const now = document.documentElement.classList.contains('dark'); if (now !== dark) { dark = now; full(); } });
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  const seen = new IntersectionObserver(e => { if (e[0].isIntersecting) go(); else if (raf) { cancelAnimationFrame(raf); raf = 0; } });
  seen.observe(cv);
  return {
    move(on: boolean) { running = on; go(); },
    stop() { cancelAnimationFrame(raf); clearTimeout(timer); removeEventListener('resize', onResize); theme.disconnect(); seen.disconnect(); },
  };
}

export default function Painting() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef<ReturnType<typeof paint>>(null);
  const [moving, setMoving] = useState<boolean | null>(null);
  useEffect(() => {
    if (!canvas.current) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = controls.current = paint(canvas.current, still);
    if (c) setMoving(!still);
    return () => c?.stop();
  }, []);
  return <>
    <canvas ref={canvas} className="painting" aria-hidden="true"/>
    {moving !== null && <button type="button" className="pause" onClick={() => { const next = !moving; controls.current?.move(next); setMoving(next); }}>{moving ? 'Pause the painting' : 'Let it move'}</button>}
  </>;
}
