"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE, FAINT, INK, LINE, LiveBadge, MUTED, Plate, PlateHead, TONES, VisualFrame, useLoop } from "./_kit";

/**
 * Stacking toasts — events arriving and settling into a depth stack.
 *
 * Mechanic rebuilt from Bencho's "Toast stack" as a NON-OPERABLE loop: the
 * stack fills itself, nobody dismisses anything (micro-ui visuals have no
 * click targets). The newest toast sits in front at full scale; older ones
 * recede UP, scaling down and fading, then drop off the top.
 *
 * The recede is the whole claim. Three toasts fading in place is a list; a
 * stack is toasts standing in front of each other. Distinct from `Dashboard`'s
 * live feed, which is a flat clipped list of equal rows — here depth carries
 * the "just happened / happened before" ordering.
 */

const EVENTS = [
  { icon: "✦", title: "Draft approved", meta: "Q3 launch note", tone: "positive" as const },
  { icon: "→", title: "Routed to legal", meta: "Auto-assigned", tone: "system" as const },
  { icon: "✓", title: "Published to blog", meta: "2 channels", tone: "positive" as const },
  { icon: "◷", title: "Scheduled 9:00am", meta: "Tomorrow", tone: "neutral" as const },
  { icon: "↗", title: "Shared with client", meta: "View logged", tone: "human" as const },
];

// Front → back. Index 0 is the newest toast, in front.
const DEPTH = [
  { scale: 1, y: 0, opacity: 1 },
  { scale: 0.95, y: -13, opacity: 0.62 },
  { scale: 0.9, y: -24, opacity: 0.3 },
];

export default function ToastStack() {
  // One self-driving phase; the feed runs on its own interval like `Dashboard`.
  const { ref, running, reduce } = useLoop(1, 2400);
  // Gentle settle, not a snappy spring; held still under reduced motion.
  const settle = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 180, damping: 26, mass: 0.9 };
  const n = useRef(0);
  const [stack, setStack] = useState(() =>
    EVENTS.slice(0, 3).map((e, i) => ({ ...e, id: `seed-${i}` })),
  );

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      n.current += 1;
      const next = EVENTS[n.current % EVENTS.length];
      setStack((prev) => [...prev, { ...next, id: `t-${n.current}` }].slice(-3));
    }, 2400);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead title="Activity" badge={<LiveBadge tone="positive">LIVE</LiveBadge>} />
        <div className="relative" style={{ height: 132 }}>
          <AnimatePresence initial={false}>
            {stack.map((t, i) => {
              // i runs oldest→newest; newest (last) is front → DEPTH[0].
              const depth = DEPTH[stack.length - 1 - i] ?? DEPTH[2];
              return (
                <motion.div
                  key={t.id}
                  initial={reduce ? false : { opacity: 0, y: 26, scale: 0.96, filter: "blur(5px)" }}
                  animate={{ ...depth, filter: "blur(0px)" }}
                  exit={{
                    opacity: 0,
                    y: -32,
                    scale: 0.86,
                    transition: { duration: reduce ? 0 : 0.3, ease: EASE },
                  }}
                  transition={settle}
                  className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 rounded-[12px] px-3 py-2.5"
                  style={{
                    border: `1px solid ${LINE}`,
                    background: "var(--paper)",
                    transformOrigin: "bottom center",
                    zIndex: i,
                    boxShadow: "0 10px 22px -16px rgba(20,20,22,.45)",
                  }}
                >
                  <span
                    className="flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full text-[13px] font-bold"
                    style={{ color: TONES[t.tone].fg, background: TONES[t.tone].tint }}
                  >
                    {t.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className="block truncate text-[12.5px] font-semibold"
                      style={{ color: INK }}
                    >
                      {t.title}
                    </span>
                    <span className="block truncate text-[10.5px]" style={{ color: MUTED }}>
                      {t.meta}
                    </span>
                  </span>
                  <span className="flex-none text-[10px] font-medium" style={{ color: FAINT }}>
                    now
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </Plate>
    </VisualFrame>
  );
}
