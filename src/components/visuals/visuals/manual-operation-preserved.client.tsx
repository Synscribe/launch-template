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
  SPRING,
  TONES,
  TickDot,
  VisualFrame,
  useLoop,
} from "./_kit";

const MODES = ["remote", "cab", "remote", "cab", "remote", "cab"] as const;
const LABEL = { remote: "Remote operator", cab: "Operator in the seat" };

/** Control passes between the remote operator and a person in the seat, with no lock-out in between. */
export default function ManualOperationPreservedVisual() {
  const { ref, phase, cycle } = useLoop(MODES.length, 1250);
  const mode = MODES[phase];

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge pulse={false} tone="human">
              NO LOCK-OUT
            </LiveBadge>
          }
          title="Who is running it"
        />

        <div
          className="relative grid grid-cols-2 rounded-full p-1 text-[11.5px] font-semibold"
          style={{ background: INSET }}
        >
          <motion.span
            animate={{ x: mode === "remote" ? "0%" : "100%" }}
            className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full"
            style={{ background: mode === "remote" ? TONES.human.solid : INK }}
            transition={SPRING}
          />
          {(["remote", "cab"] as const).map((key) => (
            <span
              className="relative z-10 py-2 text-center transition-colors duration-300"
              key={key}
              style={{ color: mode === key ? "#fff" : MUTED }}
            >
              {LABEL[key]}
            </span>
          ))}
        </div>

        <p
          className="mt-4 mb-2 text-[11px] font-semibold"
          style={{ color: MUTED }}
        >
          One shift
        </p>
        <div className="flex h-[14px] gap-[3px] overflow-hidden rounded-full">
          {MODES.map((item, index) => (
            <motion.span
              key={`${cycle}-${index}`}
              animate={{ scaleX: index <= phase ? 1 : 0 }}
              className="h-full flex-1 origin-left"
              initial={{ scaleX: 0 }}
              style={{
                background: item === "remote" ? TONES.human.solid : INK,
              }}
              transition={{ duration: 0.6, ease: EASE }}
            />
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-2.5 text-[12.5px] font-semibold">
          <span className="flex items-center gap-2.5">
            <TickDot on tone="human" /> Cab controls work by hand
          </span>
          <span className="flex items-center gap-2.5">
            <TickDot on tone="human" /> Nothing to undo after a shift
          </span>
        </div>
      </Plate>
    </VisualFrame>
  );
}
