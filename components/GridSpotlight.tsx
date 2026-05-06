"use client";

import { useEffect, useRef } from "react";

const CELL = 40;
const RADIUS = 5;
const HASH_THRESHOLD = 0.55;
const ALPHA_CAP = 0.18;
const FADE_MS = 300;
const FILL_RATIO = 0.85;
const EPS = 0.003;

const X_WAVE = {
  diagBand: 3.5,
  ringWidth: 1.6,
  speed: 0.022,
  spawnEvery: 900,
  maxRings: 4,
  alphaCap: 0.7,
  dieRadius: 34,
  jitter: 0.3,
};

type CellState = { target: number; current: number };
type Ring = { bornAt: number };

const packKey = (cx: number, cy: number) =>
  ((cx & 0xffff) << 16) | (cy & 0xffff);

const unpackCx = (k: number) => {
  const v = (k >>> 16) & 0xffff;
  return v >= 0x8000 ? v - 0x10000 : v;
};

const unpackCy = (k: number) => {
  const v = k & 0xffff;
  return v >= 0x8000 ? v - 0x10000 : v;
};

const hash01 = (cx: number, cy: number) => {
  const h = ((cx * 73856093) ^ (cy * 19349663)) >>> 0;
  return (h & 0xffff) / 0xffff;
};

