"use client";

import { forwardRef, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Faithful clone of Bencho's "Emoji reactions" — a white message bubble over a
 * row of reaction chips (emoji + rolling count) and a round "+" add button.
 * Its signature move: pressing + MORPHS the message bubble in place into a
 * six-emoji picker (the text blurs out, the glyphs blur in, the pill reshapes);
 * the picker magnifies macOS-dock-style under the cursor; picking an emoji
 * morphs the bubble back and drops the reaction into the row — the matching
 * chip pops, a ghost glyph floats off it, the count rolls up a digit, and once
 * you've reacted the chip inks to the accent with a 1px inset ring.
 * Rebuilt from the live demo (chips 36px tall, radius 999, emoji 20px, count 14/500,
 * bubble 48px tall; picker set 👍 🎉 👀 ✅ 🚀 🔥).
 *
 * Chrome is monochrome and token-driven; the emoji keep their own colour.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --er-surface  bubble / chip / add fill   (default: brand --paper, else #fff)
 *   --er-ink      message + idle count text  (default: brand --ink, else #17181a)
 *   --er-muted    idle add-button glyph       (default #9aa0a8)
 *   --er-accent   reacted count + ring        (default #2231dd)
 *   --er-radius   bubble corner radius        (default 22px)
 *   --er-font     font family                 (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const;
const OVERSHOOT = [0.28, 1.4, 0.36, 1] as const;

const SURFACE = "var(--er-surface, var(--paper, #ffffff))";
const INK = "var(--er-ink, var(--ink, #17181a))";
const MUTED = "var(--er-muted, #9aa0a8)";
const ACCENT = "var(--er-accent, #2231dd)";
const SHADOW =
  "0 1px 2px rgba(16,17,20,.05), 0 10px 24px -12px rgba(16,17,20,.20)";

// Dock magnification math (numeric — a spring can't read a CSS var per frame).
const BASE = 20; // idle glyph size (px)
const PEAK = 30; // glyph directly under the cursor (px)
const RANGE = 90; // cursor-distance over which the bump falls back to base (px)
const SPRING = { stiffness: 300, damping: 24, mass: 0.1 } as const;

type Pick = { key: string; emoji: string; label: string };
const PALETTE: Pick[] = [
  { key: "nod", emoji: "👍", label: "Nice" },
  { key: "confetti", emoji: "🎉", label: "Celebrate" },
  { key: "glance", emoji: "👀", label: "Looking" },
  { key: "tick", emoji: "✅", label: "Done" },
  { key: "launch", emoji: "🚀", label: "Ship it" },
  { key: "flicker", emoji: "🔥", label: "Fire" },
];

type Reaction = { emoji: string; count: number; reacted: boolean; pulse: number };
const SEED: Reaction[] = [
  { emoji: "🚀", count: 3, reacted: false, pulse: 0 },
  { emoji: "🔥", count: 2, reacted: false, pulse: 0 },
];

/* ── Rolling odometer count ──────────────────────────────────────────────── */

function Digit({ d, color }: { d: number; color: string }) {
  return (
    <span
      style={{
        display: "inline-block",
        height: "1.4em",
        width: ".62em",
        overflow: "hidden",
      }}
    >
      <motion.span
        style={{ display: "block" }}
        animate={{ y: `${-d * 1.4}em` }}
        transition={{ duration: 0.5, ease: OVERSHOOT }}
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span
            key={n}
            style={{
              display: "block",
              height: "1.4em",
              lineHeight: "1.4em",
              textAlign: "center",
              color,
            }}
          >
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function RollingCount({ value, color }: { value: number; color: string }) {
  const digits = String(value).split("").map(Number);
  return (
    <span
      aria-hidden
      style={{
        display: "inline-flex",
        fontSize: 14,
        fontWeight: 500,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {digits.map((d, i) => (
        <Digit key={digits.length - i} d={d} color={color} />
      ))}
    </span>
  );
}

/* ── Reaction chip ────────────────────────────────────────────────────────── */

const Chip = forwardRef<HTMLButtonElement, { r: Reaction; onToggle: () => void }>(function Chip(
  { r, onToggle },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      type="button"
      layout
      onClick={onToggle}
      aria-pressed={r.reacted}
      aria-label={`${r.emoji} ${r.count}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={{ duration: 0.3, ease: OVERSHOOT }}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        height: 36,
        padding: "0 16px 0 12px",
        border: 0,
        borderRadius: 999,
        background: SURFACE,
        cursor: "pointer",
        fontFamily: "inherit",
        boxShadow: r.reacted
          ? `${SHADOW}, inset 0 0 0 1px color-mix(in srgb, ${ACCENT} 35%, transparent)`
          : SHADOW,
      }}
    >
      {/* emoji — pops on each react, keyed by pulse so it re-fires */}
      <span style={{ position: "relative", display: "inline-flex", fontSize: 20, lineHeight: 1 }}>
        <motion.span
          key={r.pulse}
          initial={r.pulse ? { scale: 1 } : false}
          animate={r.pulse ? { scale: [1, 1.42, 1], rotate: [0, -9, 0] } : {}}
          transition={{ duration: 0.5, ease: OVERSHOOT }}
          style={{ display: "inline-block" }}
        >
          {r.emoji}
        </motion.span>
        {/* ghost glyph that floats off on a fresh reaction */}
        <AnimatePresence>
          {r.reacted && (
            <motion.span
              key={`burst-${r.pulse}`}
              aria-hidden
              initial={{ opacity: 0.9, y: 0, scale: 1 }}
              animate={{ opacity: 0, y: -34, scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: DECEL }}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                pointerEvents: "none",
              }}
            >
              {r.emoji}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <RollingCount value={r.count} color={r.reacted ? ACCENT : INK} />
    </motion.button>
  );
});

/* ── Picker glyph (dock magnify) ──────────────────────────────────────────── */

function PickerEmoji({
  mouseX,
  pick,
  index,
  onPick,
}: {
  mouseX: MotionValue<number>;
  pick: Pick;
  index: number;
  onPick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const distance = useTransform(mouseX, (x) => {
    const b = ref.current?.getBoundingClientRect();
    const centre = b ? b.x + b.width / 2 : 0;
    return x - centre;
  });
  const target = useTransform(distance, [-RANGE, 0, RANGE], [BASE, PEAK, BASE]);
  const size = useSpring(target, SPRING);
  const lift = useTransform(size, [BASE, PEAK], [0, -6]);

  return (
    <motion.button
      ref={ref}
      type="button"
      role="menuitem"
      aria-label={pick.label}
      onClick={onPick}
      initial={{ opacity: 0, filter: "blur(4px)", scale: 0.7 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ opacity: 0, filter: "blur(4px)", scale: 0.7 }}
      transition={{ duration: 0.3, ease: DECEL, delay: 0.03 * index }}
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        width: 34,
        height: 32,
        padding: 0,
        border: 0,
        background: "transparent",
        cursor: "pointer",
        y: lift,
      }}
    >
      <motion.span style={{ fontSize: size, lineHeight: 1, display: "block" }}>
        {pick.emoji}
      </motion.span>
    </motion.button>
  );
}

/* ── Composition ──────────────────────────────────────────────────────────── */

export default function EmojiReactionsClone() {
  const [reactions, setReactions] = useState<Reaction[]>(SEED);
  const [open, setOpen] = useState(false);
  const mouseX = useMotionValue(Infinity);

  const react = (emoji: string) => {
    setReactions((rs) => {
      const i = rs.findIndex((r) => r.emoji === emoji);
      if (i === -1)
        return [...rs, { emoji, count: 1, reacted: true, pulse: 1 }];
      const r = rs[i];
      const next = r.reacted
        ? { ...r, count: r.count - 1, reacted: false, pulse: r.pulse }
        : { ...r, count: r.count + 1, reacted: true, pulse: r.pulse + 1 };
      const out = [...rs];
      if (next.count <= 0) out.splice(i, 1);
      else out[i] = next;
      return out;
    });
  };

  const pick = (emoji: string) => {
    react(emoji);
    setOpen(false);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 10,
        fontFamily: "var(--er-font, inherit)",
        color: INK,
        width: "fit-content",
      }}
    >
      {/* The morphing bubble — message ⇄ picker in one shared container. */}
      <motion.div
        layout
        onPointerMove={(e) => mouseX.set(e.clientX)}
        onPointerLeave={() => mouseX.set(Infinity)}
        animate={{ borderRadius: open ? 26 : 22 }}
        transition={{ layout: { duration: 0.42, ease: DECEL }, borderRadius: { duration: 0.42, ease: DECEL } }}
        style={{
          borderRadius: "var(--er-radius, 22px)",
          background: SURFACE,
          boxShadow: SHADOW,
          height: 48,
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {open ? (
            <motion.div
              key="picker"
              role="menu"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{ display: "flex", alignItems: "center", gap: 2, padding: "0 8px" }}
            >
              {PALETTE.map((p, i) => (
                <PickerEmoji
                  key={p.key}
                  mouseX={mouseX}
                  pick={p}
                  index={i}
                  onPick={() => pick(p.emoji)}
                />
              ))}
            </motion.div>
          ) : (
            <motion.span
              key="text"
              layout
              initial={{ opacity: 0, filter: "blur(4px)", scale: 0.96 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              exit={{ opacity: 0, filter: "blur(4px)", scale: 0.96 }}
              transition={{ duration: 0.26, ease: DECEL }}
              style={{
                display: "block",
                whiteSpace: "nowrap",
                padding: "0 22px",
                fontSize: 16,
                color: INK,
              }}
            >
              Shipped the new onboarding flow
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Reaction row */}
      <motion.div layout style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <AnimatePresence initial={false} mode="popLayout">
          {reactions.map((r) => (
            <Chip key={r.emoji} r={r} onToggle={() => react(r.emoji)} />
          ))}
        </AnimatePresence>

        {/* Add button — the smiley-plus that triggers the morph */}
        <motion.button
          type="button"
          layout
          onClick={() => setOpen((o) => !o)}
          aria-label="Add a reaction"
          aria-expanded={open}
          whileTap={{ scale: 0.92 }}
          animate={{ rotate: open ? 90 : 0, color: open ? INK : MUTED }}
          transition={{ duration: 0.3, ease: DECEL }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 36,
            height: 36,
            flex: "none",
            padding: 0,
            border: 0,
            borderRadius: 999,
            background: SURFACE,
            boxShadow: SHADOW,
            cursor: "pointer",
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M13.267 2.08a10 10 0 108.653 8.653" />
            <path d="M15 10V9" />
            <path d="M16 5h6" />
            <path d="M16.472 15a6 6 0 01-8.943 0" />
            <path d="M19 2v6" />
            <path d="M9 10V9" />
          </svg>
        </motion.button>
      </motion.div>
    </div>
  );
}
