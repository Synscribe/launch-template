"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";

/**
 * Faithful clone of Bencho's "Label input" (slug `label-input`) — a notched-
 * outline floating-label field. At rest the label sits vertically centred inside
 * the pill; on focus (or once filled) it floats up onto the top border, scaling
 * down, while the SVG outline *cuts a notch* around it (two gap segments retract),
 * the stroke darkens to ink and thickens 1px→1.5px, and the label's letters do a
 * tiny staggered hop. Optional `type="password"` reveals an eye toggle whose icon
 * cross-fades (blur+scale) and flips the field's text with a soft blur wipe.
 * Rebuilt from the live demo's DOM/CSS, not a screenshot — the outline, the notch
 * geometry, the eases and the hop are measured from the original.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --li-surface   field interior fill   (default: transparent — sits on page)
 *   --li-radius    corner radius         (default 20px)
 *   --li-ink       text + focus accent   (default: brand --ink, else #17181a)
 *   --li-slab      base the rest-line is mixed onto (default #fff)
 *   --li-line      rest outline stroke    (default: ink 32% over --li-slab)
 *   --li-muted     label colour at rest   (default #6f6e68)
 *   --li-muted-2   label colour, floated  (default #5c5b56)
 *   --li-font      font family            (default: inherits page)
 */

// ── outline geometry (viewBox units; the faithful 280×52 / r20 pill) ──────
const W = 280;
const H = 52;
const R = 20;
const INSET = 0.75; // half of the thick (1.5px) stroke, so it never clips
const r = R - INSET;
const FLOAT_SCALE = 0.78;

const EASE_FLOAT = [0.22, 1, 0.36, 1] as const; // the demo's float/notch ease
const EASE_HOP = [0.3, 0.7, 0.3, 1] as const; // per-letter overshoot hop

const INK = "var(--li-ink, var(--ink, #17181a))";
const LINE = `color-mix(in srgb, ${INK} 32%, var(--li-slab, #fff))`;

function outlinePaths(notchStart: number, notchEnd: number) {
  const mid = (notchStart + notchEnd) / 2;
  // right half of the border: from the notch's right edge, around and down to centre
  const right = `M${notchEnd} ${INSET} L${W - R} ${INSET} A${r} ${r} 0 0 1 ${W - INSET} ${R} L${W - INSET} ${H - R} A${r} ${r} 0 0 1 ${W - R} ${H - INSET} L${W / 2} ${H - INSET}`;
  // left half: from the notch's left edge, around and down to centre
  const left = `M${notchStart} ${INSET} L${R} ${INSET} A${r} ${r} 0 0 0 ${INSET} ${R} L${INSET} ${H - R} A${r} ${r} 0 0 0 ${R} ${H - INSET} L${W / 2} ${H - INSET}`;
  // the two segments that *fill* the notch at rest and retract to open it
  const gapLeft = `M${mid} ${INSET} L${notchStart} ${INSET}`;
  const gapRight = `M${mid} ${INSET} L${notchEnd} ${INSET}`;
  return { right, left, gapLeft, gapRight };
}

const LABEL_X = 24; // --lbi-x in the original: label inset + field left padding

