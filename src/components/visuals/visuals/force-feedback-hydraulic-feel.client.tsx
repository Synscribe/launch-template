"use client";

import { motion } from "framer-motion";

import {
  EASE,
  FAINT,
  INK,
  LiveBadge,
  MUTED,
  Plate,
  PlateHead,
  TONES,
  VisualFrame,
  useLoop,
} from "./_kit";

/** Resistance over one pass of the bucket: soil, then rock, then release. */
const TRACE =
  "M 14 112 C 50 110 70 106 96 104 C 116 102 124 46 140 40 C 168 32 186 38 204 42 C 222 46 230 104 252 108 L 300 110";

const EVENTS = [
  { at: 1, x: 58, y: 96, text: "Bucket in soil" },
  { at: 2, x: 140, y: 28, text: "Hits rock" },
  { at: 4, x: 284, y: 98, text: "Breaks free" },
];

/** A resistance trace draws through one dig while the operator's joystick pushes back on the spike. */
export default function ForceFeedbackVisual() {
  const { ref, phase, cycle, running } = useLoop(6, 1250);
  const pushing = phase >= 2 && phase <= 3;

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={<LiveBadge tone="human">FEEDBACK ON</LiveBadge>}
          title="What the operator feels"
        />

        <svg
          aria-hidden="true"
          className="w-full"
          style={{ height: 150 }}
          viewBox="0 0 320 150"
        >
          <line stroke={FAINT} x1="14" x2="306" y1="126" y2="126" />
          <text fill={MUTED} fontSize="10" fontWeight="600" x="14" y="142">
            Resistance through the joystick
          </text>

          <path
            d={TRACE}
            fill="none"
            stroke={FAINT}
            strokeDasharray="2 4"
            strokeWidth="1.2"
          />
          <motion.path
            key={cycle}
            animate={{ pathLength: running ? [0, 1] : 1 }}
            d={TRACE}
            fill="none"
            initial={{ pathLength: running ? 0 : 1 }}
            stroke={TONES.human.solid}
            strokeLinecap="round"
            strokeWidth="3"
            transition={{ duration: 5.6, ease: "linear" }}
          />

          {EVENTS.map((event) => (
            <motion.text
              animate={{ opacity: phase >= event.at ? 1 : 0 }}
              fill={event.at === 2 ? TONES.human.fg : MUTED}
              fontSize="10.5"
              fontWeight="700"
              initial={false}
              key={event.text}
              textAnchor="middle"
              transition={{ duration: 0.4, ease: EASE }}
              x={event.x}
              y={event.y}
            >
              {event.text}
            </motion.text>
          ))}
        </svg>

        <div
          className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5"
          style={{ background: TONES.human.tint }}
        >
          <svg aria-hidden="true" height="34" viewBox="0 0 34 34" width="34">
            <rect fill={INK} height="5" rx="2.5" width="22" x="6" y="27" />
            <motion.g
              animate={{ rotate: pushing ? -14 : 6 }}
              style={{ transformBox: "view-box", transformOrigin: "17px 28px" }}
              transition={{ type: "spring", stiffness: 340, damping: 14 }}
            >
              <line
                stroke={INK}
                strokeLinecap="round"
                strokeWidth="3.5"
                x1="17"
                x2="17"
                y1="28"
                y2="9"
              />
              <circle cx="17" cy="7" fill={TONES.human.solid} r="5" />
            </motion.g>
          </svg>
          <span
            className="text-[12px] font-semibold"
            style={{ color: TONES.human.fg }}
          >
            {pushing
              ? "The joystick pushes back"
              : "The joystick feels the soil"}
          </span>
        </div>
      </Plate>
    </VisualFrame>
  );
}
