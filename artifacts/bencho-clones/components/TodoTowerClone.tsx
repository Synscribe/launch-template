"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/**
 * Faithful clone of Bencho's "Todo tower" block — a vertical TOWER of individual
 * rounded white pill-rows, each its own little card (rounded-square checkbox +
 * task label), the rows staggered left/right so the stack appears to lean.
 * Rebuilt from the live demo (measured: 206×46 cards, 10px radius, 19px checkbox
 * with a 1.5px inset border, 12px gap, 16px label, 14px white tick). Like the
 * other clones in this bench these are real, operable components — you click a
 * row to check it — not an auto-loop, because that's what a website ships.
 *
 * ── Token contract ───────────────────────────────────────────────────────────
 *   --tt-surface   pill / card fill            (default: brand --paper, else #fff)
 *   --tt-ink       label text + checked fill   (default: brand --ink, else #16171a)
 *   --tt-muted     done (struck) label colour  (default #a7a29a)
 *   --tt-line      unchecked checkbox border   (default rgba(23,24,26,.22))
 *   --tt-check     tick colour                 (default #fff)
 *   --tt-radius    pill corner radius          (default 14px)
 *   --tt-gap       vertical gap between pills   (default 11px)
 *   --tt-stagger   horizontal stagger unit     (default 1px — offsets scale by it)
 *   --tt-shadow    per-row soft drop shadow    (default soft ink shadow)
 *   --tt-font      font family                 (default: inherits the page)
 */

// Bencho's house easings.
const DECEL = [0.33, 0.55, 0.2, 1] as const; // settle / decelerate
const POP = [0.28, 1.4, 0.36, 1] as const; // gentle overshoot for the tick

type Item = { id: number; text: string; done: boolean; lean: number };

// The five tasks from the real block, with the signature alternating left/right
// indent (each number is a horizontal offset, multiplied by --tt-stagger).
const SEED: Item[] = [
  { id: 1, text: "Reply to Nadia", done: false, lean: 0 },
  { id: 2, text: "Renew the domain", done: false, lean: 32 },
  { id: 3, text: "Book the flights", done: false, lean: 9 },
  { id: 4, text: "Export the icons", done: false, lean: 38 },
  { id: 5, text: "Pay the invoice", done: false, lean: 5 },
];

const INK = "var(--tt-ink, var(--ink, #16171a))";
const LINE = "var(--tt-line, rgba(23,24,26,0.22))";

function Check({ done }: { done: boolean }) {
  return (
    <motion.span
      aria-hidden
      style={{
        position: "relative",
        width: 19,
        height: 19,
        flex: "none",
        display: "grid",
        placeItems: "center",
        borderRadius: 6,
        boxSizing: "border-box",
      }}
      initial={false}
      animate={{
        backgroundColor: done ? INK : "rgba(255,255,255,0)",
        boxShadow: done
          ? `inset 0 0 0 1.5px ${INK}`
          : `inset 0 0 0 1.5px ${LINE}`,
      }}
      transition={{ duration: 0.22, ease: DECEL }}
    >
      <motion.svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        initial={false}
        animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.4 }}
        transition={{ duration: 0.26, ease: POP }}
        style={{ transformOrigin: "center" }}
      >
        <path
          d="M3 7.4l2.7 2.7L11 4.3"
          stroke="var(--tt-check, #fff)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    </motion.span>
  );
}

export default function TodoTowerClone() {
  const [items, setItems] = useState<Item[]>(SEED);
  const toggle = (id: number) =>
    setItems((it) => it.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));

  return (
    <div
      style={{
        width: 300,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "var(--tt-gap, 11px)",
        fontFamily: "var(--tt-font, inherit)",
      }}
    >
      {items.map((i) => (
        <button
          key={i.id}
          type="button"
          onClick={() => toggle(i.id)}
          aria-pressed={i.done}
          style={{
            // horizontal stagger — the block's signature leaning-tower look
            marginLeft: `calc(${i.lean} * var(--tt-stagger, 1px))`,
            display: "flex",
            alignItems: "center",
            gap: 12,
            width: 206,
            height: 46,
            padding: "0 16px",
            boxSizing: "border-box",
            borderRadius: "var(--tt-radius, 14px)",
            background: "var(--tt-surface, var(--paper, #ffffff))",
            boxShadow:
              "var(--tt-shadow, 0 7px 18px -9px rgba(16,17,20,0.20), 0 1px 3px rgba(16,17,20,0.07))",
            border: 0,
            cursor: "pointer",
            textAlign: "left",
            WebkitTapHighlightColor: "transparent",
          }}
        >
          <Check done={i.done} />
          <span
            style={{
              position: "relative",
              fontSize: 16,
              lineHeight: 1.1,
              whiteSpace: "nowrap",
              color: i.done ? "var(--tt-muted, #a7a29a)" : INK,
              transition: "color 0.22s cubic-bezier(0.33,0.55,0.2,1)",
            }}
          >
            {i.text}
            <motion.span
              aria-hidden
              initial={false}
              animate={{ scaleX: i.done ? 1 : 0 }}
              transition={{ duration: 0.3, ease: DECEL }}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: "54%",
                height: 1.5,
                background: "currentColor",
                transformOrigin: "left",
                borderRadius: 2,
              }}
            />
          </span>
        </button>
      ))}
    </div>
  );
}
