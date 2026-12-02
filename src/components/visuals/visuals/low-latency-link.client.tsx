"use client";

import { motion } from "framer-motion";

import {
  EASE,
  INK,
  INSET,
  LiveBadge,
  MUTED,
  Plate,
  PlateHead,
  TONES,
  TickDot,
  VisualFrame,
  useLoop,
} from "./_kit";

const STREAMS = [
  { label: "Controls", color: TONES.human.solid, toMachine: true, y: 50 },
  { label: "Video", color: INK, toMachine: false, y: 62 },
  { label: "Feedback", color: TONES.positive.fg, toMachine: false, y: 74 },
];
const CHECKS = ["Signal strength", "Video steady", "Controls answering"];

/** Controls, video and feedback travel together on one link, after a link check clears the start. */
export default function LowLatencyLinkVisual() {
  const { ref, phase, running } = useLoop(6, 1250);
  const checked = Math.min(phase, CHECKS.length);
  const ready = checked >= CHECKS.length;

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge pulse={ready} tone={ready ? "positive" : "neutral"}>
              {ready ? "READY" : "CHECKING"}
            </LiveBadge>
          }
          title="One link for everything"
        />

        <svg
          aria-hidden="true"
          className="w-full"
          style={{ height: 118 }}
          viewBox="0 0 320 118"
        >
          <rect fill={INK} height="56" rx="10" width="62" x="6" y="34" />
          <text
            fill="#fff"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
            x="37"
            y="66"
          >
            Station
          </text>
          <rect fill={INK} height="56" rx="10" width="62" x="252" y="34" />
          <text
            fill="#fff"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
            x="283"
            y="66"
          >
            Machine
          </text>
          <rect fill={INSET} height="40" rx="20" width="196" x="62" y="42" />

          {STREAMS.map((stream, index) =>
            [0, 1, 2].map((slot) => (
              <motion.circle
                animate={
                  running
                    ? {
                        cx: stream.toMachine ? [78, 242] : [242, 78],
                        opacity: [0, 1, 1, 0],
                      }
                    : { cx: 110 + slot * 50 + index * 12, opacity: 1 }
                }
                cx={110 + slot * 50 + index * 12}
                cy={stream.y}
                fill={stream.color}
                key={`${stream.label}-${slot}`}
                r="3.5"
                transition={{
                  delay: slot * 0.55 + index * 0.18,
                  duration: 1.65,
                  ease: "linear",
                  repeat: running ? Infinity : 0,
                  times: [0, 0.1, 0.9, 1],
                }}
              />
            )),
          )}

          {STREAMS.map((stream, index) => (
            <g key={`legend-${stream.label}`}>
              <circle
                cx={90 + index * 64}
                cy="108"
                fill={stream.color}
                r="3.5"
              />
              <text
                fill={MUTED}
                fontSize="10"
                fontWeight="600"
                x={97 + index * 64}
                y="111.5"
              >
                {stream.label}
              </text>
            </g>
          ))}
        </svg>

        <div className="mt-2 flex flex-col gap-2 text-[12px] font-semibold">
          {CHECKS.map((check, index) => (
            <span className="flex items-center gap-2.5" key={check}>
              <TickDot on={index < checked} tone="positive" />
              <motion.span
                animate={{ opacity: index < checked ? 1 : 0.5 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {check}
              </motion.span>
            </span>
          ))}
        </div>
      </Plate>
    </VisualFrame>
  );
}
