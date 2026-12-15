"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "framer-motion";

/**
 * Faithful clone of Bencho's "Image compare" block — a rounded, overflow-clipped
 * frame holding a before/after pair split by a draggable vertical divider. The
 * handle is a white circular grip with left/right chevrons; dragging it sweeps a
 * thin white seam across the frame, revealing more of the "before" to its left
 * and the "after" to its right. Rebuilt from the live demo (frame r=28, dark
 * translucent corner pills, 38px white handle). Since the bench has no real
 * photos, both sides are the SAME structured mountain scene rendered twice — a
 * desaturated, grain-roughed "before" and a vivid "after" — so the reveal reads
 * cleanly with no external images.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --ic-surface     frame backing       (default: brand --surface → --paper → #fff)
 *   --ic-radius      frame corner        (default 24px)
 *   --ic-ink         chevron / text ink  (default: brand --ink → #16171a)
 *   --ic-divider     seam colour         (default #ffffff)
 *   --ic-handle      grip fill           (default rgba(255,255,255,.94))
 *   --ic-label-bg    corner pill fill    (default rgba(23,24,26,.42))
 *   --ic-label-ink   corner pill text    (default #ffffff)
 *   --ic-font        font family         (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const;

/* ── the shared scene, rendered once per side with a different palette ────── */

type Variant = "before" | "after";

const PALETTE: Record<
  Variant,
  { skyTop: string; skyBot: string; sun: string; back: string; front: string; snow: string; haze: string }
> = {
  after: {
    skyTop: "#a9d8ff",
    skyBot: "#ffd3e6",
    sun: "#ffcf6b",
    back: "#6fb0df",
    front: "#e98fa3",
    snow: "#f3f7fb",
    haze: "#c9b6e8",
  },
  before: {
    skyTop: "#cbced3",
    skyBot: "#aeb1b7",
    sun: "#9fa2a8",
    back: "#7e828a",
    front: "#5d6066",
    snow: "#d9dbdf",
    haze: "#9a9da3",
  },
};

