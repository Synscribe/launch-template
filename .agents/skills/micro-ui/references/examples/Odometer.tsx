"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { INK, LiveBadge, MUTED, Plate, PlateHead, TONES, VisualFrame, useLoop } from "./_kit";

/**
 * Odometer roll — a figure climbing, digit by digit.
 *
 * Rebuilt from Bencho's "Rolling counter". NOT the kit's `Counter` (which tweens
 * rendered text): each digit is a physical strip that rolls into place. It climbs
 * on a live feed — only ever upward, a few tens at a time — so it never snaps
 * back to zero between loops. That snap is what read as jumpy.
 *
 * Roll easing is Bencho's measured decel. Promote `<Odometer>` into `_kit` if a
 * second visual wants it.
 */

const CELL = 32; // px — one digit's height
const DECEL = [0.33, 0.55, 0.2, 1] as const;
const START = 48920;

function Digit({ value, instant }: { value: number; instant: boolean }) {
  return (
    <span
      className="relative block overflow-hidden tabular-nums"
      style={{ height: CELL, width: "0.62em" }}
    >
      {/* No remount: the strip rolls from its current digit to the new one. */}
      <motion.span
        className="absolute left-0 top-0 flex flex-col items-center"
        animate={{ y: -value * CELL }}
        transition={{ duration: instant ? 0 : 0.9, ease: DECEL }}
      >
        {Array.from({ length: 10 }).map((_, d) => (
          <span
            key={d}
            style={{ height: CELL, lineHeight: `${CELL}px`, width: "0.62em", textAlign: "center" }}
          >
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function Odometer({ value, instant }: { value: number; instant: boolean }) {
  const chars = value.toLocaleString("en-US").split("");
  return (
    <span
      className="inline-flex items-center font-extrabold tracking-[-0.02em]"
      style={{ fontSize: CELL, lineHeight: `${CELL}px`, color: INK }}
    >
      {chars.map((c, i) =>
        /\d/.test(c) ? (
          <Digit key={i} value={Number(c)} instant={instant} />
        ) : (
          <span key={i} className="px-[1px]">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

export default function OdometerVisual() {
  const { ref, running, reduce } = useLoop(1, 2800);
  const [value, setValue] = useState(START);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setValue((v) => v + 20 + Math.floor(Math.random() * 40));
    }, 2800);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead title="Words published" badge={<LiveBadge tone="positive">ALL TIME</LiveBadge>} />
        <div className="flex items-end gap-3">
          <Odometer value={value} instant={reduce} />
          <span
            className="mb-1 rounded-full px-2 py-[2px] text-[10.5px] font-semibold"
            style={{ color: TONES.positive.fg, background: TONES.positive.tint }}
          >
            +2,140 / wk
          </span>
        </div>
        <span className="mt-2 block text-[11px] font-medium" style={{ color: MUTED }}>
          across 7 channels
        </span>
      </Plate>
    </VisualFrame>
  );
}
