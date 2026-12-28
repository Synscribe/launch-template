"use client";

import { useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Faithful clone of Bencho's "Signature pad" (slug `signature`) — a white
 * rounded card you actually sign in: pointer-down + drag lays down a smooth,
 * speed-varied ink stroke onto an SVG overlay. A faint baseline rule sits near
 * the foot with a centred "Sign here" hint that disappears the instant the
 * first mark lands; a Clear chip fades in at the top-right to reset, and a
 * subtle "signed" check settles in once the pad holds ink. Rebuilt from the
 * live demo (pad 300×180, r20; baseline 244×1 ink@16%; hint 12px ink@38%;
 * Clear chip 12px/500 on ink@7%). Unlike the micro-ui loops this is a real,
 * operable control — because that's what a website uses.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --sg-surface  pad fill         (default: brand --paper, else #fff)
 *   --sg-radius   pad radius       (default 20px)
 *   --sg-ink      stroke + text    (default: brand --ink, else #16171a)
 *   --sg-font     font family      (default: inherits page)
 */

const W = 300;
const H = 180;
const BASELINE_Y = 128; // 0.71 of height, matching the live rule
const INSET = 28; // baseline horizontal inset each side (244px rule on 300 pad)
const DECEL = [0.33, 0.55, 0.2, 1] as const;

type Pt = { x: number; y: number };

const f = (n: number) => n.toFixed(2);

/** Smooth a polyline into quadratic Béziers through its midpoints. */
function smoothTo(arr: Pt[]): string {
  let d = "";
  for (let i = 1; i < arr.length; i++) {
    const mx = (arr[i - 1].x + arr[i].x) / 2;
    const my = (arr[i - 1].y + arr[i].y) / 2;
    d += ` Q ${f(arr[i - 1].x)},${f(arr[i - 1].y)} ${f(mx)},${f(my)}`;
  }
  const last = arr[arr.length - 1];
  d += ` L ${f(last.x)},${f(last.y)}`;
  return d;
}

/**
 * Build a filled, variable-width outline for one stroke — a lightweight
 * perfect-freehand: radius thins with pen speed and tapers at both ends, so the
 * mark reads like real ink rather than a constant-weight line.
 */
function strokeOutline(pts: Pt[], baseR: number): string {
  if (pts.length === 0) return "";
  if (pts.length === 1) {
    const p = pts[0];
    const r = baseR * 0.85;
    // a round dot
    return `M ${f(p.x - r)},${f(p.y)} a ${f(r)},${f(r)} 0 1,0 ${f(2 * r)},0 a ${f(r)},${f(r)} 0 1,0 ${f(-2 * r)},0 Z`;
  }

  const n = pts.length;
  const radii = pts.map((_, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    const span = Math.min(n - 1, i + 1) - Math.max(0, i - 1) || 1;
    const speed = Math.hypot(b.x - a.x, b.y - a.y) / span;
    const t = Math.min(1, speed / 9); // faster → thinner
    return baseR * (1 - 0.5 * t);
  });
  radii[0] *= 0.4; // taper the tip
  radii[n - 1] *= 0.5;

  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(n - 1, i + 1)];
    let nx = next.y - prev.y;
    let ny = -(next.x - prev.x);
    const len = Math.hypot(nx, ny) || 1;
    nx /= len;
    ny /= len;
    const r = radii[i];
    left.push({ x: pts[i].x + nx * r, y: pts[i].y + ny * r });
    right.push({ x: pts[i].x - nx * r, y: pts[i].y - ny * r });
  }
  const rightRev = right.slice().reverse();

  return (
    `M ${f(left[0].x)},${f(left[0].y)}` +
    smoothTo(left) +
    ` L ${f(rightRev[0].x)},${f(rightRev[0].y)}` +
    smoothTo(rightRev) +
    " Z"
  );
}

