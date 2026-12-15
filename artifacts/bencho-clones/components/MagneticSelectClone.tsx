"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";

/**
 * Faithful clone of Bencho's "Magnetic select" (slug `magnet-select`) — a
 * hexagonal flower of seven circular options (a centre + six petals at 60°
 * steps). The selected option swells and reveals its radial-gradient glow while
 * the other six stay plain white, shrink a touch and are shoved radially
 * outward, as if the big one is claiming the space. On top of that every chip
 * is *magnetic*: it eases toward the pointer (Bencho's Pull / Give / Bounce
 * physics) and springs back when the cursor leaves. Hover previews a choice,
 * click commits it. Rebuilt from the live demo (chip Ø ~62, hex radius ~68,
 * selected scale ~1.28, unselected ~0.91, outward shove ~14px).
 *
 * Measured from bencho.dev/blocks/magnet-select: skins are flat white circles,
 * each option owns a distinct radial-gradient glow (`circle closest-side`),
 * revealed only when active. Monochrome resting surface; the glow is the one
 * splash of colour (and can be forced monochrome with --ms-glow).
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --ms-stage    stage backdrop     (default #f1f1f2, so white chips read)
 *   --ms-chip     option fill        (default: --ms-surface → brand --paper → #fff)
 *   --ms-surface  surface base       (default: brand --paper, else #fff)
 *   --ms-ink      caption text       (default: brand --ink, else #16171a)
 *   --ms-muted    hint text          (default #9aa0a8)
 *   --ms-shadow   chip resting shadow(default soft dual shadow)
 *   --ms-glow     selected glow fill — OVERRIDES every option's colour, e.g.
 *                 set it to a single value for a monochrome build
 *                 (default: each option's own authentic Bencho gradient)
 *   --ms-size     base chip diameter (default 62px)
 *   --ms-radius   hex ring radius    (default 68px)
 *   --ms-font     font family        (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const; // Bencho decel
const OVERSHOOT = [0.28, 1.4, 0.36, 1] as const; // Bencho gentle overshoot

// Magnetic physics (Bencho defaults ≈ Pull 55 / Give 50 / Bounce 55)
const PULL = 0.42; // how hard a chip chases the pointer
const GIVE = 20; // max px a chip will travel
const FIELD = 150; // px reach of a chip's attraction field
const SPRING = { stiffness: 220, damping: 16, mass: 0.9 }; // gentle overshoot

const SIZE = 62; // base chip diameter (px) — mirrors --ms-size
const RADIUS = 68; // hex ring radius (px) — mirrors --ms-radius
const PUSH = 14; // outward shove on the un-selected chips
const SEL_SCALE = 1.28;
const REST_SCALE = 0.91;

type Grad = [string, string, string, string];
type Opt = {
  id: number;
  label: string;
  angle: number | null; // null = centre
  grad: Grad; // 0% / 34% / 68% / 100% stops
};

// angle in degrees, screen space (0 = right, negative = up)
const OPTIONS: Opt[] = [
  { id: 0, label: "Magenta", angle: null, grad: ["214,60,240", "227,81,200", "240,127,150", "251,180,110"] },
  { id: 1, label: "Azure", angle: 0, grad: ["60,93,240", "79,124,240", "95,176,242", "127,224,240"] },
  { id: 2, label: "Teal", angle: -60, grad: ["18,181,160", "47,195,154", "123,216,138", "200,236,122"] },
  { id: 3, label: "Violet", angle: -120, grad: ["139,60,240", "162,79,230", "208,113,200", "246,160,184"] },
  { id: 4, label: "Coral", angle: 180, grad: ["255,79,110", "255,106,120", "255,154,138", "255,207,158"] },
  { id: 5, label: "Emerald", angle: 120, grad: ["16,185,129", "38,195,154", "95,214,198", "158,234,240"] },
  { id: 6, label: "Indigo", angle: 60, grad: ["36,67,214", "77,93,226", "139,138,232", "201,184,244"] },
];

function base(angle: number | null): { x: number; y: number; ux: number; uy: number } {
  if (angle === null) return { x: 0, y: 0, ux: 0, uy: 0 };
  const r = (angle * Math.PI) / 180;
  const ux = Math.cos(r);
  const uy = Math.sin(r);
  return { x: RADIUS * ux, y: RADIUS * uy, ux, uy };
}

function gradFor(grad: Grad): string {
  const g = `radial-gradient(circle closest-side, rgb(${grad[0]}) 0%, rgb(${grad[1]}) 34%, rgb(${grad[2]}) 68%, rgb(${grad[3]}) 100%)`;
  return `var(--ms-glow, ${g})`;
}

function Chip({
  opt,
  active,
  pointerX,
  pointerY,
  present,
  onPick,
  onPreview,
  onPreviewEnd,
}: {
  opt: Opt;
  active: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  present: MotionValue<number>;
  onPick: () => void;
  onPreview: () => void;
  onPreviewEnd: () => void;
}) {
  const b = base(opt.angle);

  // magnetic pull toward the pointer, clamped to GIVE, fading with distance
  const magX = useTransform<number, number>([pointerX, pointerY, present], ([px, py, on]) => {
    if (!on) return 0;
    const dx = px - b.x;
    const dy = py - b.y;
    const d = Math.hypot(dx, dy);
    if (d > FIELD) return 0;
    const k = PULL * (1 - d / FIELD);
    return Math.max(-GIVE, Math.min(GIVE, dx * k));
  });
  const magY = useTransform<number, number>([pointerX, pointerY, present], ([px, py, on]) => {
    if (!on) return 0;
    const dx = px - b.x;
    const dy = py - b.y;
    const d = Math.hypot(dx, dy);
    if (d > FIELD) return 0;
    const k = PULL * (1 - d / FIELD);
    return Math.max(-GIVE, Math.min(GIVE, dy * k));
  });
  const mx = useSpring(magX, SPRING);
  const my = useSpring(magY, SPRING);

  // selection shove: un-selected chips slide outward along their radius
  const pushX = active ? 0 : b.ux * PUSH;
  const pushY = active ? 0 : b.uy * PUSH;

  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={active}
      aria-label={opt.label}
      onClick={onPick}
      onPointerEnter={onPreview}
      onPointerLeave={onPreviewEnd}
      onFocus={onPreview}
      onBlur={onPreviewEnd}
      initial={false}
      animate={{ x: b.x + pushX, y: b.y + pushY, scale: active ? SEL_SCALE : REST_SCALE }}
      transition={{
        x: { duration: 0.5, ease: DECEL },
        y: { duration: 0.5, ease: DECEL },
        scale: { duration: 0.46, ease: OVERSHOOT },
      }}
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: "var(--ms-size, 62px)",
        height: "var(--ms-size, 62px)",
        marginLeft: "calc(var(--ms-size, 62px) / -2)",
        marginTop: "calc(var(--ms-size, 62px) / -2)",
        padding: 0,
        border: 0,
        background: "transparent",
        borderRadius: "50%",
        cursor: "pointer",
        zIndex: active ? 2 : 1,
        WebkitTapHighlightColor: "transparent",
      }}
    >
      {/* magnetic layer — chases the pointer independent of the selection shove */}
      <motion.span
        style={{ position: "absolute", inset: 0, x: mx, y: my, display: "block" }}
      >
        {/* white skin */}
        <span
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: "var(--ms-chip, var(--ms-surface, var(--paper, #ffffff)))",
            boxShadow: active
              ? "none"
              : "var(--ms-shadow, 0 1px 2px rgba(16,17,20,.05), 0 8px 18px -12px rgba(16,17,20,.22))",
          }}
        />
        {/* coloured glow — the selection indicator */}
        <motion.span
          aria-hidden
          initial={false}
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: 0.34, ease: DECEL }}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            backgroundImage: gradFor(opt.grad),
            boxShadow: `0 10px 30px -6px rgba(${opt.grad[0]},.5), 0 0 0 1px rgba(${opt.grad[0]},.12)`,
          }}
        />
      </motion.span>
    </motion.button>
  );
}

