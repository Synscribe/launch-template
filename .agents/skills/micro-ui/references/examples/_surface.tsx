"use client";

import { AnimatePresence, motion } from "framer-motion";

import { BRAND } from "./brand";
import { useSafeReducedMotion } from "./_kit";

/**
 * COMPOSITION PRIMITIVES — copy alongside `_kit.tsx`.
 *
 * `_kit.tsx` can only express one shape: a bordered plate with rows stacked
 * inside it. It has no positioning, no window chrome, no floating card and no
 * photographic ground. Built on it alone, every visual comes out as "a box with
 * rows" whatever the feature does — and the fix always looks like it should be
 * colour, type or chrome, because those are the only knobs the kit exposes.
 *
 * These are the missing shapes. Pick one per feature by asking **where the work
 * actually happens**, not which looks best:
 *
 *   WindowChrome   the work happens in someone else's web page (a portal, a
 *                  third-party tool). Chrome is a factual claim; on your own
 *                  product or a PDF it is a lie.
 *   Card           your own app surface, or any floating pane.
 *   PhotoGround    the page carries photography. `BRAND.ground === null` is the
 *                  DEFAULT for a new client — see brand-adoption.md.
 *   FieldRow       a form field being filled, with its provenance.
 *   Connectors     one thing reaching many. Use it ONLY when the feature is
 *                  genuinely about that; it is not a default.
 *
 * Geometry here is measured, not invented — see
 * `product-mock/references/dissections/`. Re-measure per client.
 */

/** Nested radii: roundest outside, tightest inside. Measured 24-26 / 16 / 10-12. */
export const RADIUS = { frame: 26, card: 18, row: 11, chip: 3 } as const;

/**
 * Two-layer lift, to the formula measured across four reference sites:
 *
 *   long layer     y ≈ 0.55 × blur   spread ≈ -0.58 × blur   alpha .45-.55
 *   contact layer  y ≈ 0.25 × blur   spread ≈ -0.20 × blur   alpha .30-.35
 *
 * The hue is tinted toward the ground the card sits ON, never neutral grey — a
 * grey shadow over a warm ground reads as dirt. `rgb` is the tint; pass the
 * client's own.
 */
export function lift(blur: number, rgb = "0,0,0") {
  const long = `0 ${Math.round(blur * 0.55)}px ${blur}px ${Math.round(blur * -0.58)}px rgba(${rgb},.48)`;
  const contact = `0 ${Math.round(blur * 0.25)}px ${Math.round(blur * 0.3)}px ${Math.round(blur * -0.2)}px rgba(${rgb},.32)`;
  return `${long}, ${contact}`;
}

/* ------------------------------------------------------------------ ground */

/**
 * A full-bleed photographic ground. Reference pages bake the blur into the
 * image file, so no CSS filter is applied: a runtime blur on a large image is
 * expensive and renders differently across browsers.
 *
 * Returns children untouched when the client has no photography.
 */
