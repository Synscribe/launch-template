"use client";

import { AnimatePresence, motion } from "framer-motion";
import { HeadphonesIcon } from "lucide-react";

import {
  EASE,
  INSET,
  LiveBadge,
  MUTED,
  Plate,
  PlateHead,
  TONES,
  VisualFrame,
  useLoop,
} from "./_kit";

/** What the operator hears through one dig, and how hard the engine is working. */
const MOMENTS = [
  { label: "Idle", level: 0.25 },
  { label: "Digging", level: 0.5 },
  { label: "Engine loading up", level: 0.85 },
  { label: "Engine loading up", level: 1 },
  { label: "Tracks slipping", level: 0.7 },
  { label: "Back to digging", level: 0.5 },
];
const BARS = 30;

/** Engine sound at the station: the waveform swells as the machine loads up. */
export default function EngineAudioVisual() {
  const { ref, phase, running } = useLoop(MOMENTS.length, 1250);
  const moment = MOMENTS[phase];

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={<LiveBadge tone="system">LIVE AUDIO</LiveBadge>}
          lead={<HeadphonesIcon aria-hidden="true" className="size-4" />}
          title="Engine sound at the station"
        />

        <div
          className="flex h-[86px] items-center justify-center gap-[3px] rounded-2xl px-3"
          style={{ background: INSET }}
        >
          {Array.from({ length: BARS }, (_, index) => {
            const shape =
              0.45 + 0.55 * Math.sin((index / (BARS - 1)) * Math.PI);
            const peak = Math.max(0.12, moment.level * shape);
            return (
              <motion.b
                animate={
                  running
                    ? { scaleY: [peak * 0.35, peak, peak * 0.55] }
                    : { scaleY: peak }
                }
                className="h-[64px] w-[4px] rounded-full"
                key={index}
                style={{ background: TONES.system.fg, originY: 0.5 }}
                transition={{
                  duration: 0.5 + ((index * 37) % 40) / 100,
                  ease: "easeInOut",
                  repeat: running ? Infinity : 0,
                  repeatType: "mirror",
                }}
              />
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="min-h-[20px]">
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                animate={{ opacity: 1, filter: "blur(0px)" }}
                className="block text-[13px] font-bold"
                exit={{ opacity: 0, filter: "blur(6px)" }}
                initial={{ opacity: 0, filter: "blur(6px)" }}
                key={moment.label}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {moment.label}
              </motion.span>
            </AnimatePresence>
          </div>
          <div
            className="flex items-center gap-2 text-[10.5px] font-semibold"
            style={{ color: MUTED }}
          >
            Load
            <span
              className="h-[6px] w-[72px] overflow-hidden rounded-full"
              style={{ background: INSET }}
            >
              <motion.span
                animate={{ scaleX: moment.level }}
                className="block h-full origin-left rounded-full"
                style={{ background: TONES.system.fg }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </span>
          </div>
        </div>
      </Plate>
    </VisualFrame>
  );
}
