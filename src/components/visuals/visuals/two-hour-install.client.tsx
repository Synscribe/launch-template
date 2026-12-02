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
  TickDot,
  VisualFrame,
  useLoop,
} from "./_kit";

const STEPS = [
  "Clamp actuators on the joysticks",
  "Fit actuators over the pedals",
  "Mount cameras on the machine",
  "Connect the operator station",
  "Test every control",
];

/** The install as a short rail that draws down to "ready", inside one afternoon. */
export default function TwoHourInstallVisual() {
  const { ref, phase, cycle } = useLoop(STEPS.length + 1, 1250);
  const done = phase;

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={<LiveBadge tone="positive">ABOUT 2 HOURS</LiveBadge>}
          title="Install on site"
        />

        <div className="relative pl-[3px]">
          <div
            className="absolute top-[10px] bottom-[10px] left-[13px] w-[2px]"
            style={{ background: FAINT }}
          />
          <motion.div
            key={cycle}
            animate={{
              scaleY: Math.min(done, STEPS.length - 1) / (STEPS.length - 1),
            }}
            className="absolute top-[10px] bottom-[10px] left-[13px] w-[2px] origin-top"
            initial={{ scaleY: 0 }}
            style={{ background: TONES.positive.fg }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          <ol className="relative m-0 flex list-none flex-col gap-3 p-0">
            {STEPS.map((step, index) => (
              <li className="flex items-center gap-3" key={step}>
                <TickDot on={index < done} tone="positive" />
                <span
                  className="text-[12.5px] font-semibold transition-colors duration-500"
                  style={{ color: index < done ? INK : MUTED }}
                >
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div
          className="mt-4 flex items-center justify-between rounded-xl px-3 py-2.5 text-[11.5px] font-semibold"
          style={{ background: TONES.positive.tint, color: TONES.positive.fg }}
        >
          <span>
            {done >= STEPS.length ? "Ready to operate" : "Installing"}
          </span>
          <span style={{ color: MUTED }}>Unclamp to return to stock</span>
        </div>
      </Plate>
    </VisualFrame>
  );
}
