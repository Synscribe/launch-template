"use client";

import { motion } from "framer-motion";
import {
  INK,
  LINE,
  LiveBadge,
  MUTED,
  Plate,
  PlateHead,
  TONES,
  VisualFrame,
  useLoop,
} from "./_kit";

/**
 * Cycling card stack — a set worked through one at a time.
 *
 * Rebuilt from Bencho's "Card swap" as a NON-OPERABLE loop: the front card
 * recedes to the back on its own each beat. Depth (scale + lift + fade) carries
 * "now / next / later"; the swap is the claim that the system keeps moving
 * through a queue. Distinct from `Dashboard`'s feed (equal flat rows) and from
 * `ToastStack` (events accumulating) — here one fixed set rotates.
 */

const CARDS = [
  { title: "Welcome sequence", meta: "Email · ready", tone: "positive" as const },
  { title: "Product launch post", meta: "LinkedIn · drafting", tone: "system" as const },
  { title: "Customer story", meta: "Blog · in review", tone: "human" as const },
  { title: "Weekly digest", meta: "Newsletter · queued", tone: "neutral" as const },
];

// Styling by distance from the front (0 = front).
const DEPTH = [
  { y: 0, scale: 1, opacity: 1 },
  { y: 14, scale: 0.94, opacity: 0.6 },
  { y: 26, scale: 0.88, opacity: 0.28 },
  { y: 36, scale: 0.82, opacity: 0 },
];

export default function CardSwap() {
  const { ref, phase, reduce } = useLoop(CARDS.length, 2400);
  const front = phase % CARDS.length;
  // Gentle spring, not a snappy one; held still under reduced motion.
  const swap = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 170, damping: 26, mass: 0.9 };

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead title="Content queue" badge={<LiveBadge tone="system">4 UP NEXT</LiveBadge>} />
        <div className="relative" style={{ height: 118 }}>
          {CARDS.map((card, i) => {
            const pos = (i - front + CARDS.length) % CARDS.length;
            const depth = DEPTH[Math.min(pos, DEPTH.length - 1)];
            return (
              <motion.div
                key={card.title}
                className="absolute inset-x-0 top-0 rounded-[14px] px-4 py-3.5"
                style={{
                  border: `1px solid ${LINE}`,
                  background: "var(--paper)",
                  transformOrigin: "top center",
                  zIndex: CARDS.length - pos,
                  boxShadow: "0 12px 26px -18px rgba(20,20,22,.5)",
                }}
                animate={depth}
                transition={swap}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 flex-none rounded-full"
                    style={{ background: TONES[card.tone].solid }}
                  />
                  <span className="flex-1 text-[14px] font-semibold" style={{ color: INK }}>
                    {card.title}
                  </span>
                </div>
                <span className="mt-2 block text-[11px] font-medium" style={{ color: MUTED }}>
                  {card.meta}
                </span>
              </motion.div>
            );
          })}
        </div>
      </Plate>
    </VisualFrame>
  );
}
