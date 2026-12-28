"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Faithful clone of Bencho's "Like" block — a white pill holding an outlined
 * heart and a count. Clicking likes it: the heart scale-pops and fills red, a
 * circular flash + spark burst radiates, and the count rolls up by one. Click
 * again to unlike. Rebuilt pixel-for-pixel from the live demo (white pill r22,
 * 44px tall, Inter 16/500, lucide heart, liked colour rgb(229,72,77)). Like the
 * other clones this is a real, operable control — you click it.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --lk-surface  pill fill            (default: brand --paper, else #fff)
 *   --lk-radius   pill radius          (default 22px)
 *   --lk-ink      count + unliked heart(default: brand --ink)
 *   --lk-fill     liked heart fill     (default: demo red #e5484d, else --ink)
 *   --lk-burst    flash + spark colour (default #c879e0, else --lk-fill)
 *   --lk-shadow   pill shadow          (default a soft lift)
 *   --lk-font     font family          (default: inherits page)
 */

const POP = [0.28, 1.4, 0.36, 1] as const; // the demo's overshoot pop
const BASE = 1300;

// lucide heart, exactly as the demo serves it (viewBox 0 0 24 24)
const HEART_D =
  "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5";

// eight sparks springing outward, alternating burst/fill colours
const SPARKS = Array.from({ length: 8 }, (_, i) => {
  const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
  return {
    x: Math.cos(angle) * 20,
    y: Math.sin(angle) * 20,
    big: i % 2 === 0,
  };
});

function Burst({ seed }: { seed: number }) {
  // `seed` changes on each like; re-mounting replays the whole burst.
  return (
    <span
      key={seed}
      aria-hidden
      style={{
        position: "absolute",
        left: 10,
        top: "50%",
        width: 0,
        height: 0,
        transform: "translateY(-1px)",
        pointerEvents: "none",
      }}
    >
      {/* solid flash disc */}
      <motion.span
        style={{
          position: "absolute",
          left: -13,
          top: -13,
          width: 26,
          height: 26,
          borderRadius: 999,
          background: "var(--lk-burst, #c879e0)",
        }}
        initial={{ scale: 0, opacity: 0.9 }}
        animate={{ scale: 2.4, opacity: 0 }}
        transition={{ duration: 0.42, ease: [0.22, 0.61, 0.36, 1] }}
      />
      {/* expanding ring */}
      <motion.span
        style={{
          position: "absolute",
          left: -13,
          top: -13,
          width: 26,
          height: 26,
          borderRadius: 999,
          border: "2px solid var(--lk-burst, #c879e0)",
          boxSizing: "border-box",
        }}
        initial={{ scale: 0.3, opacity: 0.8 }}
        animate={{ scale: 2, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
      {/* sparks */}
      {SPARKS.map((s, i) => (
        <motion.span
          key={i}
          style={{
            position: "absolute",
            left: s.big ? -2.5 : -1.75,
            top: s.big ? -2.5 : -1.75,
            width: s.big ? 5 : 3.5,
            height: s.big ? 5 : 3.5,
            borderRadius: 999,
            background: s.big ? "var(--lk-burst, #c879e0)" : "var(--lk-fill, var(--lk-ink, #e5484d))",
          }}
          initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
          animate={{ x: s.x, y: s.y, scale: 0.3, opacity: 0 }}
          transition={{ duration: 0.52, ease: [0.2, 0.7, 0.3, 1] }}
        />
      ))}
    </span>
  );
}

export default function LikeClone() {
  const [liked, setLiked] = useState(false);
  const [bursts, setBursts] = useState(0); // bumps on every like to replay the burst

  const count = BASE + (liked ? 1 : 0);
  const formatted = count.toLocaleString("en-US");

  const toggle = () => {
    setLiked((v) => {
      if (!v) setBursts((b) => b + 1);
      return !v;
    });
  };

  return (
    <button
      onClick={toggle}
      aria-pressed={liked}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        height: 44,
        padding: "0 20px 0 16px",
        borderRadius: "var(--lk-radius, 22px)",
        border: 0,
        cursor: "pointer",
        background: "var(--lk-surface, var(--paper, #ffffff))",
        boxShadow: "var(--lk-shadow, 0 1px 2px rgba(16,17,20,.06), 0 8px 24px -16px rgba(16,17,20,.22))",
        fontFamily: "var(--lk-font, inherit)",
        WebkitTapHighlightColor: "transparent",
      }}
    >
      <span style={{ position: "relative", width: 20, height: 20, flex: "none" }}>
        {bursts > 0 && liked && <Burst seed={bursts} />}
        <motion.span
          style={{ position: "absolute", inset: 0, display: "block", transformOrigin: "50% 55%" }}
          initial={false}
          animate={liked ? { scale: [0.8, 1.28, 1] } : { scale: 1 }}
          transition={
            liked
              ? { duration: 0.42, ease: POP, times: [0, 0.55, 1] }
              : { duration: 0.2, ease: "easeOut" }
          }
        >
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden style={{ display: "block" }}>
            <motion.path
              d={HEART_D}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{
                fill: liked ? "var(--lk-fill, var(--lk-ink, #e5484d))" : "rgba(0,0,0,0)",
                stroke: liked ? "var(--lk-fill, var(--lk-ink, #e5484d))" : "var(--lk-ink, var(--ink, #17181a))",
              }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            />
          </svg>
        </motion.span>
      </span>

      <span
        style={{
          position: "relative",
          display: "inline-block",
          minWidth: "5ch",
          height: 20,
          overflow: "hidden",
          fontSize: 16,
          fontWeight: 500,
          lineHeight: "20px",
          color: "var(--lk-ink, var(--ink, #17181a))",
          fontVariantNumeric: "tabular-nums",
          textAlign: "left",
        }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={formatted}
            initial={{ y: liked ? 18 : -18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: liked ? -18 : 18, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.33, 0.55, 0.2, 1] }}
            style={{ position: "absolute", left: 0, top: 0 }}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