function Scene({ variant, width }: { variant: Variant; width: number }) {
  const p = PALETTE[variant];
  const uid = variant; // gradient ids are per-side, so no cross-scene collision
  return (
    <svg
      width={width}
      height="100%"
      viewBox="0 0 100 128"
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block", position: "absolute", inset: 0 }}
      aria-hidden
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.skyTop} />
          <stop offset="1" stopColor={p.skyBot} />
        </linearGradient>
        <radialGradient id={`${uid}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={p.sun} stopOpacity="0.95" />
          <stop offset="1" stopColor={p.sun} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.front} />
          <stop offset="1" stopColor={p.haze} />
        </linearGradient>
        {variant === "before" && (
          <filter id="ic-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.5 0" />
          </filter>
        )}
      </defs>

      {/* sky */}
      <rect x="0" y="0" width="100" height="128" fill={`url(#${uid}-sky)`} />
      {/* sun glow, upper area */}
      <circle cx="70" cy="30" r="26" fill={`url(#${uid}-sun)`} />
      <circle cx="70" cy="30" r="9" fill={p.sun} opacity={variant === "after" ? 0.95 : 0.6} />
      {/* back ridge */}
      <path d="M0 78 L22 46 L40 66 L60 38 L82 64 L100 48 L100 128 L0 128 Z" fill={p.back} />
      {/* front ridge */}
      <path d="M0 128 L18 84 L38 104 L56 74 L74 100 L92 86 L100 96 L100 128 Z" fill={`url(#${uid}-front)`} />
      {/* snow foreground */}
      <path d="M0 128 L0 116 L26 108 L52 120 L78 110 L100 118 L100 128 Z" fill={p.snow} />
      {/* rough grain, before only */}
      {variant === "before" && (
        <rect x="0" y="0" width="100" height="128" filter="url(#ic-grain)" opacity="0.14" />
      )}
    </svg>
  );
}

function CornerPill({ side, children }: { side: "left" | "right"; children: string }) {
  return (
    <span
      style={{
        position: "absolute",
        top: 12,
        [side]: 12,
        padding: "4px 12px",
        fontSize: 12,
        fontWeight: 500,
        lineHeight: 1.4,
        color: "var(--ic-label-ink, #ffffff)",
        background: "var(--ic-label-bg, rgba(23,24,26,.42))",
        borderRadius: 999,
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      {children}
    </span>
  );
}

export default function ImageCompareClone() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const [touched, setTouched] = useState(false);
  const mx = useMotionValue(0); // divider x in px
  const fracRef = useRef(0.5); // keep split stable across resizes

  // measure + keep the divider at its fraction when the frame resizes
  useLayoutEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const measure = () => {
      const next = el.clientWidth;
      setW(next);
      mx.set(fracRef.current * next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mx]);

  // one-time idle nudge: the seam drifts off-centre and settles, hinting "drag me"
  useEffect(() => {
    if (!w || touched) return;
    const controls = animate(mx, [w * 0.5, w * 0.62, w * 0.5], {
      duration: 1.5,
      ease: DECEL,
      delay: 0.5,
    });
    return () => controls.stop();
  }, [w, touched, mx]);

  // the "before" overlay is clipped by a wrapper whose width == seam x
  const clipW = useMotionTemplate`${mx}px`;

  const onDrag = () => {
    if (w) fracRef.current = Math.min(1, Math.max(0, mx.get() / w));
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 360,
        fontFamily: "var(--ic-font, inherit)",
        color: "var(--ic-ink, var(--ink, #16171a))",
      }}
    >
      <div
        ref={frameRef}
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "27 / 34",
          borderRadius: "var(--ic-radius, 24px)",
          overflow: "hidden",
          background: "var(--ic-surface, var(--surface, var(--paper, #ffffff)))",
          boxShadow:
            "0 24px 60px -34px rgba(16,17,20,.42), 0 3px 10px -6px rgba(16,17,20,.16)",
          touchAction: "none",
          cursor: "ew-resize",
          userSelect: "none",
        }}
      >
        {/* base: the vivid "after", full frame */}
        <div style={{ position: "absolute", inset: 0 }}>
          <Scene variant="after" width={w} />
          <CornerPill side="right">After</CornerPill>
        </div>

        {/* overlay: the desaturated "before", clipped to the seam's left */}
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            bottom: 0,
            width: clipW,
            overflow: "hidden",
            willChange: "width",
          }}
        >
          {/* inner scene keeps the FULL frame width so it never squashes */}
          <div style={{ position: "absolute", inset: 0, width: w, height: "100%" }}>
            <Scene variant="before" width={w} />
            <CornerPill side="left">Before</CornerPill>
          </div>
        </motion.div>

        {/* the seam */}
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            x: mx,
            width: 2,
            marginLeft: -1,
            background: "var(--ic-divider, #ffffff)",
            boxShadow: "0 0 0 0.5px rgba(16,17,20,.18), 0 0 10px rgba(16,17,20,.22)",
            pointerEvents: "none",
          }}
        />

        {/* the draggable grip, riding the seam */}
        <motion.button
          aria-label="Drag to compare before and after"
          drag="x"
          dragConstraints={{ left: 0, right: w }}
          dragElastic={0.04}
          dragMomentum={false}
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            x: mx,
            y: "-50%",
            marginLeft: -19,
            width: 38,
            height: 38,
            display: "grid",
            placeItems: "center",
            padding: 0,
            border: 0,
            borderRadius: 999,
            background: "var(--ic-handle, rgba(255,255,255,.94))",
            color: "var(--ic-ink, var(--ink, #16171a))",
            boxShadow:
              "0 2px 10px rgba(16,17,20,.28), 0 0 0 0.5px rgba(16,17,20,.06)",
            cursor: "ew-resize",
            touchAction: "none",
          }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 1.12 }}
          transition={{ type: "spring", stiffness: 520, damping: 24 }}
          onPointerDown={() => setTouched(true)}
          onDrag={onDrag}
          onDragEnd={onDrag}
        >
          {/* a soft pulse that fades once the grip has been touched */}
          {!touched && (
            <motion.span
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 999,
                border: "2px solid var(--ic-handle, rgba(255,255,255,.94))",
              }}
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 1.6, ease: DECEL, repeat: Infinity }}
            />
          )}
          <Chevrons />
        </motion.button>
      </div>
    </div>
  );
}

function Chevrons() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M10 7l-4 5 4 5M14 7l4 5-4 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
