"use client";

import { AnimatePresence, motion } from "framer-motion";

import {
  EASE,
  INSET,
  LiveBadge,
  MUTED,
  Pill,
  Plate,
  PlateHead,
  SPRING,
  TONES,
  TickDot,
  VisualFrame,
  useLoop,
} from "./_kit";

/** Example machines from a mixed fleet. Makes and years vary, the kit does not. */
const FLEET = [
  { year: "2008", make: "Komatsu", model: "PC200" },
  { year: "2021", make: "Caterpillar", model: "320" },
  { year: "2014", make: "Volvo", model: "EC220" },
  { year: "2011", make: "Hitachi", model: "ZX210" },
  { year: "2017", make: "John Deere", model: "210G" },
  { year: "2005", make: "Kobelco", model: "SK210" },
];

/** One mixed fleet, one kit: each make, model and year morphs in and gets the same fit stamp. */
export default function MachineAgnosticFitmentVisual() {
  const { ref, phase, cycle } = useLoop(FLEET.length, 1300);
  const machine = FLEET[phase];

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge pulse={false} tone="positive">
              SAME KIT
            </LiveBadge>
          }
          title="Your fleet, as it is"
        />

        <div
          className="flex items-center gap-4 rounded-2xl px-4 py-4"
          style={{ background: INSET }}
        >
          <div className="min-h-[52px] min-w-0 flex-1">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={`${cycle}-${phase}`}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(7px)" }}
                initial={{ opacity: 0, y: 8, filter: "blur(7px)" }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <p
                  className="m-0 text-[11px] font-semibold"
                  style={{ color: MUTED }}
                >
                  {machine.year}
                </p>
                <p className="m-0 text-[22px] leading-tight font-extrabold tracking-[-0.02em]">
                  {machine.make} {machine.model}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          <motion.div
            key={`stamp-${cycle}-${phase}`}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2 text-[11.5px] font-bold"
            initial={{ scale: 0.6, opacity: 0 }}
            style={{ color: TONES.positive.fg }}
            transition={{ ...SPRING, delay: 0.35 }}
          >
            <TickDot on tone="positive" />
            Fits
          </motion.div>
        </div>

        <p
          className="mt-4 mb-2 text-[11px] font-semibold"
          style={{ color: MUTED }}
        >
          Mixed fleet
        </p>
        <div className="flex flex-wrap gap-1.5">
          {FLEET.map((item, index) => (
            <Pill active={index <= phase} key={item.make} tone="positive">
              {item.make}
            </Pill>
          ))}
        </div>
      </Plate>
    </VisualFrame>
  );
}