export default function SignatureClone() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const drawing = useRef(false);
  const [strokes, setStrokes] = useState<Pt[][]>([]);
  const [current, setCurrent] = useState<Pt[]>([]);

  const hasInk = strokes.length > 0 || current.length > 0;

  const toLocal = useCallback((e: React.PointerEvent): Pt => {
    const rect = svgRef.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * W,
      y: ((e.clientY - rect.top) / rect.height) * H,
    };
  }, []);

  const onDown = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      (e.target as Element).setPointerCapture?.(e.pointerId);
      drawing.current = true;
      setCurrent([toLocal(e)]);
    },
    [toLocal],
  );

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      if (!drawing.current) return;
      const p = toLocal(e);
      setCurrent((c) => {
        const last = c[c.length - 1];
        // drop sub-pixel jitter so the smoothing stays stable
        if (last && Math.hypot(p.x - last.x, p.y - last.y) < 1.1) return c;
        return [...c, p];
      });
    },
    [toLocal],
  );

  const onUp = useCallback(() => {
    if (!drawing.current) return;
    drawing.current = false;
    setCurrent((c) => {
      if (c.length) setStrokes((s) => [...s, c]);
      return [];
    });
  }, []);

  const clear = useCallback(() => {
    drawing.current = false;
    setStrokes([]);
    setCurrent([]);
  }, []);

  const ink = "var(--sg-ink, var(--ink, #16171a))";

  return (
    <div
      style={{
        width: W,
        height: H,
        position: "relative",
        borderRadius: "var(--sg-radius, 20px)",
        background: "var(--sg-surface, var(--paper, #ffffff))",
        boxShadow:
          "0 20px 44px -28px rgba(16,17,20,.18), 0 2px 8px -5px rgba(16,17,20,.08)",
        fontFamily: "var(--sg-font, inherit)",
        overflow: "hidden",
        userSelect: "none",
        WebkitUserSelect: "none",
      }}
    >
      {/* ── baseline rule ── */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          left: INSET,
          right: INSET,
          top: BASELINE_Y,
          height: 1,
          background: ink,
          opacity: 0.16,
        }}
      />

      {/* ── "Sign here" hint — hides the moment ink lands ── */}
      <AnimatePresence>
        {!hasInk && (
          <motion.span
            key="hint"
            initial={false}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            animate={{ opacity: 0.38 }}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: BASELINE_Y + 12,
              textAlign: "center",
              fontSize: 12,
              letterSpacing: 0.1,
              color: ink,
              pointerEvents: "none",
            }}
          >
            Sign here
          </motion.span>
        )}
      </AnimatePresence>

      {/* ── settled "signed" affordance ── */}
      <AnimatePresence>
        {hasInk && (
          <motion.span
            key="signed"
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 0.4, y: 0 }}
            exit={{ opacity: 0, y: 3 }}
            transition={{ duration: 0.28, ease: DECEL }}
            style={{
              position: "absolute",
              left: INSET,
              top: BASELINE_Y + 10,
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              fontSize: 11,
              fontWeight: 500,
              color: ink,
              pointerEvents: "none",
            }}
          >
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path
                d="M3 7.3l2.8 2.8L11 4.2"
                stroke={ink}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            signed
          </motion.span>
        )}
      </AnimatePresence>

      {/* ── Clear chip — fades in once there's something to clear ── */}
      <AnimatePresence>
        {hasInk && (
          <motion.button
            key="clear"
            type="button"
            onClick={clear}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2, ease: DECEL }}
            style={{
              position: "absolute",
              top: 11,
              right: 13,
              height: 25,
              padding: "0 11px",
              borderRadius: 8,
              border: 0,
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 500,
              fontFamily: "inherit",
              color: ink,
              background: "color-mix(in srgb, var(--sg-ink, var(--ink, #16171a)) 7%, transparent)",
            }}
          >
            Clear
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── ink surface ── */}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onPointerCancel={onUp}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          touchAction: "none",
          cursor: "crosshair",
        }}
      >
        {strokes.map((s, i) => (
          <path key={i} d={strokeOutline(s, 2.6)} fill={ink} />
        ))}
        {current.length > 0 && (
          <path d={strokeOutline(current, 2.6)} fill={ink} />
        )}
      </svg>
    </div>
  );
}
