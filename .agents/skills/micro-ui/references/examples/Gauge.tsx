"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent } from "framer-motion";
import { INK, LINE, LiveBadge, MUTED, Plate, PlateHead, TONES, VisualFrame, useLoop } from "./_kit";

/**
 * Sweeping gauge — a measured value landing on a scale.
 *
 * Rebuilt from Bencho's "Context meter". The arc does NOT reset to empty each
 * loop (that snap is what read as jumpy) — it eases up to the reading, holds a
 * long beat, settles back a few points and climbs again, so it breathes. The
 * figure tracks the arc through a motion value, both directions.
 *
 * Easing is Bencho's measured decel — `cubic-bezier(0.33, 0.55, 0.2, 1)` — not
 * a stiff spring.
 */

const ARC = "M20 108 A80 80 0 0 1 180 108";
const DECEL = [0.33, 0.55, 0.2, 1] as const;
const HIGH = 86;
const LOW = 81;

/** A number that eases smoothly to `target` in either direction. */
function useEasedNumber(target: number, instant: boolean) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(target);
  useMotionValueEvent(mv, "change", (v) => {
    if (ref.current) ref.current.textContent = String(Math.round(v));
  });
  useEffect(() => {
    const controls = animate(mv, target, { duration: instant ? 0 : 1.4, ease: DECEL });
    return () => controls.stop();
  }, [target, instant, mv]);
  return ref;
}

export default function Gauge() {
  // Long hold on the reading, short settle-back — never empties.
  const { ref, phase, reduce } = useLoop(2, [4200, 1600]);
  const value = reduce ? HIGH : phase >= 1 ? LOW : HIGH;
  const numRef = useEasedNumber(value, reduce);
  const tone = TONES.positive;

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead title="Deliverability" badge={<LiveBadge tone="positive">HEALTHY</LiveBadge>} />
        <div className="relative mx-auto" style={{ width: 200, height: 118 }}>
          <svg width="200" height="118" viewBox="0 0 200 118" fill="none" aria-hidden>
            <path d={ARC} stroke={LINE} strokeWidth="12" strokeLinecap="round" />
            <motion.path
              d={ARC}
              stroke={tone.solid}
              strokeWidth="12"
              strokeLinecap="round"
              initial={{ pathLength: reduce ? value / 100 : 0 }}
              animate={{ pathLength: value / 100 }}
              transition={{ duration: reduce ? 0 : 1.4, ease: DECEL }}
            />
          </svg>
          <div className="absolute inset-x-0 flex flex-col items-center" style={{ top: 42 }}>
            <span
              className="text-[36px] font-extrabold leading-none tracking-[-0.02em]"
              style={{ color: INK }}
            >
              <span ref={numRef}>{HIGH}</span>
              <span style={{ fontSize: 18 }}>%</span>
            </span>
            <span className="mt-1 text-[10.5px] font-medium" style={{ color: MUTED }}>
              inbox placement
            </span>
          </div>
        </div>
      </Plate>
    </VisualFrame>
  );
}
