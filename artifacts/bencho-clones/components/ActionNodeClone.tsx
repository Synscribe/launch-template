"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";

/**
 * Faithful clone of Bencho's "Action node" — a white rounded workflow-node card:
 * a soft-chip git-commit icon + "Node 07" title, a muted description, and a
 * stacked group of gradient member avatars with a "+N" overflow counter.
 * Rebuilt from the live demo. The demo's controls (Bounce, Stagger) name the
 * signature interaction: the node's contents animate in on a staggered, bouncy
 * cascade. These are real components — click the card to replay the reveal.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --an-surface  card fill          (default: brand --paper, else #fff)
 *   --an-radius   card radius        (default 20px — the demo's "Corner")
 *   --an-ink      title text         (default: brand --ink, else #16171a)
 *   --an-muted    body + counter     (default #5c5b56)
 *   --an-icon-bg  icon chip fill     (default rgba(23,24,26,.06))
 *   --an-font     font family        (default: inherits page)
 * The three gradient avatars keep their colour — the block itself uses colour.
 */

const OVERSHOOT = [0.28, 1.4, 0.36, 1] as const; // bounce entrance
const DECEL = [0.33, 0.55, 0.2, 1] as const; // settle

// Member avatars: exact radial gradients measured off the live demo.
const AVATARS = [
  "radial-gradient(circle closest-side,#3C5DF0 0%,#4F7CF0 34%,#5FB0F2 68%,#7FE0F0 100%)",
  "radial-gradient(circle closest-side,#FF4F6E 0%,#FF6A78 34%,#FF9A8A 68%,#FFCF9E 100%)",
  "radial-gradient(circle closest-side,#D63CF0 0%,#E351C8 34%,#F07F96 68%,#FBB46E 100%)",
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.06 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease: OVERSHOOT },
  },
};

const avatarGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const avatarItem: Variants = {
  hidden: { opacity: 0, scale: 0.3 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: OVERSHOOT },
  },
};

function GitIcon() {
  return (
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
      <circle cx="12" cy="12" r="3" />
      <line x1="3" x2="9" y1="12" y2="12" />
      <line x1="15" x2="21" y1="12" y2="12" />
    </svg>
  );
}

export default function ActionNodeClone() {
  // Bumping the key remounts the card, replaying the staggered reveal.
  const [cycle, setCycle] = useState(0);

  return (
    <motion.button
      key={cycle}
      onClick={() => setCycle((c) => c + 1)}
      variants={container}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -2, transition: { duration: 0.25, ease: DECEL } }}
      style={{
        display: "block",
        textAlign: "left",
        width: 274,
        border: 0,
        cursor: "pointer",
        borderRadius: "var(--an-radius, 20px)",
        background: "var(--an-surface, var(--paper, #ffffff))",
        padding: "20px 20px 22px",
        boxShadow:
          "0 20px 44px -28px rgba(16,17,20,.18), 0 2px 8px -5px rgba(16,17,20,.08)",
        fontFamily: "var(--an-font, inherit)",
      }}
    >
      {/* Header: chip icon + title */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <motion.span
          variants={item}
          style={{
            width: 30,
            height: 30,
            flex: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 9.5,
            background: "var(--an-icon-bg, rgba(23,24,26,.06))",
            color: "var(--an-ink, var(--ink, #16171a))",
          }}
        >
          <GitIcon />
        </motion.span>
        <motion.span
          variants={item}
          style={{
            fontSize: 16,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: "var(--an-ink, var(--ink, #16171a))",
          }}
        >
          Node 07
        </motion.span>
      </div>

      {/* Description */}
      <motion.p
        variants={item}
        style={{
          margin: "13px 0 0",
          fontSize: 13,
          lineHeight: "19.5px",
          color: "var(--an-muted, #5c5b56)",
        }}
      >
        Reads the thread, writes a summary, and posts it back to the channel it
        came from.
      </motion.p>

      {/* Member avatars + overflow counter */}
      <motion.div
        variants={avatarGroup}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginTop: 17,
        }}
      >
        <div style={{ display: "flex" }}>
          {AVATARS.map((bg, i) => (
            <motion.span
              key={i}
              variants={avatarItem}
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: bg,
                boxShadow: "0 0 0 2px var(--an-surface, var(--paper, #fff))",
                marginLeft: i === 0 ? 0 : -6,
                zIndex: AVATARS.length - i,
              }}
            />
          ))}
        </div>
        <motion.span
          variants={avatarItem}
          style={{ fontSize: 13, color: "var(--an-muted, #5c5b56)" }}
        >
          +3
        </motion.span>
      </motion.div>
    </motion.button>
  );
}