export function GridSpotlight() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const cells = new Map<number, CellState>();
    const rings: Ring[] = [];
    let mx = -9999;
    let my = -9999;
    let hasCursor = false;
    let raf = 0;
    let lastT = 0;
    let lastSpawn = 0;
    let dpr = window.devicePixelRatio || 1;

    let heroEl: HTMLElement | null = document.getElementById("top");
    let heroRect: { x0: number; y0: number; x1: number; y1: number } | null =
      null;
    let heroCenterPx: { x: number; y: number } | null = null;
    let heroVisible = false;

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // All hero / cell coordinates below are in BODY (document) space, not
    // viewport space, so they stay aligned with the static body grid as the
    // page scrolls. Convert to screen coords only at draw time.
    const measureHero = () => {
      if (!heroEl || !heroEl.isConnected) {
        heroEl = document.getElementById("top");
      }
      if (!heroEl) {
        heroRect = null;
        heroCenterPx = null;
        heroVisible = false;
        return;
      }
      const r = heroEl.getBoundingClientRect();
      const sx = window.scrollX;
      const sy = window.scrollY;
      // Hero geometric center in body coords — anchored to the section,
      // independent of scroll position.
      heroCenterPx = {
        x: r.left + sx + r.width * 0.5,
        y: r.top + sy + r.height * 0.5,
      };
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Full hero rect in body coords (un-clipped).
      const hx0 = r.left + sx;
      const hy0 = r.top + sy;
      const hx1 = r.right + sx;
      const hy1 = r.bottom + sy;
      // Visible portion: intersect with viewport rect (also in body coords).
      const x0 = Math.max(hx0, sx);
      const y0 = Math.max(hy0, sy);
      const x1 = Math.min(hx1, sx + vw);
      const y1 = Math.min(hy1, sy + vh);
      if (x1 <= x0 || y1 <= y0) {
        heroRect = { x0: hx0, y0: hy0, x1: hx1, y1: hy1 };
        heroVisible = false;
        return;
      }
      // heroRect tracks the FULL hero (body coords) so inHero() can correctly
      // mask out hover cells anywhere inside hero, even off-screen ones.
      heroRect = { x0: hx0, y0: hy0, x1: hx1, y1: hy1 };
      heroVisible = true;
    };

    const inHero = (cx: number, cy: number) => {
      if (!heroRect) return false;
      const px = cx * CELL + CELL * 0.5;
      const py = cy * CELL + CELL * 0.5;
      return (
        px >= heroRect.x0 &&
        px < heroRect.x1 &&
        py >= heroRect.y0 &&
        py < heroRect.y1
      );
    };

    const tick = (t: number) => {
      raf = 0;
      const dt = lastT ? Math.min(Math.max(t - lastT, 1), 50) : 16;
      lastT = t;

      const sx = window.scrollX;
      const sy = window.scrollY;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      measureHero();

      for (const s of cells.values()) s.target = 0;

      if (heroVisible && heroRect && heroCenterPx) {
        if (!lastSpawn || t - lastSpawn >= X_WAVE.spawnEvery) {
          rings.push({ bornAt: t });
          lastSpawn = t;
          if (rings.length > X_WAVE.maxRings) rings.shift();
        }
        for (let i = rings.length - 1; i >= 0; i--) {
          const r = (t - rings[i].bornAt) * X_WAVE.speed;
          if (r > X_WAVE.dieRadius) rings.splice(i, 1);
        }

        const ccx = Math.floor(heroCenterPx.x / CELL);
        const ccy = Math.floor(heroCenterPx.y / CELL);

        // Iterate only the cells that are BOTH inside hero and on-screen.
        const ix0 = Math.max(heroRect.x0, sx);
        const iy0 = Math.max(heroRect.y0, sy);
        const ix1 = Math.min(heroRect.x1, sx + vw);
        const iy1 = Math.min(heroRect.y1, sy + vh);
        const gx0 = Math.floor(ix0 / CELL);
        const gy0 = Math.floor(iy0 / CELL);
        const gx1 = Math.ceil(ix1 / CELL);
        const gy1 = Math.ceil(iy1 / CELL);

        const inv2sigma2 = 1 / (2 * X_WAVE.ringWidth * X_WAVE.ringWidth);

        for (let cy = gy0; cy < gy1; cy++) {
          for (let cx = gx0; cx < gx1; cx++) {
            const dx = cx - ccx;
            const dy = cy - ccy;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // Per-cell weighting along the two diagonals (the X). A cell's
            // off-axis distance is |abs(dx) - abs(dy)|; we soft-clip it to a
            // fixed half-width so the arms keep a constant thickness.
            let onX: number;
            if (dist < 0.5) {
              onX = 1;
            } else {
              const off = Math.abs(Math.abs(dx) - Math.abs(dy));
              onX = Math.max(0, 1 - off / X_WAVE.diagBand);
            }
            if (onX <= 0.01) continue;

            // Strongest contributing wavefront for this cell.
            let gMax = 0;
            for (let i = 0; i < rings.length; i++) {
              const r = (t - rings[i].bornAt) * X_WAVE.speed;
              const d = dist - r;
              const g = Math.exp(-d * d * inv2sigma2);
              if (g > gMax) gMax = g;
            }
            if (gMax <= 0.01) continue;

            const h = hash01(cx, cy);
            const jitter = 1 - X_WAVE.jitter + h * X_WAVE.jitter;
            const target = X_WAVE.alphaCap * onX * gMax * jitter;
            if (target < EPS) continue;

            const k = packKey(cx, cy);
            let s = cells.get(k);
            if (!s) {
              s = { target: 0, current: 0 };
              cells.set(k, s);
            }
            if (target > s.target) s.target = target;
          }
        }
      } else {
        // Hero fully off-screen → drop wave history so it restarts cleanly.
        if (rings.length) rings.length = 0;
        lastSpawn = 0;
      }

      if (hasCursor) {
        // mx/my are viewport coords; convert to body coords so hover cells
        // line up with the static body grid (which scrolls with content).
        const ccx = Math.floor((mx + sx) / CELL);
        const ccy = Math.floor((my + sy) / CELL);
        const r2max = RADIUS * RADIUS;
        for (let dy = -RADIUS; dy <= RADIUS; dy++) {
          for (let dx = -RADIUS; dx <= RADIUS; dx++) {
            const d2 = dx * dx + dy * dy;
            if (d2 > r2max) continue;
            const cx = ccx + dx;
            const cy = ccy + dy;
            // X-wave owns hero region; skip to avoid double-bright cells.
            if (inHero(cx, cy)) continue;
            const h = hash01(cx, cy);
            if (h < HASH_THRESHOLD && d2 !== 0) continue;
            const fall = 1 - d2 / (r2max + 1);
            const jitter = 0.7 + h * 0.3;
            const target = ALPHA_CAP * (d2 === 0 ? 1 : fall * jitter);
            const k = packKey(cx, cy);
            let s = cells.get(k);
            if (!s) {
              s = { target: 0, current: 0 };
              cells.set(k, s);
            }
            if (target > s.target) s.target = target;
          }
        }
      }

      const lerpK = 1 - Math.pow(0.05, dt / FADE_MS);
      let needsMore = false;
      for (const [k, s] of cells) {
        s.current += (s.target - s.current) * lerpK;
        if (s.target === 0 && s.current < EPS) {
          cells.delete(k);
          continue;
        }
        if (Math.abs(s.target - s.current) > EPS) needsMore = true;
      }

      ctx.clearRect(0, 0, vw, vh);
      ctx.lineWidth = 1;
      for (const [k, s] of cells) {
        if (s.current < EPS) continue;
        const cx = unpackCx(k);
        const cy = unpackCy(k);
        // Body cell origin (cx*CELL, cy*CELL) → screen by subtracting scroll.
        const px = cx * CELL - sx;
        const py = cy * CELL - sy;
        // Cull cells that are fully outside the viewport (cheap; cells map
        // can carry off-screen residuals while the user scrolls quickly).
        if (px + CELL < 0 || py + CELL < 0 || px > vw || py > vh) continue;
        const a = s.current;
        ctx.fillStyle = `rgba(8, 240, 165, ${a * FILL_RATIO})`;
        ctx.fillRect(px + 1, py + 1, CELL - 2, CELL - 2);
        ctx.strokeStyle = `rgba(8, 240, 165, ${a})`;
        // +0.5 offset so the 1px stroke lands on a pixel center.
        ctx.strokeRect(px + 1.5, py + 1.5, CELL - 3, CELL - 3);
      }

      // Continuous frames while hero is on-screen; otherwise only as long as
      // hover residuals are still settling.
      if (heroVisible || needsMore) raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf) {
        lastT = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      hasCursor = true;
      kick();
    };

    const onLeave = () => {
      hasCursor = false;
      kick();
    };

    const onResize = () => {
      resize();
      kick();
    };

    const onScroll = () => {
      kick();
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        cells.clear();
        rings.length = 0;
        lastSpawn = 0;
        hasCursor = false;
      } else {
        kick();
      }
    };

    resize();
    measureHero();
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    // tick() will self-suspend if hero is offscreen and there's no hover residual.
    kick();

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="fixed inset-0 z-0 pointer-events-none mix-blend-multiply"
    />
  );
}
