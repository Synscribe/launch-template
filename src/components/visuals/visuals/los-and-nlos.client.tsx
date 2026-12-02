"use client";

import { AnimatePresence, motion } from "framer-motion";

import {
  EASE,
  FAINT,
  INK,
  INSET,
  LiveBadge,
  MUTED,
  Plate,
  PlateHead,
  SPRING,
  TONES,
  VisualFrame,
  useLoop,
} from "./_kit";

/** Where the operator stands, from beside the machine to another state. */
const STOPS = [
  {
    x: 92,
    label: "Beside the machine",
    kit: "Wearable control unit",
    sight: true,
  },
  {
    x: 136,
    label: "Across the site",
    kit: "Wearable control unit",
    sight: true,
  },
  { x: 188, label: "Site trailer", kit: "Laptop and joysticks", sight: false },
  { x: 238, label: "Office", kit: "Laptop and joysticks", sight: false },
  { x: 290, label: "Another state", kit: "Laptop and joysticks", sight: false },
];
const SIGHT_END = 160;

/** The operator moves away from the machine, and the mode changes from within sight to out of sight. */
export default function LosAndNlosVisual() {
  const { ref, phase } = useLoop(STOPS.length, 1450);
  const stop = STOPS[phase];

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge pulse={false} tone={stop.sight ? "positive" : "human"}>
              {stop.sight ? "WITHIN SIGHT" : "OUT OF SIGHT"}
            </LiveBadge>
          }
          title="Where the operator works"
        />

        <svg
          aria-hidden="true"
          className="w-full"
          style={{ height: 112 }}
          viewBox="0 0 320 112"
        >
          <rect
            fill={TONES.positive.tint}
            height="20"
            rx="10"
            width={SIGHT_END - 14}
            x="14"
            y="12"
          />
          <rect
            fill={TONES.human.tint}
            height="20"
            rx="10"
            width={306 - SIGHT_END}
            x={SIGHT_END}
            y="12"
          />
          <text
            fill={TONES.positive.fg}
            fontSize="10"
            fontWeight="700"
            x="24"
            y="26"
          >
            Line of sight
          </text>
          <text
            fill={TONES.human.fg}
            fontSize="10"
            fontWeight="700"
            x={SIGHT_END + 10}
            y="26"
          >
            Out of sight
          </text>

          <line
            stroke={FAINT}
            strokeWidth="2"
            x1="40"
            x2="300"
            y1="76"
            y2="76"
          />
          {STOPS.map((item, index) => (
            <circle
              cx={item.x}
              cy="76"
              fill={index <= phase ? INK : FAINT}
              key={item.label}
              r="3"
            />
          ))}

          {/* The machine at the near end. */}
          <g
            fill="none"
            stroke={INK}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          >
            <rect height="8" rx="4" width="32" x="16" y="80" />
            <path d="M 20 80 v -13 h 14 v 13" />
            <path d="M 34 70 L 46 58 L 54 74" />
          </g>

          <motion.g animate={{ x: stop.x }} initial={false} transition={SPRING}>
            <circle
              cx="0"
              cy="52"
              fill={stop.sight ? TONES.positive.fg : TONES.human.solid}
              r="6"
            />
            <path
              d="M -7 70 Q 0 58 7 70"
              fill="none"
              stroke={stop.sight ? TONES.positive.fg : TONES.human.solid}
              strokeLinecap="round"
              strokeWidth="4"
            />
          </motion.g>

          <motion.line
            animate={{ x2: stop.x - 8, opacity: stop.sight ? 1 : 0 }}
            initial={false}
            stroke={TONES.positive.fg}
            strokeDasharray="3 4"
            strokeWidth="1.4"
            transition={{ duration: 0.6, ease: EASE }}
            x1="50"
            x2={stop.x - 8}
            y1="60"
            y2="54"
          />
        </svg>

        <div
          className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5"
          style={{ background: INSET }}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(6px)" }}
              initial={{ opacity: 0, filter: "blur(6px)" }}
              key={stop.label}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <p className="m-0 text-[13px] font-bold" style={{ color: INK }}>
                {stop.label}
              </p>
              <p
                className="m-0 text-[11px] font-semibold"
                style={{ color: MUTED }}
              >
                {stop.kit}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </Plate>
    </VisualFrame>
  );
}
