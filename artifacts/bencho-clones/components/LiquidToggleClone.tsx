"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";

/**
 * Faithful clone of Bencho's "Liquid toggle" (slug `liq-toggle`) — a pill switch
 * whose knob behaves like a drop of liquid: as it crosses the track it stretches
 * toward the new side and reunites with an overshoot settle. Rebuilt from the live
 * demo (bencho.dev/blocks/liq-toggle): 92×46 pill, radius 999, 36px knob, 5px inset;
 * off = grey track + grey knob, on = ink track + white knob. The liquid look is an
 * inline SVG goo filter (feGaussianBlur + feColorMatrix alpha-sharpen, matching the
 * demo's stdDeviation 7 / "0 0 0 20 -10") over the knob group, with a trailing blob
 * that lags the lead so the two smear into one stretched metaball mid-flight.
 * Like the other clones this is a real, operable control — click (or Space/Enter) it.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --lt-off       track fill, off      (default #e4e5e8 grey)
 *   --lt-on        track fill, on       (default: brand --ink, else #16171a)
 *   --lt-knob      knob fill, on        (default #fff)
 *   --lt-knob-off  knob fill, off       (default #cfd0d3 grey)
 *   --lt-radius    track + knob radius  (default 999px)
 *   --lt-font      font family          (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const; // the slide
const OVERSHOOT = [0.28, 1.4, 0.36, 1] as const; // the settle

// Geometry is fixed (the goo stretch is measured in px, so motion can't read CSS vars).
const W = 92;
const H = 46;
const KNOB = 36;
const INSET = (H - KNOB) / 2; // 5
const OFF_X = INSET; // 5
const ON_X = W - KNOB - INSET; // 51

const TRACK_OFF = "var(--lt-off, #e4e5e8)";
const TRACK_ON = "var(--lt-on, var(--ink, #16171a))";
const KNOB_ON = "var(--lt-knob, #fff)";
const KNOB_OFF = "var(--lt-knob-off, #cfd0d3)";

export default function LiquidToggleClone() {
  const [on, setOn] = useState(false);
  // Unique per instance so two toggles on one page don't share a filter id.
  const gooId = `lt-goo-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  const knobX = on ? ON_X : OFF_X;
  const knobFill = on ? KNOB_ON : KNOB_OFF;

  const knobBase: React.CSSProperties = {
    position: "absolute",
    top: INSET,
    left: 0,
    width: KNOB,
    height: KNOB,
    borderRadius: "var(--lt-radius, 999px)",
    transformOrigin: "center",
  };

  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Liquid toggle"
      onClick={() => setOn((v) => !v)}
      initial={false}
      animate={{ backgroundColor: on ? TRACK_ON : TRACK_OFF }}
      transition={{ duration: 0.4, ease: DECEL }}
      style={{
        position: "relative",
        width: W,
        height: H,
        padding: 0,
        border: 0,
        borderRadius: "var(--lt-radius, 999px)",
        cursor: "pointer",
        overflow: "visible", // let the goo blur spill past the pill
        WebkitTapHighlightColor: "transparent",
        fontFamily: "var(--lt-font, inherit)",
      }}
    >
      {/* Goo filter — scoped to this instance via gooId. */}
      <svg
        width="0"
        height="0"
        aria-hidden
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <defs>
          <filter id={gooId} x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="smear" />
            <feColorMatrix
              in="smear"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
            />
          </filter>
        </defs>
      </svg>

      <span
        aria-hidden
        style={{ position: "absolute", inset: 0, filter: `url(#${gooId})` }}
      >
        {/* Trailing blob — lags the lead so the pair smear into a stretched metaball. */}
        <motion.span
          initial={false}
          animate={{ x: knobX, backgroundColor: knobFill }}
          transition={{
            x: { duration: 0.6, ease: DECEL, delay: 0.03 },
            backgroundColor: { duration: 0.4, ease: DECEL },
          }}
          style={knobBase}
        />
        {/* Lead knob — overshoot settle, plus a brief squash/stretch on each cross. */}
        <motion.span
          initial={false}
          animate={{ x: knobX, scaleX: [1, 1.32, 1], scaleY: [1, 0.86, 1], backgroundColor: knobFill }}
          transition={{
            x: { duration: 0.44, ease: OVERSHOOT },
            scaleX: { duration: 0.44, ease: DECEL, times: [0, 0.42, 1] },
            scaleY: { duration: 0.44, ease: DECEL, times: [0, 0.42, 1] },
            backgroundColor: { duration: 0.4, ease: DECEL },
          }}
          style={knobBase}
        />
      </span>
    </motion.button>
  );
}
