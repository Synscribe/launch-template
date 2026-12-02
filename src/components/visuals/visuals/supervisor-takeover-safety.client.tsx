"use client";

import { AnimatePresence, motion } from "framer-motion";
import { TriangleAlertIcon } from "lucide-react";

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
  VisualFrame,
  useLoop,
} from "./_kit";

const PEOPLE = [
  { key: "operator", name: "Operator", where: "Site trailer" },
  { key: "supervisor", name: "Supervisor", where: "Office" },
] as const;

/** A person is detected near the machine, and the supervisor takes control from the operator mid-task. */
export default function SupervisorTakeoverVisual() {
  const { ref, phase } = useLoop(6, 1250);
  const alert = phase >= 2;
  const holder = phase >= 3 ? "supervisor" : "operator";

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge tone={holder === "supervisor" ? "human" : "system"}>
              {holder === "supervisor" ? "TAKEN OVER" : "OPERATING"}
            </LiveBadge>
          }
          title="Excavator 2"
        />

        <div className="flex flex-col gap-2">
          {PEOPLE.map((person) => {
            const has = holder === person.key;
            return (
              <div
                className="flex items-center gap-3 rounded-xl px-3 py-2.5"
                key={person.key}
                style={{ background: INSET }}
              >
                <span
                  className="flex size-8 flex-none items-center justify-center rounded-full text-[11px] font-bold text-white"
                  style={{ background: INK }}
                >
                  {person.name[0]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold">
                    {person.name}
                  </span>
                  <span className="block text-[11px]" style={{ color: MUTED }}>
                    {person.where}
                  </span>
                </span>
                <span className="flex h-[24px] w-[78px] justify-end">
                  {has ? (
                    <motion.span
                      className="rounded-full px-2.5 py-1 text-[10.5px] font-bold text-white"
                      layoutId="control-chip"
                      style={{ background: TONES.human.solid }}
                      transition={SPRING}
                    >
                      Has control
                    </motion.span>
                  ) : null}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 h-[40px]">
          <AnimatePresence>
            {alert ? (
              <motion.div
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-[12px] font-semibold"
                exit={{ opacity: 0, filter: "blur(6px)" }}
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                style={{ background: TONES.human.tint, color: TONES.human.fg }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <TriangleAlertIcon
                  aria-hidden="true"
                  className="size-4 flex-none"
                />
                Person detected near the machine
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </Plate>
    </VisualFrame>
  );
}
