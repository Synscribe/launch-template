"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

/**
 * Faithful clone of Bencho's "Stacked bars" — a white rounded "Traffic" card:
 * a Day/Week pill toggle, a big headline total, and a row of thin stacked bars
 * where each bar is five rounded capsule segments separated by small gaps
 * (a dotted-column look). Rebuilt from the live demo. Unlike the micro-ui loops
 * these are real, operable components: the toggle swaps datasets and hovering a
 * bar highlights it (dimming the rest) and reveals its breakdown.
 *
 * Measured from the live block: 300px card, 20 bars, 8px-wide segments,
 * 2.5px radius, ~3px inter-segment gap, five-colour ramp top→bottom
 * (yellow / orange / pink / blue / red).
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --sb-surface   card fill          (default: brand --paper, else #fff)
 *   --sb-radius    card radius        (default 20px)
 *   --sb-ink       headline / title   (default: brand --ink, else #16171a)
 *   --sb-muted     labels / axis      (default #9aa0a8)
 *   --sb-track     toggle track fill  (default #efeff1)
 *   --sb-thumb     active toggle fill (default #ffffff)
 *   --sb-bar-w     segment width      (default 8px)
 *   --sb-seg-radius segment radius    (default 2.5px)
 *   --sb-seg-gap   gap between segs   (default 3px)
 *   --sb-c1 … --sb-c5  segment ramp   (top→bottom; defaults match the demo)
 *   --sb-font      font family        (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const;

const RAMP = [
  { token: "--sb-c1", color: "#FFBE1A", label: "Direct" },
  { token: "--sb-c2", color: "#FF7A1A", label: "Paid" },
  { token: "--sb-c3", color: "#D77BF2", label: "Social" },
  { token: "--sb-c4", color: "#3D7BFF", label: "Organic" },
  { token: "--sb-c5", color: "#E5484D", label: "Referral" },
] as const;

const N_BARS = 20;

// deterministic PRNG so the dataset is stable across renders
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// per-category magnitude ranges [min, span] — Organic (blue) dominates, like the demo
const RANGES = [
  [320, 620],
  [420, 760],
  [520, 900],
  [1250, 1450],
  [300, 560],
];

function makeData(seed: number, scale: number) {
  const rnd = mulberry32(seed);
  const bars: number[][] = [];
  for (let b = 0; b < N_BARS; b++) {
    // a gentle mid-chart swell so the silhouette isn't flat
    const swell = 0.82 + 0.3 * Math.sin((b / (N_BARS - 1)) * Math.PI);
    const segs = RANGES.map(([min, span]) =>
      Math.round((min + rnd() * span) * swell * scale),
    );
    bars.push(segs);
  }
  return bars;
}

const DATA = {
  week: { bars: makeData(20260525, 1), left: "May 25", right: "Oct 5" },
  day: { bars: makeData(99, 0.16), left: "12 AM", right: "11 PM" },
};

const CHART_H = 112;
const SEG_GAP = 3;

function fmt(n: number) {
  return n.toLocaleString("en-US");
}

export default function StackedBarsClone() {
  const [mode, setMode] = useState<"day" | "week">("week");
  const [hover, setHover] = useState<number | null>(null);

  const ds = DATA[mode];
  const totals = useMemo(() => ds.bars.map((s) => s.reduce((a, c) => a + c, 0)), [ds]);
  const grandTotal = useMemo(() => totals.reduce((a, c) => a + c, 0), [totals]);
  const maxTotal = useMemo(() => Math.max(...totals), [totals]);

  // px available for the capsules once the 4 inter-segment gaps are removed
  const segSpace = CHART_H - 4 * SEG_GAP;
  const pxFor = (v: number) => Math.max(3, (v / maxTotal) * segSpace);

  const headline = hover === null ? grandTotal : totals[hover];

  return (
    <div
      style={{
        width: 300,
        boxSizing: "border-box",
        borderRadius: "var(--sb-radius, 20px)",
        background: "var(--sb-surface, var(--paper, #ffffff))",
        padding: 20,
        boxShadow:
          "0 24px 50px -30px rgba(16,17,20,.22), 0 2px 8px -5px rgba(16,17,20,.08)",
        fontFamily: "var(--sb-font, inherit)",
        color: "var(--sb-ink, var(--ink, #16171a))",
        userSelect: "none",
      }}
    >
      {/* Header: title + Day/Week pill */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" }}>Traffic</span>
        <div
          style={{
            display: "flex",
            padding: 3,
            borderRadius: 999,
            background: "var(--sb-track, #efeff1)",
            position: "relative",
          }}
        >
          {(["day", "week"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                position: "relative",
                border: 0,
                background: "transparent",
                cursor: "pointer",
                padding: "5px 13px",
                fontSize: 13,
                fontWeight: 500,
                fontFamily: "inherit",
                color: mode === m ? "var(--sb-ink, #16171a)" : "var(--sb-muted, #9aa0a8)",
                zIndex: 1,
                transition: "color .2s",
              }}
            >
              {mode === m && (
                <motion.span
                  layoutId="sb-thumb"
                  transition={{ type: "spring", stiffness: 520, damping: 40 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 999,
                    background: "var(--sb-thumb, #ffffff)",
                    boxShadow: "0 1px 3px rgba(16,17,20,.16)",
                    zIndex: -1,
                  }}
                />
              )}
              {m === "day" ? "Day" : "Week"}
            </button>
          ))}
        </div>
      </div>

      {/* Headline total */}
      <div style={{ marginTop: 16, display: "flex", alignItems: "baseline", gap: 7 }}>
        <motion.span
          key={headline}
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: DECEL }}
          style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}
        >
          {fmt(headline)}
        </motion.span>
        <span style={{ fontSize: 13, color: "var(--sb-muted, #9aa0a8)" }}>
          {hover === null ? "visits" : "on this bar"}
        </span>
      </div>

      {/* Chart */}
      <div style={{ position: "relative", marginTop: 22 }}>
        {/* tooltip */}
        {hover !== null && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.16, ease: DECEL }}
            style={{
              position: "absolute",
              bottom: CHART_H + 10,
              left: `${((hover + 0.5) / N_BARS) * 100}%`,
              transform: "translateX(-50%)",
              width: 136,
              marginLeft: clampMargin(hover),
              padding: "9px 10px",
              borderRadius: 11,
              background: "var(--sb-ink, #16171a)",
              color: "#fff",
              boxShadow: "0 12px 28px -12px rgba(16,17,20,.5)",
              zIndex: 3,
              pointerEvents: "none",
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em" }}>
              {fmt(totals[hover])}
            </div>
            <div style={{ display: "grid", gap: 3, marginTop: 6 }}>
              {RAMP.map((r, si) => (
                <div key={r.token} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 2,
                      flex: "none",
                      background: `var(${r.token}, ${r.color})`,
                    }}
                  />
                  <span style={{ fontSize: 11, opacity: 0.72, flex: 1 }}>{r.label}</span>
                  <span style={{ fontSize: 11, fontVariantNumeric: "tabular-nums" }}>
                    {fmt(ds.bars[hover][si])}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* bars — keyed by mode so switching re-runs the grow-in */}
        <div
          key={mode}
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            height: CHART_H,
          }}
        >
          {ds.bars.map((segs, i) => {
            const dim = hover !== null && hover !== i;
            return (
              <motion.div
                key={i}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                animate={{ opacity: dim ? 0.26 : 1 }}
                transition={{ duration: 0.2, ease: DECEL }}
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  gap: SEG_GAP,
                  width: "var(--sb-bar-w, 8px)",
                  height: "100%",
                  cursor: "pointer",
                }}
              >
                {/* widen the hover hit-area beyond the thin bar */}
                <span style={{ position: "absolute", inset: "0 -3px", zIndex: 2 }} />
                {segs.map((v, si) => (
                  <motion.span
                    key={si}
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    transition={{
                      delay: i * 0.022 + si * 0.012,
                      duration: 0.5,
                      ease: DECEL,
                    }}
                    style={{
                      height: pxFor(v),
                      width: "100%",
                      flex: "none",
                      borderRadius: "var(--sb-seg-radius, 2.5px)",
                      transformOrigin: "bottom",
                      background: `var(${RAMP[si].token}, ${RAMP[si].color})`,
                    }}
                  />
                ))}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Axis */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 12,
          fontSize: 12,
          color: "var(--sb-muted, #9aa0a8)",
        }}
      >
        <span>{ds.left}</span>
        <span>{ds.right}</span>
      </div>
    </div>
  );
}

// keep the tooltip from spilling past the card edges at the first/last bars
function clampMargin(i: number) {
  if (i <= 2) return 40;
  if (i >= N_BARS - 3) return -40;
  return 0;
}
