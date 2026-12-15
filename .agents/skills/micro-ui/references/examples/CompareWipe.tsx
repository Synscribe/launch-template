"use client";

import { motion } from "framer-motion";
import {
  EASE,
  INK,
  INSET,
  LINE,
  MUTED,
  Pill,
  Plate,
  PlateHead,
  TONES,
  VisualFrame,
  useLoop,
} from "./_kit";

/**
 * Before/after wipe — the same thing, improved.
 *
 * Rebuilt from Bencho's "Image compare" as a NON-OPERABLE loop: the divider
 * sweeps itself instead of being dragged. Two states of ONE object occupy the
 * same box; a wipe reveals the "after" over the "before", so the eye reads them
 * as the same thing changed, not two separate panels. Use it where the feature
 * is a transformation (refine, clean up, translate, summarise).
 *
 * Both layers carry real, parallel content — the edit has to be legible at the
 * wipe edge. Grey placeholder bars would make the comparison meaningless.
 */

function Draft({ after }: { after: boolean }) {
  return (
    <div className="flex h-full flex-col justify-center gap-2 px-4" style={{ background: "var(--paper)" }}>
      <span className="text-[10px] font-semibold tracking-[0.08em]" style={{ color: MUTED }}>
        {after ? "EDITED" : "DRAFT"}
      </span>
      <span
        className="text-[14px] font-semibold leading-snug"
        style={{ color: INK }}
      >
        {after ? "Ship dates move to March." : "So basically, we are thinking the dates will probably move to sometime in March."}
      </span>
      <span className="text-[11px]" style={{ color: after ? TONES.positive.fg : MUTED }}>
        {after ? "28 words → 5 · clearer" : "rambling · 28 words"}
      </span>
    </div>
  );
}

export default function CompareWipe() {
  // 0 shows the draft; 1 wipes the edit across; both beats hold.
  const { ref, phase } = useLoop(2, [2200, 2400]);
  const after = phase >= 1;

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          title="Refine"
          badge={<Pill tone={after ? "positive" : "neutral"}>{after ? "Polished" : "Draft"}</Pill>}
        />
        <div
          className="relative overflow-hidden rounded-[12px]"
          style={{ height: 146, border: `1px solid ${LINE}`, background: INSET }}
        >
          {/* BEFORE — always present underneath */}
          <div className="absolute inset-0">
            <Draft after={false} />
          </div>
          {/* AFTER — revealed left-to-right by the wipe */}
          <motion.div
            className="absolute inset-0"
            initial={{ clipPath: after ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
            animate={{ clipPath: after ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
            transition={{ duration: 1.3, ease: EASE }}
          >
            <Draft after />
          </motion.div>
          {/* the wipe edge */}
          <motion.div
            className="absolute bottom-0 top-0 w-[2px]"
            style={{ background: TONES.positive.solid }}
            initial={{ left: after ? "100%" : "0%" }}
            animate={{ left: after ? "100%" : "0%" }}
            transition={{ duration: 1.3, ease: EASE }}
          />
        </div>
      </Plate>
    </VisualFrame>
  );
}
