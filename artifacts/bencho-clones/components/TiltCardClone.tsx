"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

/**
 * Faithful clone of Bencho's "Tilt card" — a photographic card that tips in 3D
 * toward the pointer, with a pointer-tracking sheen (a dark hotspot where the
 * surface tips down, a white highlight on the lifted side) and a soft lift
 * shadow, springing back to flat when the pointer leaves. Rebuilt from the live
 * demo: 260×320, radius 20px, 800px perspective, ±10° tilt, −14px push on hover,
 * two-layer radial sheen whose strength grows with distance from the centre.
 * Monochrome by default — the demo's photo plugs in through --tl-image.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --tl-surface      card fill under the image   (default: brand --paper, else #f1f1f0)
 *   --tl-image        full-bleed card art         (default: monochrome gradient)
 *   --tl-ink          foreground/text colour      (default: brand --ink, else #16171a)
 *   --tl-radius       card corner radius          (default 20px)
 *   --tl-width        card width                  (default 260px)
 *   --tl-height       card height                 (default 320px)
 *   --tl-perspective  scene perspective           (default 800px)
 *   --tl-shadow-color lift shadow tint            (default rgba(15,23,42,.22))
 *   --tl-accent       demo colour wash (optional) (default: none / monochrome)
 *   --tl-font         font family                 (default: inherits page)
 */

const MAX_TILT = 10; // degrees, matches the demo's clamp
const LIFT_Z = -14; // px pushed back on hover, matches the demo

const TILT_SPRING = { stiffness: 190, damping: 18, mass: 0.7 } as const;
const SHEEN_SPRING = { stiffness: 140, damping: 20, mass: 0.6 } as const;

export default function TiltCardClone() {
  const ref = useRef<HTMLDivElement>(null);

  // Raw targets, set from the pointer; springs smooth them.
  const rx = useMotionValue(0); // rotateX target (deg)
  const ry = useMotionValue(0); // rotateY target (deg)
  const tz = useMotionValue(0); // translateZ target (px)
  const gx = useMotionValue(0.5); // pointer X within card, 0..1
  const gy = useMotionValue(0.5); // pointer Y within card, 0..1

  const sRx = useSpring(rx, TILT_SPRING);
  const sRy = useSpring(ry, TILT_SPRING);
  const sTz = useSpring(tz, TILT_SPRING);
  const sGx = useSpring(gx, SHEEN_SPRING);
  const sGy = useSpring(gy, SHEEN_SPRING);

  const transform = useMotionTemplate`translateZ(${sTz}px) rotateX(${sRx}deg) rotateY(${sRy}deg)`;

  // Lift shadow leans opposite the tilt so the card reads as floating off the page.
  const shadowX = useTransform(sRy, (v) => -v * 1.3);
  const shadowY = useTransform(sRx, (v) => 20 - v * 1.1);
  const shadow = useMotionTemplate`${shadowX}px ${shadowY}px 44px -8px var(--tl-shadow-color, rgba(15,23,42,0.22)), 0 2px 10px -6px var(--tl-shadow-color, rgba(15,23,42,0.18))`;

  // Two radial gradients: a dark pool at the pointer, a white highlight mirrored
  // across the centre; both fade in with how far the pointer sits from centre.
  const sheen = useTransform([sGx, sGy], ([x, y]: number[]) => {
    const dx = x - 0.5;
    const dy = y - 0.5;
    const d = Math.min(1, Math.hypot(dx, dy) / 0.7071);
    const darkX = (50 + dx * 43).toFixed(2);
    const darkY = (50 + dy * 43).toFixed(2);
    const lightX = (50 - dx * 43).toFixed(2);
    const lightY = (50 - dy * 43).toFixed(2);
    const darkA = (d * 0.42).toFixed(3);
    const lightA = (d * 0.26).toFixed(3);
    return (
      `radial-gradient(42% 34% at ${darkX}% ${darkY}%, rgba(9,14,28,${darkA}) 0%, rgba(9,14,28,0) 70%), ` +
      `radial-gradient(52% 42% at ${lightX}% ${lightY}%, rgba(255,255,255,${lightA}) 0%, rgba(255,255,255,0) 70%)`
    );
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    // pointer right -> +rotateY; pointer up -> +rotateX (card tips its top back)
    ry.set((px - 0.5) * 2 * MAX_TILT);
    rx.set(-(py - 0.5) * 2 * MAX_TILT);
    tz.set(LIFT_Z);
    gx.set(px);
    gy.set(py);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
    tz.set(0);
    gx.set(0.5);
    gy.set(0.5);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{
        width: "var(--tl-width, 260px)",
        height: "var(--tl-height, 320px)",
        perspective: "var(--tl-perspective, 800px)",
        fontFamily: "var(--tl-font, inherit)",
        color: "var(--tl-ink, var(--ink, #16171a))",
        // a little breathing room so the lift shadow isn't clipped
        padding: 2,
      }}
    >
      <motion.div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: "var(--tl-radius, 20px)",
          background:
            "var(--tl-image, linear-gradient(150deg, #f6f6f5 0%, #dcdde1 46%, #c0c2c8 78%, #a9abb3 100%))",
          backgroundColor: "var(--tl-surface, var(--paper, #f1f1f0))",
          backgroundSize: "cover",
          backgroundPosition: "50% 50%",
          transformStyle: "preserve-3d",
          transform,
          boxShadow: shadow,
          willChange: "transform",
          cursor: "pointer",
        }}
      >
        {/* optional colour wash — monochrome unless --tl-accent is supplied */}
        <span
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            background: "var(--tl-accent, transparent)",
            mixBlendMode: "soft-light",
            pointerEvents: "none",
          }}
        />
        {/* pointer-tracking sheen: dark pool + mirrored highlight */}
        <motion.span
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            backgroundImage: sheen,
            pointerEvents: "none",
          }}
        />
      </motion.div>
    </div>
  );
}