const EyeOpen = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
const EyeOff = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M4 4l16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M9.9 5.2A10.3 10.3 0 0 1 12 5c6.4 0 10 7 10 7a18 18 0 0 1-3.3 4.1M6.1 7.1A18 18 0 0 0 2 12s3.6 7 10 7a10 10 0 0 0 3.3-.55" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function LabelInputClone({
  label = "Email",
  type = "email",
}: {
  label?: string;
  /** "password" turns on the eye reveal toggle */
  type?: "email" | "text" | "password";
}) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const letters = useAnimationControls();
  const flip = useAnimationControls();

  const up = focused || value.length > 0;
  const isPw = type === "password";

  // measure the label so the notch fits the floated text for ANY label, not just "Email"
  const [floatW, setFloatW] = useState(label.length * 6.4 + 4);
  useLayoutEffect(() => {
    if (measureRef.current) setFloatW(measureRef.current.getBoundingClientRect().width * FLOAT_SCALE);
  }, [label]);

  const notchStart = LABEL_X - 5;
  const notchEnd = notchStart + floatW + 10;
  const paths = useMemo(() => outlinePaths(notchStart, notchEnd), [notchStart, notchEnd]);

  const labelColor = focused ? INK : up ? "var(--li-muted-2, #5c5b56)" : "var(--li-muted, #6f6e68)";

  const onFocus = () => {
    setFocused(true);
    // staggered letter hop, left-to-right
    letters.start((i: number) => ({
      y: [0, -3, 0],
      transition: { delay: i * 0.024, duration: 0.46, ease: EASE_HOP },
    }));
  };

  const toggleReveal = () => {
    setRevealed((v) => !v);
    flip.start({ filter: ["blur(3px)", "blur(0px)"], opacity: [0.5, 1], transition: { duration: 0.26, ease: "easeOut" } });
  };

  return (
    <div style={{ display: "inline-grid", placeItems: "center", paddingTop: 12, fontFamily: "var(--li-font, inherit)" }}>
      <div
        onMouseDown={(e) => {
          // keep focus on the field when clicking anywhere in the pill (but not the eye)
          if (e.target !== inputRef.current) e.preventDefault();
          inputRef.current?.focus();
        }}
        style={{
          position: "relative",
          width: W,
          height: H,
          borderRadius: "var(--li-radius, 20px)",
          background: "var(--li-surface, transparent)",
          cursor: "text",
        }}
      >
        {/* animated notched outline */}
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }} aria-hidden>
          {[paths.right, paths.left].map((d, i) => (
            <motion.path
              key={i}
              d={d}
              fill="none"
              strokeLinecap="butt"
              style={{ stroke: focused ? INK : LINE, transition: "stroke 0.22s" }}
              animate={{ strokeWidth: focused ? 1.5 : 1 }}
              transition={{ duration: 0.22 }}
            />
          ))}
          {[paths.gapLeft, paths.gapRight].map((d, i) => (
            <motion.path
              key={`gap${i}`}
              d={d}
              fill="none"
              pathLength={1}
              strokeDasharray="1 2"
              strokeLinecap="butt"
              style={{ stroke: focused ? INK : LINE, transition: "stroke 0.22s" }}
              animate={{ strokeWidth: focused ? 1.5 : 1, strokeDashoffset: up ? -1 : 0 }}
              transition={{ strokeWidth: { duration: 0.22 }, strokeDashoffset: { duration: 0.42, ease: EASE_FLOAT } }}
            />
          ))}
        </svg>

        {/* floating label */}
        <label
          htmlFor="li-field"
          style={{ position: "absolute", left: LABEL_X, top: "50%", transform: "translateY(-50%)", transformOrigin: "0% 50%", whiteSpace: "pre", userSelect: "none", cursor: "text", lineHeight: 1 }}
        >
          <motion.span
            initial={false}
            animate={{ y: up ? -26 : 0, scale: up ? FLOAT_SCALE : 1, color: labelColor }}
            transition={{ y: { duration: 0.42, ease: EASE_FLOAT }, scale: { duration: 0.42, ease: EASE_FLOAT }, color: { duration: 0.22 } }}
            style={{ display: "inline-block", transformOrigin: "0% 50%", fontSize: 16, letterSpacing: "-0.01em" }}
          >
            {label.split("").map((ch, i) => (
              <motion.span key={i} custom={i} animate={letters} style={{ display: "inline-block", whiteSpace: "pre" }}>
                {ch}
              </motion.span>
            ))}
          </motion.span>
        </label>

        {/* the field */}
        <motion.input
          id="li-field"
          ref={inputRef}
          animate={flip}
          type={isPw ? (revealed ? "text" : "password") : type === "email" ? "email" : "text"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={onFocus}
          onBlur={() => setFocused(false)}
          autoComplete="off"
          spellCheck={false}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            boxSizing: "border-box",
            padding: `0 ${isPw ? 44 : LABEL_X}px 0 ${LABEL_X}px`,
            border: 0,
            outline: "none",
            background: "transparent",
            borderRadius: "inherit",
            font: "inherit",
            fontSize: 16,
            letterSpacing: "-0.01em",
            color: INK,
          }}
        />

        {/* eye reveal (password only) */}
        {isPw && (
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={toggleReveal}
            aria-label={revealed ? "Hide password" : "Show password"}
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              width: 30,
              height: 30,
              display: "grid",
              placeItems: "center",
              border: 0,
              background: "transparent",
              borderRadius: 999,
              color: "var(--li-muted, #6f6e68)",
              cursor: "pointer",
            }}
          >
            {[<EyeOpen key="o" />, <EyeOff key="f" />].map((icon, i) => {
              const showThis = i === 0 ? !revealed : revealed;
              return (
                <motion.span
                  key={i}
                  style={{ gridArea: "1 / 1", display: "grid", placeItems: "center" }}
                  initial={false}
                  animate={{ opacity: showThis ? 1 : 0, scale: showThis ? 1 : 0.7, filter: showThis ? "blur(0px)" : "blur(2px)" }}
                  transition={{ duration: 0.22, ease: EASE_FLOAT }}
                >
                  {icon}
                </motion.span>
              );
            })}
          </button>
        )}

        {/* offscreen measurer: natural (unscaled) label width → notch sizing */}
        <span
          ref={measureRef}
          aria-hidden
          style={{ position: "absolute", visibility: "hidden", pointerEvents: "none", whiteSpace: "pre", fontSize: 16, letterSpacing: "-0.01em", left: -9999, top: 0 }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
