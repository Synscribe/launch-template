"use client";

import { motion } from "framer-motion";
import {
  CheckIcon,
  INSET,
  LiveBadge,
  MUTED,
  Plate,
  PlateHead,
  TONES,
  VisualFrame,
  useLoop,
} from "./_kit";

/**
 * Auto-confirm slide — a single action committing.
 *
 * Rebuilt from Bencho's "Slide to confirm" as a NON-OPERABLE loop: the track
 * confirms itself, the knob is not draggable. The claim is the commit landing.
 * Motion uses Bencho's measured curves — a decel for the travel, a gentle
 * overshoot for the knob settling — not a stiff spring. Holds are long so it
 * reads as deliberate, not hurried.
 *
 * The payoff (tick, label swap) lands only after the knob arrives.
 */

const TRACK = 300;
const KNOB = 44;
const TRAVEL = TRACK - KNOB - 8;
const DECEL = [0.33, 0.55, 0.2, 1] as const;
const POP = [0.28, 1.4, 0.36, 1] as const;

function Chevrons({ color }: { color: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M3 4l3.5 4L3 12M8 4l3.5 4L8 12"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SlideConfirm() {
  // 0 idle · 1 sliding · 2 confirmed (held)
  const { ref, phase, reduce } = useLoop(3, [2200, 1100, 2400]);
  const slid = phase >= 1;
  const done = phase >= 2;
  const tone = TONES.positive;
  const d = (ms: number, ease: readonly [number, number, number, number]) =>
    reduce ? { duration: 0 } : { duration: ms / 1000, ease };

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          title="Publish"
          badge={
            <LiveBadge tone={done ? "positive" : "neutral"} pulse={!done}>
              {done ? "CONFIRMED" : "READY"}
            </LiveBadge>
          }
        />
        <div
          className="relative mx-auto overflow-hidden rounded-full"
          style={{ width: TRACK, height: 52, background: INSET }}
        >
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            animate={{ width: slid ? TRACK : KNOB + 8 }}
            transition={d(900, DECEL)}
            style={{ background: done ? tone.tint : "var(--muted)" }}
          />
          <div
            className="absolute inset-0 flex items-center justify-center text-[12.5px] font-semibold"
            style={{ color: done ? tone.fg : MUTED }}
          >
            <motion.span
              key={done ? "done" : "idle"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={d(320, DECEL)}
            >
              {done ? "Published to 3 channels" : "Slide to publish"}
            </motion.span>
          </div>
          <motion.div
            className="absolute top-1 flex items-center justify-center rounded-full"
            style={{
              left: 4,
              width: KNOB,
              height: KNOB,
              background: done ? tone.fg : "var(--paper)",
              boxShadow: "0 5px 12px -5px rgba(16,17,20,.4)",
            }}
            animate={{ x: slid ? TRAVEL : 0 }}
            transition={done ? d(520, POP) : d(900, DECEL)}
          >
            {done ? <CheckIcon color="#fff" size={16} /> : <Chevrons color={MUTED} />}
          </motion.div>
        </div>
      </Plate>
    </VisualFrame>
  );
}
