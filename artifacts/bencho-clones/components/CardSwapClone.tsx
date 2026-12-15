"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Bencho's measured decel. Motion easing can't come from a CSS var (framer
// needs a JS array), so it's a constant here and a prop below if a brand wants
// a different feel.
const DECEL = [0.33, 0.55, 0.2, 1] as const;

/**
 * Faithful clone of Bencho's "Card swap" — a 3D fanned deck of matte photo
 * cards that cycles the front card to the back. Rebuilt from the live demo
 * (geometry measured: cards offset +34x / -26y / -70z per depth, ~6° skew,
 * 20px radius, 1px ring; swap on Bencho's own decel curve). Not their source.
 *
 * ── Token contract (the "agentic" part) ──────────────────────────────────
 * Every surface value is a CSS variable with a Bencho default. To reskin for a
 * project, an agent sets these (from the brand guide) on any ancestor — no code
 * change. Content is passed as `cards`, so a project supplies its own media.
 *
 *   --cs-radius      card corner radius            (default 20px)
 *   --cs-matte       the frame/mat colour          (default #fff)
 *   --cs-matte-pad   frame thickness               (default 7px)
 *   --cs-ring        hairline ring shadow layer    (default 1px @ ink/.08)
 *   --cs-shadow      drop shadow layer             (default soft)
 *   --cs-label-bg    label pill fill               (default #fff)
 *   --cs-label-fg    label pill text               (default ink)
 *   --cs-font        label font family             (default: inherits page)
 *
 * Geometry (fan offsets, shear), timing and easing are props, so a brand can
 * tighten or loosen the fan, or change the feel, without touching the tokens.
 */

export type SwapCard = { media: string; label?: string };

const DEFAULT_CARDS: SwapCard[] = [
  {
    label: "Mountain",
    media:
      "radial-gradient(130% 90% at 50% 120%, #15a34a 0%, rgba(21,163,74,0) 55%)," +
      "radial-gradient(90% 70% at 28% 72%, #fb923c 0%, rgba(251,146,60,0) 48%)," +
      "radial-gradient(80% 60% at 62% 58%, #ec4899 0%, rgba(236,72,153,0) 46%)," +
      "radial-gradient(70% 50% at 45% 48%, #22d3ee 0%, rgba(34,211,238,0) 40%)," +
      "linear-gradient(180deg, #2563eb 0%, #60a5fa 42%, #bbf7d0 100%)",
  },
  {
    label: "Ocean",
    media:
      "radial-gradient(120% 90% at 50% 120%, #0ea5e9 0%, rgba(14,165,233,0) 55%)," +
      "radial-gradient(80% 60% at 30% 40%, #22d3ee 0%, rgba(34,211,238,0) 50%)," +
      "linear-gradient(160deg, #1e3a8a 0%, #2563eb 50%, #67e8f9 100%)",
  },
  {
    label: "Bloom",
    media:
      "radial-gradient(110% 80% at 40% 110%, #db2777 0%, rgba(219,39,119,0) 55%)," +
      "radial-gradient(90% 70% at 70% 30%, #f9a8d4 0%, rgba(249,168,212,0) 55%)," +
      "linear-gradient(170deg, #be185d 0%, #f472b6 45%, #fdf2f8 100%)",
  },
  {
    label: "Dusk",
    media:
      "radial-gradient(120% 90% at 50% 115%, #f97316 0%, rgba(249,115,22,0) 55%)," +
      "radial-gradient(80% 60% at 30% 35%, #a855f7 0%, rgba(168,85,247,0) 55%)," +
      "linear-gradient(170deg, #4c1d95 0%, #7c3aed 45%, #fb923c 100%)",
  },
];

export default function CardSwapClone({
  cards = DEFAULT_CARDS,
  intervalMs = 4000,
  width = 190,
  fanX = 30,
  fanY = -22,
  fanZ = -70,
  tiltY = -16,
  tiltX = 5,
  ease = DECEL,
}: {
  cards?: SwapCard[];
  intervalMs?: number;
  width?: number;
  fanX?: number;
  fanY?: number;
  fanZ?: number;
  // Deck tilt gives the 3D angle; cards stay rectangular (no 2D skew, which
  // was the parallelogram distortion in the first pass).
  tiltY?: number;
  tiltX?: number;
  ease?: readonly number[];
}) {
  const N = cards.length;
  const height = Math.round(width / 0.735);
  const [order, setOrder] = useState(() => cards.map((_, i) => i));

  useEffect(() => {
    if (N < 2) return;
    const id = window.setInterval(() => {
      // Deal the front card to the back of the deck.
      setOrder((o) => [...o.slice(1), o[0]]);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, N]);

  return (
    <div
      style={{
        perspective: 1000,
        width: width + (N - 1) * fanX + 96,
        height: height + Math.abs((N - 1) * fanY) + 48,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          width,
          height,
          transformStyle: "preserve-3d",
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        }}
      >
        {cards.map((card, i) => {
          const depth = order.indexOf(i); // 0 = front
          const front = depth === 0;
          return (
            <motion.div
              key={i}
              initial={false}
              // translateZ carries depth, so the browser 3D-sorts the deck — the
              // card dealt to the back passes *through* the stack cleanly, no
              // z-index pop.
              animate={{ x: depth * fanX, y: depth * fanY, z: depth * fanZ }}
              transition={{ duration: 0.6, ease: ease as number[] }}
              style={{
                position: "absolute",
                inset: 0,
                width,
                height,
                borderRadius: "var(--cs-radius, 20px)",
                // default chains to the harness brand token, then a literal — so a
                // clone dropped into a product-mock site is already on-brand.
                background: "var(--cs-matte, var(--paper, #ffffff))",
                padding: "var(--cs-matte-pad, 7px)",
                boxShadow:
                  "var(--cs-ring, 0 0 0 1px rgba(23,24,26,.08)), var(--cs-shadow, 0 18px 30px -20px rgba(16,17,20,.3))",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "calc(var(--cs-radius, 20px) - 6px)",
                  backgroundImage: card.media,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              {card.label && (
                <motion.span
                  animate={{ opacity: front ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.33, 0.55, 0.2, 1] }}
                  style={{
                    position: "absolute",
                    left: -6,
                    bottom: 16,
                    fontFamily: "var(--cs-font, inherit)",
                    fontWeight: 600,
                    fontSize: 13,
                    padding: "7px 14px",
                    borderRadius: 999,
                    background: "var(--cs-label-bg, var(--paper, #ffffff))",
                    color: "var(--cs-label-fg, var(--ink, #16171a))",
                    boxShadow: "0 6px 14px -6px rgba(16,17,20,.35)",
                  }}
                >
                  {card.label}
                </motion.span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