export default function MagneticSelectClone() {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // pointer position relative to the stage centre, shared with every chip
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const present = useMotionValue(0);

  const activeId = preview ?? selected;

  const onMove = (e: React.PointerEvent) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    pointerX.set(e.clientX - (r.left + r.width / 2));
    pointerY.set(e.clientY - (r.top + r.height / 2));
    present.set(1);
  };
  const onLeave = () => {
    present.set(0);
    setPreview(null);
  };

  const stageSize = "calc(var(--ms-radius, 68px) * 2 + var(--ms-size, 62px) * 1.9)";

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        fontFamily: "var(--ms-font, inherit)",
      }}
    >
      <div
        ref={stageRef}
        role="radiogroup"
        aria-label="Magnetic select"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{
          position: "relative",
          width: stageSize,
          height: stageSize,
          borderRadius: 28,
          background: "var(--ms-stage, #f1f1f2)",
          touchAction: "none",
        }}
      >
        {/* layout sets RADIUS; keep the token and the constant in sync */}
        {OPTIONS.map((opt) => (
          <Chip
            key={opt.id}
            opt={opt}
            active={opt.id === activeId}
            pointerX={pointerX}
            pointerY={pointerY}
            present={present}
            onPick={() => setSelected(opt.id)}
            onPreview={() => setPreview(opt.id)}
            onPreviewEnd={() => setPreview((p) => (p === opt.id ? null : p))}
          />
        ))}
      </div>
      <span style={{ fontSize: 13, color: "var(--ms-muted, #9aa0a8)" }}>
        Selected <b style={{ color: "var(--ms-ink, var(--ink, #16171a))", fontWeight: 600 }}>{OPTIONS[selected].label}</b>
      </span>
    </div>
  );
}
