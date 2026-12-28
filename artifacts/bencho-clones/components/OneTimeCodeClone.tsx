"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Faithful clone of Bencho's "One-time code" — a row of four white rounded
 * squares that take a verification code one digit per box, sitting on the
 * page's light ground. Rebuilt from the live demo: 56px boxes, 16px radius,
 * a hairline inset ring, dark-ink centred digits, monochrome. Like the other
 * bench pieces this is a real operable input — type into it, paste into it,
 * backspace through it — because that's what a site actually ships.
 *
 * Interaction: typing a digit fills the focused box and auto-advances; the
 * digit pops in with an overshoot; Backspace clears and steps back; pasting a
 * code fills every box; the focused box wears the demo's ink focus ring; when
 * all four are full the group plays a settle-and-flash success beat.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --ot-surface  box fill            (default: brand --paper, else #fff)
 *   --ot-ink      digit / caret       (default: brand --ink, else #16171a)
 *   --ot-ring     idle hairline ring  (default rgba(23,24,26,.08))
 *   --ot-focus    focus + success ring(default: brand --ink, else #16171a)
 *   --ot-radius   box corner radius   (default 16px)
 *   --ot-size     box edge            (default 56px)
 *   --ot-gap      space between boxes (default 12px)
 *   --ot-font     font family         (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const;
const OVERSHOOT = [0.28, 1.4, 0.36, 1] as const;
const LEN = 4;

const INK = "var(--ot-ink, var(--ink, #16171a))";
const FOCUS = "var(--ot-focus, var(--ink, #16171a))";
const RING = "var(--ot-ring, rgba(23,24,26,.08))";

function onlyDigits(s: string) {
  return s.replace(/\D/g, "");
}

export default function OneTimeCodeClone() {
  const [vals, setVals] = useState<string[]>(Array(LEN).fill(""));
  const [focus, setFocus] = useState<number | null>(null);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const full = vals.every((v) => v !== "");

  const put = (next: string[]) => {
    setVals(next);
  };

  const focusBox = (i: number) => {
    const el = refs.current[i];
    if (el) el.focus();
  };

  const handleChange = (i: number, raw: string) => {
    const d = onlyDigits(raw);
    if (!d) {
      // deletion handled in keyDown; ignore empty onChange noise
      return;
    }
    const next = [...vals];
    // take the last typed char so re-typing over a filled box replaces it
    next[i] = d[d.length - 1];
    put(next);
    if (i < LEN - 1) focusBox(i + 1);
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const next = [...vals];
      if (next[i]) {
        next[i] = "";
        put(next);
      } else if (i > 0) {
        next[i - 1] = "";
        put(next);
        focusBox(i - 1);
      }
    } else if (e.key === "ArrowLeft" && i > 0) {
      e.preventDefault();
      focusBox(i - 1);
    } else if (e.key === "ArrowRight" && i < LEN - 1) {
      e.preventDefault();
      focusBox(i + 1);
    }
  };

  const handlePaste = (i: number, e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const d = onlyDigits(e.clipboardData.getData("text")).slice(0, LEN - i);
    if (!d) return;
    const next = [...vals];
    for (let k = 0; k < d.length; k++) next[i + k] = d[k];
    put(next);
    const landing = Math.min(i + d.length, LEN - 1);
    focusBox(landing);
  };

  const size = "var(--ot-size, 56px)";

  return (
    <div
      style={{
        display: "flex",
        gap: "var(--ot-gap, 12px)",
        fontFamily: "var(--ot-font, inherit)",
      }}
    >
      {vals.map((v, i) => {
        const isFocused = focus === i;
        // idle hairline ring; focused box gets a crisp ink ring; on success
        // every box flashes its ring to ink before settling back.
        const boxShadow = full
          ? `inset 0 0 0 1.5px ${FOCUS}`
          : isFocused
            ? `inset 0 0 0 1px ${RING}, 0 0 0 2px ${FOCUS}`
            : `inset 0 0 0 1px ${RING}`;

        return (
          <motion.div
            key={i}
            initial={false}
            animate={
              full
                ? { scale: [1, 1.07, 1], y: [0, -3, 0] }
                : { scale: 1, y: 0 }
            }
            transition={
              full
                ? { duration: 0.42, ease: OVERSHOOT, delay: i * 0.05 }
                : { duration: 0.2, ease: DECEL }
            }
            style={{
              position: "relative",
              width: size,
              height: size,
              borderRadius: "var(--ot-radius, 16px)",
              background: "var(--ot-surface, var(--paper, #ffffff))",
              boxShadow,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* the real input: transparent glyph, ink caret — captures keys */}
            <input
              ref={(el) => {
                refs.current[i] = el;
              }}
              value={v}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              aria-label={`Digit ${i + 1}`}
              maxLength={1}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={(e) => handlePaste(i, e)}
              onFocus={() => setFocus(i)}
              onBlur={() => setFocus((f) => (f === i ? null : f))}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: 0,
                outline: "none",
                background: "transparent",
                textAlign: "center",
                color: "transparent",
                caretColor: INK,
                fontSize: 22,
                fontWeight: 500,
                fontFamily: "inherit",
                borderRadius: "inherit",
              }}
            />
            {/* the visible glyph, popped in with an overshoot on arrival */}
            {v && (
              <motion.span
                key={`${i}-${v}`}
                initial={{ scale: 0.4, opacity: 0, y: 2 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: OVERSHOOT }}
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  fontWeight: 500,
                  color: INK,
                  pointerEvents: "none",
                }}
              >
                {v}
              </motion.span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