export function PhotoGround({
  children,
  minHeight,
}: {
  children: React.ReactNode;
  minHeight?: number;
}) {
  const g = BRAND.ground;
  if (!g) {
    return (
      <div style={{ background: BRAND.surface, borderRadius: RADIUS.frame, minHeight }}>
        {children}
      </div>
    );
  }
  return (
    <div
      style={{
        borderRadius: RADIUS.frame,
        isolation: "isolate",
        minHeight,
        overflow: "hidden",
        position: "relative",
      }}
    >
      <img
        alt=""
        src={g.src}
        style={{ height: "100%", inset: 0, objectFit: "cover", position: "absolute", width: "100%" }}
      />
      <div style={{ background: g.scrim, inset: 0, pointerEvents: "none", position: "absolute" }} />
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------- card */

/** A floating surface. Generous padding and a soft lift, never a hairline box. */
export function Card({
  children,
  pad = 16,
  radius = RADIUS.card,
  style,
}: {
  children: React.ReactNode;
  pad?: number;
  radius?: number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background: BRAND.surface,
        borderRadius: radius,
        boxShadow: lift(34),
        padding: pad,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ chrome */

/**
 * Browser chrome. Use ONLY where the work genuinely happens in someone else's
 * web page. Over your own product or a document it misrepresents where the
 * user is.
 *
 * `translucent` lets a photographic ground read THROUGH the pane rather than
 * stopping at its margin — measured at .60 with a 4px frost on reference pages,
 * higher here because a form carries a lot of small text. Always verify the
 * delivered contrast with a pixel measurement: a declared ratio is not the
 * delivered ratio once anything is translucent.
 */
export function WindowChrome({
  children,
  label,
  translucent = false,
}: {
  children: React.ReactNode;
  label?: string;
  translucent?: boolean;
}) {
  return (
    <div
      style={{
        backdropFilter: translucent ? "blur(4px)" : undefined,
        background: translucent ? "rgba(255,255,255,.90)" : BRAND.surface,
        borderRadius: RADIUS.card,
        boxShadow: lift(34),
        overflow: "hidden",
      }}
    >
      <div
        style={{
          alignItems: "center",
          borderBottom: `1px solid ${BRAND.line}`,
          display: "flex",
          gap: 6,
          padding: "9px 12px",
        }}
      >
        {["#dd6b5c", "#e3bf4f", "#89c653"].map((c) => (
          <span
            key={c}
            style={{ background: c, borderRadius: 999, display: "block", height: 9, width: 9 }}
          />
        ))}
        {label ? (
          <span
            style={{
              color: BRAND.muted,
              fontSize: 10.5,
              marginLeft: 8,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

/* --------------------------------------------------------------- field row */

/**
 * A form field being filled: label above value, with provenance.
 *
 * Three states, and they must be visually distinct. A row still WAITING and a
 * row deliberately left EMPTY look identical if both render as blank space —
 * which destroys the point of any visual about provenance, for most of its loop.
 */
export function FieldRow({
  label,
  value,
  source,
  emphasis,
  emphasisLabel = "left empty",
  filled,
  delay = 0,
  duration = BRAND.motion.durations.morph,
}: {
  label: string;
  value?: string;
  /** Where this value came from — rendered as a chip beside it. */
  source?: string;
  /** This field is deliberately empty, and that is the thing worth seeing. */
  emphasis?: boolean;
  emphasisLabel?: string;
  filled: boolean;
  /** Seconds before this row starts, for a staggered cascade. */
  delay?: number;
  duration?: number;
}) {
  const reduce = useSafeReducedMotion();
  const state = emphasis ? "emphasis" : filled ? "value" : "pending";

  // Straight from BRAND.motion, so a visual cannot move differently from the
  // page it sits on. Note this animates the CONTENT SWAP, not just the row:
  // fading a row while its contents hard-cut is the usual cause of "abrupt".
  const M = BRAND.motion;
  const morph = {
    animate: { filter: "blur(0px)", opacity: 1, scale: 1, y: 0 },
    exit: {
      filter: `blur(${M.reveal.blurPx * 0.8}px)`,
      opacity: 0,
      scale: M.reveal.from.scale ? 1 + (1 - M.reveal.from.scale) * 0.4 : 1,
      y: M.reveal.from.y ? -M.reveal.from.y * 0.6 : 0,
    },
    initial: {
      filter: `blur(${M.reveal.blurPx}px)`,
      opacity: M.reveal.from.opacity,
      scale: M.reveal.from.scale ?? 1,
      y: M.reveal.from.y ?? 0,
    },
    transition: { delay, duration, ease: M.ease },
  };

  const layer: React.CSSProperties = {
    alignItems: "center",
    display: "flex",
    gap: 7,
    inset: 0,
    position: "absolute",
    transformOrigin: "left center",
  };

  const Skeleton = () => (
    <span
      style={{
        background: BRAND.line,
        borderRadius: 999,
        display: "block",
        height: 7,
        width: "42%",
      }}
    />
  );
  const Value = () => (
    <>
      <span style={{ color: BRAND.ink, fontSize: BRAND.type.row }}>{value}</span>
      {source ? (
        <span
          style={{
            background: BRAND.accents.human.tint,
            borderRadius: RADIUS.chip,
            color: BRAND.accents.human.fg,
            fontSize: BRAND.type.micro,
            padding: "1px 5px",
          }}
        >
          {source}
        </span>
      ) : null}
    </>
  );
  const Emphasis = () => (
    <span style={{ color: BRAND.accents.blank.fg, fontSize: BRAND.type.row }}>
      {emphasisLabel}
    </span>
  );

  return (
    <motion.div
      animate={{ opacity: state === "pending" ? 0.5 : 1 }}
      style={{
        background: emphasis ? "transparent" : BRAND.inset,
        borderRadius: RADIUS.row,
        boxShadow: emphasis ? `inset 0 0 0 1px ${BRAND.accents.blank.fg}` : undefined,
        padding: "7px 10px",
      }}
      transition={{ delay, duration, ease: M.ease }}
    >
      <div
        style={{
          color: BRAND.muted,
          fontSize: BRAND.type.micro,
          fontWeight: 500,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>

      {/* Locked height: a skeleton, a value, and a value-plus-chip are three
          different heights, and across several rows they compound into a card
          that grows through its loop and relayouts the page. */}
      <div style={{ height: 19, marginTop: 2, position: "relative" }}>
        {reduce ? (
          <div style={layer}>
            {state === "pending" ? <Skeleton /> : state === "emphasis" ? <Emphasis /> : <Value />}
          </div>
        ) : (
          <AnimatePresence initial={false} mode="sync">
            <motion.div key={state} {...morph} style={layer}>
              {state === "pending" ? <Skeleton /> : state === "emphasis" ? <Emphasis /> : <Value />}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
}

/* --------------------------------------------------------------- connector */

export type Anchor = { x: number; y: number };

/**
 * The S-curve used to link cards: a cubic bezier whose control points sit
 * horizontally out from each end, so the line leaves and arrives flat.
 * Measured offset 24-44px; stroke 1.1-1.5px, near-white over photography and a
 * dark tint over paper.
 *
 * Reach for this ONLY when the feature is genuinely "one thing reaching many".
 * Measuring two reference visuals that happened to use connectors and then
 * applying them everywhere is a documented way to get this wrong.
 */
export function Connectors({
  from,
  to,
  width,
  height,
  stroke,
  strokeWidth = 1.2,
  progress,
}: {
  from: Anchor;
  to: Anchor[];
  width: number;
  height: number;
  stroke: string;
  strokeWidth?: number;
  /** 0-1: how much of each line is drawn. */
  progress: number;
}) {
  const bend = 34;
  return (
    <svg
      aria-hidden
      height={height}
      style={{ left: 0, pointerEvents: "none", position: "absolute", top: 0 }}
      width={width}
    >
      {to.map((t, i) => (
        <motion.path
          animate={{ pathLength: progress }}
          d={`M${from.x} ${from.y} C${from.x + bend} ${from.y} ${t.x - bend} ${t.y} ${t.x} ${t.y}`}
          fill="none"
          initial={{ pathLength: 0 }}
          key={i}
          stroke={stroke}
          strokeWidth={strokeWidth}
          transition={{
            delay: i * BRAND.motion.stagger,
            duration: BRAND.motion.durations.layout,
            ease: BRAND.motion.ease,
          }}
        />
      ))}
    </svg>
  );
}
