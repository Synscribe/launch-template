"use client";

import { motion } from "framer-motion";
import { PowerIcon } from "lucide-react";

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

type State = "off" | "starting" | "running" | "stopping";

const STATES: State[] = [
  "off",
  "starting",
  "running",
  "running",
  "stopping",
  "off",
];
const NEEDLE: Record<State, number> = {
  off: -80,
  starting: -30,
  running: 10,
  stopping: -40,
};
const STATUS: Record<State, string> = {
  off: "Engine off",
  starting: "Starting",
  running: "Engine running",
  stopping: "Shutting down",
};
const LOG = [
  { at: 1, text: "Start sent from the station" },
  { at: 2, text: "Engine running" },
  { at: 4, text: "Stop sent at the end of the shift" },
  { at: 5, text: "Engine off. Nobody walked to the cab." },
];

/** A tach needle sweeps up and back down as the station starts and stops the engine. */
export default function RemoteStartStopVisual() {
  const { ref, phase } = useLoop(STATES.length, 1300);
  const state = STATES[phase];
  const on = state === "running" || state === "starting";

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge pulse={on} tone={on ? "human" : "neutral"}>
              {on ? "ON" : "OFF"}
            </LiveBadge>
          }
          title="Machine power"
        />

        <div className="flex items-center gap-4">
          <svg
            aria-hidden="true"
            className="flex-none"
            height="96"
            viewBox="0 0 120 96"
            width="120"
          >
            <path
              d="M 14 80 A 46 46 0 0 1 106 80"
              fill="none"
              stroke={INSET}
              strokeLinecap="round"
              strokeWidth="10"
            />
            <path
              d="M 88 47 A 46 46 0 0 1 106 80"
              fill="none"
              stroke={TONES.human.tint}
              strokeLinecap="round"
              strokeWidth="10"
            />
            <motion.g
              animate={{ rotate: NEEDLE[state] }}
              style={{ transformBox: "view-box", transformOrigin: "60px 80px" }}
              transition={
                state === "starting" || state === "running"
                  ? SPRING
                  : { duration: 0.9, ease: EASE }
              }
            >
              <line
                stroke={INK}
                strokeLinecap="round"
                strokeWidth="3.5"
                x1="60"
                x2="60"
                y1="80"
                y2="38"
              />
            </motion.g>
            <circle cx="60" cy="80" fill={INK} r="6" />
          </svg>
          <div>
            <span
              className="flex size-9 items-center justify-center rounded-full transition-colors duration-500"
              style={{
                background: on ? TONES.human.solid : INSET,
                color: on ? "#fff" : MUTED,
              }}
            >
              <PowerIcon aria-hidden="true" className="size-4" />
            </span>
            <p className="mt-2 mb-0 text-[13px] font-bold">{STATUS[state]}</p>
          </div>
        </div>

        <ul className="m-0 mt-3 flex list-none flex-col gap-1.5 p-0 text-[11.5px] font-semibold">
          {LOG.map((entry) => (
            <motion.li
              animate={{ opacity: phase >= entry.at ? 1 : 0.55 }}
              className="flex items-center gap-2"
              key={entry.text}
              style={{ color: phase >= entry.at ? INK : MUTED }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <span
                className="size-1.5 rounded-full"
                style={{
                  background: phase >= entry.at ? TONES.human.solid : FAINT,
                }}
              />
              {entry.text}
            </motion.li>
          ))}
        </ul>
      </Plate>
    </VisualFrame>
  );
}
