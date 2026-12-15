"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";

/**
 * Faithful clone of Bencho's "Magnifying dock" — a white rounded pill holding a
 * row of monochrome Lucide glyphs that magnify by cursor proximity, macOS-style:
 * the icon nearest the pointer grows largest, its neighbours fall off over ~2–3
 * tiles, and the row stays bottom-aligned so tiles rise upward. One icon is
 * "active" (inked, with a dot beneath); click any tile to move the active mark.
 * Rebuilt from the live demo (tiles 44px, glyphs 20px, gap 12, radius 28,
 * padding 12/16, flex-end), with spring magnification over a fixed track.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --md-surface  dock fill          (default: brand --paper, else #fff)
 *   --md-radius   dock radius        (default 28px)
 *   --md-ink      active glyph       (default: brand --ink, else #16171a)
 *   --md-muted    idle glyph         (default #86868b)
 *   --md-dot      active dot colour  (default: brand --ink)
 *   --md-font     font family        (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const;

// Magnification math (kept numeric — the spring can't read a CSS var per frame).
const BASE = 44; // idle tile size (px)
const MAX = 80; // peak tile size directly under the cursor (px)
const RANGE = 150; // cursor-distance over which the bump falls off to base (px)
const GLYPH = 20 / BASE; // glyph is this fraction of its tile at every size
const SPRING = { stiffness: 300, damping: 30, mass: 0.1 } as const;

type Glyph = (p: { size: MotionValue<number> }) => JSX.Element;

/** Lucide-style outline glyph: scales with its tile, stroke in viewBox units. */
function Icon({ size, d }: { size: MotionValue<number>; d: React.ReactNode }) {
  const px = useTransform(size, (s) => s * GLYPH);
  return (
    <motion.svg
      style={{ width: px, height: px, display: "block" }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {d}
    </motion.svg>
  );
}

const GLYPHS: { name: string; d: React.ReactNode }[] = [
  { name: "Home", d: (<><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></>) },
  { name: "Search", d: (<><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>) },
  { name: "Files", d: (<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />) },
  { name: "Saved", d: (<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />) },
  { name: "Profile", d: (<><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>) },
];

function Tile({
  mouseX,
  glyph,
  active,
  onSelect,
}: {
  mouseX: MotionValue<number>;
  glyph: { name: string; d: React.ReactNode };
  active: boolean;
  onSelect: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  // Signed distance from the cursor to this tile's centre, read live each frame.
  const distance = useTransform(mouseX, (x) => {
    const b = ref.current?.getBoundingClientRect();
    const centre = b ? b.x + b.width / 2 : 0;
    return x - centre;
  });
  const target = useTransform(distance, [-RANGE, 0, RANGE], [BASE, MAX, BASE]);
  const size = useSpring(target, SPRING);

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onSelect}
      aria-label={glyph.name}
      aria-pressed={active}
      style={{
        width: size,
        height: size,
        flex: "none",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "transparent",
        border: 0,
        padding: 0,
        cursor: "pointer",
        color: active ? "var(--md-ink, var(--ink, #16171a))" : "var(--md-muted, #86868b)",
        transition: `color .2s cubic-bezier(${DECEL.join(",")})`,
      }}
    >
      <Icon size={size} d={glyph.d} />
      <motion.span
        aria-hidden
        initial={false}
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.4 }}
        transition={{ duration: 0.22, ease: DECEL }}
        style={{
          position: "absolute",
          bottom: 4,
          width: 4,
          height: 4,
          borderRadius: "50%",
          background: "var(--md-dot, var(--md-ink, var(--ink, #16171a)))",
        }}
      />
    </motion.button>
  );
}

export default function MagnifyingDockClone() {
  const [active, setActive] = useState(0);
  // Infinity parks every tile at BASE until the pointer enters the dock.
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onPointerMove={(e) => mouseX.set(e.clientX)}
      onPointerLeave={() => mouseX.set(Infinity)}
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 12,
        padding: "12px 16px",
        borderRadius: "var(--md-radius, 28px)",
        background: "var(--md-surface, var(--paper, #ffffff))",
        boxShadow:
          "0 20px 44px -28px rgba(16,17,20,.22), 0 2px 8px -5px rgba(16,17,20,.10)",
        fontFamily: "var(--md-font, inherit)",
        width: "fit-content",
      }}
    >
      {GLYPHS.map((g, i) => (
        <Tile
          key={g.name}
          mouseX={mouseX}
          glyph={g}
          active={i === active}
          onSelect={() => setActive(i)}
        />
      ))}
    </motion.div>
  );
}
